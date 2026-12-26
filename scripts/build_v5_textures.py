#!/usr/bin/env python3
"""
Bharat Traffic Escape V5.0.0 - Original Studio PBR Texture & 2K Skybox Generator.
Creates high-resolution, seamless, legally owned procedural PBR assets using numpy + Pillow:
  - 1024x1024 Asphalt albedo, normal & roughness maps (City, Highway, Rain Puddles, Night, Village)
  - 1024x1024 Interlocking Indian concrete pavers (albedo + normal) & lush terrain grass
  - 1024x1024 Architectural facades (Modern Glass, Night Skyscraper, Indian Bazaar shopfronts, Village Cottage)
  - 2048x1024 Equirectangular Skybox Panoramas (Day, Sunset, Monsoon, Night, Festival)
  - 1080x1920 Splash Screen Hero Backdrop
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "textures")
IMG_DIR = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "img")
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(IMG_DIR, exist_ok=True)

RNG = np.random.default_rng(20261226)


def fbm_noise(h, w, octaves=5, seed=0):
    """TRUE SEAMLESS (toroidally tileable) FBM noise — zero visible seams when tiled!"""
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 0.5
    tot = 0.0
    for o in range(octaves):
        freq = 2 ** (o + 2)
        gh = max(2, min(h, freq))
        gw = max(2, min(w, int(freq * w / h)))
        grid = rng.random((gh, gw), dtype=np.float32)
        # Wrap-pad by 1 cell on every border before bicubic upsampling so edges match seamlessly!
        pad = np.pad(grid, 1, mode="wrap")
        up_h = int(round(h * (gh + 2) / gh))
        up_w = int(round(w * (gw + 2) / gw))
        full = np.array(
            Image.fromarray((pad * 255).astype(np.uint8)).resize((up_w, up_h), Image.BICUBIC),
            dtype=np.float32,
        ) / 255.0
        off_y = (up_h - h) // 2
        off_x = (up_w - w) // 2
        layer = full[off_y:off_y + h, off_x:off_x + w]
        acc += layer * amp
        tot += amp
        amp *= 0.5
    return acc / max(tot, 1e-6)


def height_to_normal(height, strength=3.0):
    gx = (np.roll(height, -1, axis=1) - np.roll(height, 1, axis=1)) * strength
    gy = (np.roll(height, -1, axis=0) - np.roll(height, 1, axis=0)) * strength
    nx = -gx
    ny = -gy
    nz = np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
    rgb = np.stack([(nx / norm) * 0.5 + 0.5, (ny / norm) * 0.5 + 0.5, (nz / norm) * 0.5 + 0.5], axis=-1)
    return Image.fromarray(np.clip(rgb * 255, 0, 255).astype(np.uint8))


def load_font(size):
    for p in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def build_asphalt_set(name, base_rgb, wet=False, exit_tint=(251, 191, 36), arrow_rgb=(255, 255, 255), seed=10):
    S = 1024
    GRID = 6
    step = S // GRID

    n_macro = fbm_noise(S, S, octaves=4, seed=seed)
    n_micro = RNG.normal(0.0, 0.08, (S, S)).astype(np.float32)
    h = np.clip(n_macro * 0.65 + 0.35 + n_micro, 0.0, 1.0)

    rgb = np.zeros((S, S, 3), dtype=np.float32)
    for c in range(3):
        rgb[:, :, c] = base_rgb[c] * (0.76 + 0.44 * h)

    # Subtle checkerboard road tile tone for crisp puzzle readability
    yy, xx = np.mgrid[0:S, 0:S]
    checker = ((xx // step) + (yy // step)) % 2 == 0
    rgb[checker] += 10.0
    rgb[~checker] -= 6.0

    # Natural dark tire wear tracks along horizontal exit row
    ey_mid = int(2.5 * step)
    for off in (-int(step * 0.22), int(step * 0.22)):
        track = np.exp(-((yy - (ey_mid + off)) ** 2) / (2.0 * (16.0 ** 2)))
        rgb -= (track[:, :, None] * 12.0)

    # Subtle exit puddle darkening (balanced so dark cars stay crisp & readable!)
    rough = np.full((S, S), 0.58 if wet else 0.84, dtype=np.float32)
    if wet:
        puddles = fbm_noise(S, S, octaves=4, seed=seed + 99)
        pmask = np.clip((puddles - 0.52) * 5.0, 0.0, 1.0)
        rgb *= (1.0 - pmask[:, :, None] * 0.16)
        rgb[:, :, 2] += pmask * 26.0
        rgb[:, :, 1] += pmask * 10.0
        rough = rough * (1.0 - pmask) + 0.12 * pmask
    else:
        rough += (h - 0.5) * 0.14

    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    dr = ImageDraw.Draw(img, "RGBA")

    # Clear high-contrast exit lane tint
    dr.rectangle([0, 2 * step, S, 3 * step], fill=(exit_tint[0], exit_tint[1], exit_tint[2], 54))

    # Crisp painted lane grid lines (high contrast on both Day & Night!)
    grid_alpha = 112 if wet else 84
    for k in range(GRID + 1):
        p = k * step
        dr.line([(p, 0), (p, S)], fill=(241, 245, 249, grid_alpha), width=4)
        dr.line([(0, p), (S, p)], fill=(241, 245, 249, grid_alpha), width=4)

    # Dashed golden/cyan exit centerline + crisp chevrons
    for dx in range(24, 920, 68):
        dr.line([(dx, ey_mid), (dx + 38, ey_mid)], fill=(exit_tint[0], exit_tint[1], exit_tint[2], 250), width=12)
    for ax in range(110, 880, 175):
        pts = [(ax, ey_mid - 32), (ax + 32, ey_mid), (ax, ey_mid + 32),
               (ax + 20, ey_mid + 32), (ax + 52, ey_mid), (ax + 20, ey_mid - 32)]
        dr.polygon(pts, fill=(arrow_rgb[0], arrow_rgb[1], arrow_rgb[2], 140))

    # Zebra crossing at exit threshold
    for z in range(4):
        zy = 2 * step + 18 + z * ((step - 36) // 4) + 4
        dr.rectangle([S - 54, zy, S - 10, zy + 24], fill=(248, 250, 252, 245))

    img.convert("RGB").save(os.path.join(OUT_DIR, f"asphalt_{name}_albedo.png"), optimize=True)
    Image.fromarray(np.clip(rough * 255, 0, 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, f"asphalt_{name}_rough.png"), optimize=True
    )
    if name in ("city", "rain"):
        height_to_normal(h, strength=4.5).save(os.path.join(OUT_DIR, f"asphalt_{name}_normal.png"), optimize=True)


def build_pavers_and_grass():
    S = 1024
    # Interlocking Indian concrete paver blocks
    base = np.full((S, S, 3), (218, 206, 186), dtype=np.float32)
    h = np.ones((S, S), dtype=np.float32) * 0.8
    n = fbm_noise(S, S, octaves=4, seed=42)
    base *= (0.86 + 0.24 * n[:, :, None])
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    dr = ImageDraw.Draw(img)
    hdr = Image.fromarray((h * 255).astype(np.uint8))
    hdraw = ImageDraw.Draw(hdr)
    bw, bh = 64, 32
    for row in range(S // bh):
        off = (bw // 2) if (row % 2 == 1) else 0
        for col in range(-1, S // bw + 1):
            x0, y0 = col * bw + off, row * bh
            tint = int(RNG.integers(-14, 14))
            dr.rectangle([x0 + 2, y0 + 2, x0 + bw - 2, y0 + bh - 2],
                         fill=(max(0, min(255, 214 + tint)), max(0, min(255, 200 + tint)), max(0, min(255, 178 + tint))),
                         outline=(110, 102, 90), width=2)
            hdraw.rectangle([x0 + 2, y0 + 2, x0 + bw - 2, y0 + bh - 2], fill=225, outline=40, width=3)
    img.save(os.path.join(OUT_DIR, "plaza_pavers_albedo.png"), optimize=True)
    height_to_normal(np.array(hdr, dtype=np.float32) / 255.0, strength=4.0).save(
        os.path.join(OUT_DIR, "plaza_pavers_normal.png"), optimize=True
    )

    # Lush Indian park grass texture (seamless, rich natural tonal variation)
    gn = fbm_noise(S, S, octaves=5, seed=77)
    gm = RNG.normal(0.0, 0.035, (S, S)).astype(np.float32)
    g = np.clip(gn + gm, 0.0, 1.0)
    grass = np.zeros((S, S, 3), dtype=np.float32)
    grass[:, :, 0] = 66 + 44 * g
    grass[:, :, 1] = 132 + 48 * g
    grass[:, :, 2] = 56 + 28 * g
    Image.fromarray(np.clip(grass, 0, 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "terrain_grass.png"), optimize=True
    )


def build_building_facade(filename, base_rgb, is_glass=False, is_night=False, shop_titles=None, seed=1):
    W, H = 512, 1024
    rng = np.random.default_rng(seed)
    n = fbm_noise(H, W, octaves=4, seed=seed)
    rgb = np.zeros((H, W, 3), dtype=np.float32)
    for c in range(3):
        rgb[:, :, c] = base_rgb[c] * (0.84 + 0.28 * n)
    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    dr = ImageDraw.Draw(img, "RGBA")

    # Cornice trim bands
    for ly in range(110, H - 150, 118):
        dr.rectangle([0, ly, W, ly + 10], fill=(56, 189, 248, 90) if is_night else (255, 255, 255, 110))
        dr.rectangle([0, ly + 10, W, ly + 16], fill=(0, 0, 0, 50))

    # Realistic windows with curtains/blinds/reflections
    for row in range(7):
        for col in range(4):
            wx = 26 + col * 120
            wy = 34 + row * 118
            ww, wh = 88, 72
            if is_glass:
                if is_night:
                    lit = rng.random() > 0.38
                    fill = (254, 240, 138, 255) if lit else (22, 46, 98, 255)
                else:
                    fill = (125, 211, 252, 255) if (row + col) % 3 else (186, 230, 253, 255)
                dr.rectangle([wx, wy, wx + ww, wy + wh], fill=fill, outline=(15, 23, 42, 220), width=4)
                dr.polygon([(wx + 8, wy + 6), (wx + 34, wy + 6), (wx + 12, wy + wh - 6), (wx + 4, wy + wh - 6)],
                           fill=(255, 255, 255, 85))
                dr.line([(wx + ww // 2, wy), (wx + ww // 2, wy + wh)], fill=(15, 23, 42, 160), width=3)
            else:
                dr.rectangle([wx - 6, wy - 6, wx + ww + 6, wy + wh + 6], fill=(248, 250, 252, 210) if not is_night else (51, 65, 85, 255))
                lit = rng.random() > 0.42
                fill = ((254, 240, 138, 255) if lit else (30, 41, 59, 255)) if is_night else ((254, 243, 199, 255) if lit else (51, 78, 108, 255))
                dr.rectangle([wx, wy, wx + ww, wy + wh], fill=fill, outline=(30, 41, 59, 220), width=3)
                dr.line([(wx + ww // 2, wy), (wx + ww // 2, wy + wh)], fill=(15, 23, 42, 140), width=3)
                # Balcony rail on alternating windows
                if (row + col) % 2 == 0:
                    dr.rectangle([wx - 8, wy + wh - 10, wx + ww + 8, wy + wh + 10], fill=(15, 23, 42, 165))
                    for bx in range(wx - 4, wx + ww + 6, 12):
                        dr.line([(bx, wy + wh - 10), (bx, wy + wh + 10)], fill=(203, 213, 225, 190), width=2)
                # Mini AC box
                if rng.random() > 0.65:
                    dr.rectangle([wx + ww + 4, wy + 22, wx + ww + 22, wy + 52], fill=(226, 232, 240, 255), outline=(71, 85, 105, 255))

    # Ground-floor Indian Bazaar shopfront banner with original fictional branding!
    if shop_titles:
        font = load_font(34)
        sy = H - 155
        dr.rectangle([0, sy, W, H], fill=(30, 41, 59, 255))
        colors = [(234, 88, 12), (2, 132, 199), (22, 163, 74), (190, 18, 60)]
        col_pick = colors[seed % len(colors)]
        dr.rectangle([16, sy + 14, W - 16, sy + 72], fill=col_pick + (255,), outline=(253, 224, 71, 255), width=4)
        dr.text((W // 2, sy + 43), shop_titles, fill=(255, 255, 255, 255), font=font, anchor="mm")
        # Glass storefront + shutter
        dr.rectangle([28, sy + 84, W // 2 - 12, H - 10], fill=(254, 240, 138, 185) if is_night else (125, 211, 252, 210), outline=(15, 23, 42, 255), width=4)
        dr.rectangle([W // 2 + 12, sy + 84, W - 28, H - 10], fill=(100, 116, 139, 255), outline=(15, 23, 42, 255), width=4)
        for sh in range(sy + 96, H - 14, 10):
            dr.line([(W // 2 + 16, sh), (W - 32, sh)], fill=(51, 65, 85, 255), width=2)

    img.convert("RGB").save(os.path.join(OUT_DIR, filename), optimize=True)


def build_skybox(filename, top, mid, bot, clouds=True, stars=False, sun_xy=None, seed=5):
    W, H = 2048, 1024
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]
    rgb = np.zeros((H, W, 3), dtype=np.float32)
    for c in range(3):
        upper = top[c] * (1.0 - yy / 0.52) + mid[c] * (yy / 0.52)
        lower = mid[c] * (1.0 - (yy - 0.52) / 0.48) + bot[c] * ((yy - 0.52) / 0.48)
        rgb[:, :, c] = np.where(yy <= 0.52, upper, lower)

    if clouds:
        cn = fbm_noise(H // 2, W // 2, octaves=5, seed=seed)
        cn_full = np.array(Image.fromarray((cn * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), dtype=np.float32) / 255.0
        band = np.exp(-((yy - 0.34) ** 2) / (2.0 * (0.14 ** 2)))
        cmask = np.clip((cn_full - 0.50) * 3.8, 0.0, 1.0) * band
        c_col = (240, 245, 255) if not stars else (90, 100, 140)
        for c in range(3):
            rgb[:, :, c] = rgb[:, :, c] * (1.0 - cmask * 0.72) + c_col[c] * (cmask * 0.72)

    if sun_xy:
        sx, sy, s_col, s_rad = sun_xy
        xx = np.arange(W, dtype=np.float32)[None, :]
        yy_f = np.arange(H, dtype=np.float32)[:, None]
        d = np.sqrt(((xx - sx) / s_rad) ** 2 + ((yy_f - sy) / s_rad) ** 2)
        glow = np.exp(-d * 0.65)
        core = np.clip(1.0 - d * 2.4, 0.0, 1.0)
        for c in range(3):
            rgb[:, :, c] += glow * s_col[c] * 0.55 + core * 255.0 * 0.65

    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    if stars:
        rng = np.random.default_rng(seed + 500)
        dr = ImageDraw.Draw(img, "RGBA")
        for _ in range(420):
            sx = int(rng.integers(0, W))
            sy = int(rng.integers(0, int(H * 0.5)))
            r = int(rng.integers(1, 3))
            a = int(rng.integers(140, 255))
            dr.ellipse([sx - r, sy - r, sx + r, sy + r], fill=(255, 255, 255, a))
        # Soft glowing moon
        dr.ellipse([1560, 150, 1660, 250], fill=(254, 249, 195, 245))
        dr.ellipse([1590, 140, 1682, 236], fill=(top[0], top[1], top[2], 240))

    img.convert("RGB").save(os.path.join(OUT_DIR, filename), "JPEG", quality=88, optimize=True)


def build_splash_backdrop():
    W, H = 1080, 1920
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]
    rgb = np.zeros((H, W, 3), dtype=np.float32)
    top, mid, bot = (15, 23, 58), (30, 58, 138), (234, 88, 12)
    for c in range(3):
        u = top[c] * (1.0 - yy / 0.58) + mid[c] * (yy / 0.58)
        l = mid[c] * (1.0 - (yy - 0.58) / 0.42) + bot[c] * ((yy - 0.58) / 0.42)
        rgb[:, :, c] = np.where(yy <= 0.58, u, l)
    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    dr = ImageDraw.Draw(img, "RGBA")
    # Stylized golden Indian skyline silhouette
    rng = np.random.default_rng(108)
    for x in range(0, W, 78):
        bh = int(rng.integers(240, 640))
        bw = int(rng.integers(58, 92))
        y0 = 1320 - bh
        dr.rectangle([x, y0, x + bw, 1340], fill=(12, 18, 42, 235))
        for wy in range(y0 + 22, 1300, 34):
            for wx in range(x + 12, x + bw - 14, 20):
                if rng.random() > 0.42:
                    dr.rectangle([wx, wy, wx + 10, wy + 16], fill=(253, 224, 71, 200))
    # Glowing converging highway lanes
    dr.polygon([(W // 2 - 42, 1320), (W // 2 + 42, 1320), (W + 180, H), (-180, H)], fill=(20, 26, 48, 255))
    dr.line([(W // 2, 1320), (W // 2, H)], fill=(253, 224, 71, 220), width=10)
    for s in range(0, 10):
        t0 = (s / 10.0) ** 1.4
        y_l = int(1320 + t0 * (H - 1320))
        dr.ellipse([W // 2 - 120 - int(t0 * 240), y_l, W // 2 - 90 - int(t0 * 220), y_l + 22], fill=(254, 240, 138, 120))
        dr.ellipse([W // 2 + 90 + int(t0 * 220), y_l, W // 2 + 120 + int(t0 * 240), y_l + 22], fill=(248, 113, 113, 120))
    img = img.filter(ImageFilter.GaussianBlur(radius=1.2))
    img.convert("RGB").save(os.path.join(IMG_DIR, "splash_hero_bg.jpg"), "JPEG", quality=88, optimize=True)


def main():
    print("Building V5.0.0 Studio PBR Asphalt Textures...")
    build_asphalt_set("city", (82, 92, 108), wet=False, exit_tint=(251, 191, 36), seed=11)
    build_asphalt_set("highway", (74, 82, 96), wet=False, exit_tint=(250, 204, 21), seed=22)
    build_asphalt_set("rain", (62, 76, 98), wet=True, exit_tint=(56, 189, 248), arrow_rgb=(186, 230, 253), seed=33)
    build_asphalt_set("night", (66, 80, 108), wet=True, exit_tint=(56, 189, 248), arrow_rgb=(224, 242, 254), seed=44)
    build_asphalt_set("village", (128, 112, 90), wet=False, exit_tint=(254, 240, 138), seed=55)

    print("Building Interlocking Pavers & Lush Grass...")
    build_pavers_and_grass()

    print("Building Architectural Facades & Indian Bazaar Shopfronts...")
    build_building_facade("bldg_glass_modern.png", (56, 189, 248), is_glass=True, is_night=False, seed=101)
    build_building_facade("bldg_glass_night.png", (30, 41, 82), is_glass=True, is_night=True, seed=102)
    build_building_facade("bldg_indian_bazaar_1.png", (245, 158, 11), is_glass=False, is_night=False, shop_titles="CHAI WALA", seed=103)
    build_building_facade("bldg_indian_bazaar_2.png", (244, 63, 94), is_glass=False, is_night=False, shop_titles="BHARAT BAKERY", seed=104)
    build_building_facade("bldg_indian_bazaar_3.png", (14, 165, 233), is_glass=False, is_night=False, shop_titles="MASALA MART", seed=105)
    build_building_facade("bldg_festival_night.png", (180, 83, 9), is_glass=False, is_night=True, shop_titles="UTSAV BAZAAR", seed=106)
    build_building_facade("bldg_village_cottage.png", (180, 104, 52), is_glass=False, is_night=False, shop_titles="KISAN STORE", seed=107)

    print("Building 2K Equirectangular Skybox Panoramas...")
    build_skybox("sky_day.jpg", (26, 118, 242), (125, 204, 255), (255, 242, 204), clouds=True, stars=False, sun_xy=(1520, 260, (255, 245, 195), 95), seed=201)
    build_skybox("sky_sunset.jpg", (55, 48, 163), (249, 115, 22), (253, 224, 71), clouds=True, stars=False, sun_xy=(1240, 420, (255, 200, 100), 120), seed=202)
    build_skybox("sky_rain.jpg", (24, 34, 48), (71, 85, 105), (148, 163, 184), clouds=True, stars=False, sun_xy=None, seed=203)
    build_skybox("sky_night.jpg", (7, 13, 38), (24, 38, 92), (56, 189, 248), clouds=True, stars=True, sun_xy=None, seed=204)
    build_skybox("sky_festival.jpg", (49, 16, 66), (154, 52, 18), (251, 191, 36), clouds=True, stars=True, sun_xy=None, seed=205)

    print("Building Splash Hero Backdrop...")
    build_splash_backdrop()
    print("SUCCESS: All V5.0.0 Studio PBR Textures & 2K Skyboxes built!")


if __name__ == "__main__":
    main()
