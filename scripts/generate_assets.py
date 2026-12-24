#!/usr/bin/env python3
"""
Generate polished, Play Store-ready App Icon (512x512), Android mipmap launcher icons,
adaptive foreground/background drawables, and Feature Graphic (1024x500)
with true RGBA alpha compositing for BHARAT TRAFFIC ESCAPE.
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

BASE = os.path.join(os.path.dirname(__file__), "..")
RES = os.path.join(BASE, "app", "src", "main", "res")
STORE = os.path.join(BASE, "store_assets")
os.makedirs(STORE, exist_ok=True)


def load_font(size, bold=True):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def draw_stylized_icon(size=512, transparent_bg=False):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0) if transparent_bg else (20, 24, 72, 255))
    s = size / 512.0

    if not transparent_bg:
        bg_draw = ImageDraw.Draw(img)
        for y in range(size):
            t = y / float(size - 1)
            r = int(16 + (234 - 16) * (t ** 1.75))
            g = int(20 + (88 - 20) * (t ** 1.55))
            b = int(72 + (14 - 72) * (t ** 1.15))
            bg_draw.line([(0, y), (size, y)], fill=(r, g, b, 255))

        # True alpha-composited warm radial sun glow
        glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        gd.ellipse([int(56*s), int(48*s), int(456*s), int(448*s)], fill=(255, 190, 70, 95))
        glow = glow.filter(ImageFilter.GaussianBlur(radius=max(4, int(36*s))))
        img = Image.alpha_composite(img, glow)

    # Drop shadow beneath road slab
    sh = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([int(54*s), int(128*s), int(462*s), int(410*s)], radius=int(48*s), fill=(5, 8, 22, 130))
    sh = sh.filter(ImageFilter.GaussianBlur(radius=max(2, int(10*s))))
    img = Image.alpha_composite(img, sh)

    d = ImageDraw.Draw(img)

    # Crisp asphalt road tile with golden border
    d.rounded_rectangle(
        [int(50*s), int(116*s), int(462*s), int(398*s)],
        radius=int(48*s),
        fill=(43, 50, 62, 255),
        outline=(251, 191, 36, 255),
        width=max(2, int(8*s)),
    )

    # Inner lane divider dashes
    for x in [86, 172, 258, 344]:
        d.rounded_rectangle([int(x*s), int(251*s), int((x+46)*s), int(265*s)], radius=int(4*s), fill=(253, 224, 71, 215))

    # Top blocker: Indian Yellow-Green Auto-Rickshaw
    d.rounded_rectangle([int(304*s), int(84*s), int(400*s), int(222*s)], radius=int(24*s), fill=(21, 128, 61, 255), outline=(15, 23, 42, 255), width=max(1, int(5*s)))
    d.rounded_rectangle([int(312*s), int(96*s), int(392*s), int(192*s)], radius=int(18*s), fill=(250, 204, 21, 255))
    d.rounded_rectangle([int(322*s), int(196*s), int(382*s), int(214*s)], radius=int(4*s), fill=(15, 23, 42, 255))

    # Bottom blocker: Red Indian City Bus
    d.rounded_rectangle([int(308*s), int(306*s), int(414*s), int(426*s)], radius=int(18*s), fill=(220, 38, 38, 255), outline=(15, 23, 42, 255), width=max(1, int(5*s)))
    d.rounded_rectangle([int(318*s), int(318*s), int(404*s), int(348*s)], radius=int(7*s), fill=(15, 23, 42, 255))
    d.rectangle([int(318*s), int(360*s), int(404*s), int(374*s)], fill=(250, 204, 21, 255))

    # Soft amber halo around Hero Saffron Car
    halo = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.rounded_rectangle([int(64*s), int(198*s), int(288*s), int(316*s)], radius=int(32*s), fill=(251, 191, 36, 155))
    halo = halo.filter(ImageFilter.GaussianBlur(radius=max(2, int(8*s))))
    img = Image.alpha_composite(img, halo)
    d = ImageDraw.Draw(img)

    # Hero Saffron Car charging toward EXIT
    d.rounded_rectangle([int(78*s), int(214*s), int(274*s), int(302*s)], radius=int(26*s), fill=(249, 115, 22, 255), outline=(255, 255, 255, 255), width=max(2, int(6*s)))
    # Tricolor center stripe
    d.rectangle([int(86*s), int(247*s), int(266*s), int(258*s)], fill=(255, 255, 255, 255))
    d.rectangle([int(86*s), int(258*s), int(266*s), int(269*s)], fill=(22, 163, 74, 255))
    # Cabin windshield
    d.rounded_rectangle([int(140*s), int(226*s), int(218*s), int(290*s)], radius=int(14*s), fill=(15, 23, 42, 255))
    # Headlights
    d.rounded_rectangle([int(264*s), int(226*s), int(278*s), int(246*s)], radius=int(4*s), fill=(254, 249, 195, 255))
    d.rounded_rectangle([int(264*s), int(270*s), int(278*s), int(290*s)], radius=int(4*s), fill=(254, 249, 195, 255))

    # Crisp emerald EXIT arrow chevron
    arrow_pts = [
        (int(292*s), int(242*s)), (int(348*s), int(242*s)), (int(348*s), int(220*s)),
        (int(412*s), int(258*s)), (int(348*s), int(296*s)), (int(348*s), int(274*s)),
        (int(292*s), int(274*s))
    ]
    d.polygon(arrow_pts, fill=(34, 197, 94, 255), outline=(255, 255, 255, 255))

    return img


def generate_feature_graphic():
    W, H = 1024, 500
    img = Image.new("RGBA", (W, H), (15, 23, 42, 255))
    d = ImageDraw.Draw(img)

    # Rich Indian dusk gradient
    for y in range(H):
        t = y / float(H - 1)
        r = int(14 + (217 - 14) * (t ** 1.9))
        g = int(18 + (92 - 18) * (t ** 1.6))
        b = int(62 + (24 - 62) * (t ** 1.25))
        d.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Soft radial accent glow behind icon
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([540, -10, 1060, 510], fill=(249, 115, 22, 100))
    glow = glow.filter(ImageFilter.GaussianBlur(55))
    img = Image.alpha_composite(img, glow)

    # Subtle translucent city skyline silhouette (cleanly behind text)
    sky = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sky)
    buildings = [
        (0, 320, 88), (82, 265, 76), (154, 295, 96), (246, 250, 90),
        (332, 305, 115), (442, 340, 105), (542, 315, 96),
        (736, 255, 86), (818, 210, 104), (918, 270, 106)
    ]
    for bx, by, bw in buildings:
        sd.rectangle([bx, by, bx + bw, H], fill=(15, 23, 42, 115))
        for wy in range(by + 16, H - 110, 28):
            for wx in range(bx + 12, bx + bw - 14, 22):
                sd.rectangle([wx, wy, wx + 9, wy + 11], fill=(253, 224, 71, 36))
    img = Image.alpha_composite(img, sky)

    # Drop shadow + icon badge on right
    ish = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(ish).rounded_rectangle([650, 98, 974, 422], radius=64, fill=(0, 0, 0, 145))
    ish = ish.filter(ImageFilter.GaussianBlur(16))
    img = Image.alpha_composite(img, ish)

    icon = draw_stylized_icon(324, transparent_bg=False)
    mask = Image.new("L", (324, 324), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, 324, 324], radius=64, fill=255)
    img.paste(icon, (650, 86), mask)

    # Subtle dark scrim left behind title for ultra crisp readability
    scrim = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(scrim).rectangle([0, 0, 620, H], fill=(12, 16, 40, 52))
    img = Image.alpha_composite(img, scrim)

    d = ImageDraw.Draw(img)
    f_big = load_font(64, True)
    f_sub = load_font(25, True)
    f_pill = load_font(22, True)

    d.text((62, 92), "BHARAT", font=f_big, fill=(255, 255, 255, 255))
    d.text((62, 162), "TRAFFIC", font=f_big, fill=(251, 191, 36, 255))
    d.text((62, 232), "ESCAPE", font=f_big, fill=(249, 115, 22, 255))

    # Tricolor accent bar
    d.rectangle([62, 316, 152, 326], fill=(249, 115, 22, 255))
    d.rectangle([152, 316, 242, 326], fill=(255, 255, 255, 255))
    d.rectangle([242, 316, 332, 326], fill=(22, 163, 74, 255))

    d.text((62, 348), "3D INDIAN TRAFFIC PUZZLE GAME", font=f_sub, fill=(241, 245, 249, 255))

    # Generously padded rounded pill for badge text
    badge_txt = "30 Verified Levels  •  Offline Ready"
    tb = d.textbbox((0, 0), badge_txt, font=f_pill)
    tw = tb[2] - tb[0]
    pill_x2 = 62 + tw + 52
    d.rounded_rectangle([62, 398, pill_x2, 452], radius=27, fill=(15, 23, 42, 225), outline=(251, 191, 36, 240), width=3)
    d.text((88, 412), badge_txt, font=f_pill, fill=(253, 224, 71, 255))

    out = os.path.join(STORE, "feature_graphic_1024x500.png")
    img.convert("RGB").save(out, "PNG", optimize=True)
    print(f"Generated polished {out}")


def main():
    icon_512 = draw_stylized_icon(512, transparent_bg=False)
    fg_432 = draw_stylized_icon(432, transparent_bg=True)

    icon_512.convert("RGB").save(os.path.join(STORE, "app_icon_512x512.png"), "PNG", optimize=True)
    print("Generated polished store_assets/app_icon_512x512.png")

    densities = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    for folder, px in densities.items():
        dpath = os.path.join(RES, folder)
        os.makedirs(dpath, exist_ok=True)
        resized = icon_512.resize((px, px), Image.LANCZOS)
        resized.convert("RGB").save(os.path.join(dpath, "ic_launcher.png"), "PNG", optimize=True)
        round_img = Image.new("RGBA", (px, px), (0, 0, 0, 0))
        rm = Image.new("L", (px, px), 0)
        ImageDraw.Draw(rm).ellipse([0, 0, px - 1, px - 1], fill=255)
        round_img.paste(resized, (0, 0), rm)
        round_img.save(os.path.join(dpath, "ic_launcher_round.png"), "PNG", optimize=True)

    drawable_dir = os.path.join(RES, "drawable")
    os.makedirs(drawable_dir, exist_ok=True)
    fg_padded = Image.new("RGBA", (432, 432), (0, 0, 0, 0))
    inner = fg_432.resize((300, 300), Image.LANCZOS)
    fg_padded.paste(inner, (66, 66), inner)
    fg_padded.save(os.path.join(drawable_dir, "ic_launcher_foreground.png"), "PNG", optimize=True)

    generate_feature_graphic()


if __name__ == "__main__":
    main()
