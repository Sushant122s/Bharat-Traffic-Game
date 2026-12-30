# Bharat Traffic Escape

**3D Indian Traffic Escape Puzzle Game** — Created by **Sushant Pandey**.

![App Icon](store_assets/app_icon_512x512.png)

## Highlights (v6.0.0 — Full Hindi UI, Cinematic 3D & 18-Vehicle Showroom)
- **150 Strictly Ascending BFS-Verified Levels (ZERO Inversions):** Tougher sequential curve from L1 to L150 with tight move limits, cycling Railway Phatak gates (with fairness headroom), traffic signals, and locked vehicles.
- **5 Completely Isolated Game Modes:** *Classic Escape (150)*, *Extreme Jam (30)*, *Time Attack (30)*, *Emergency Rescue (30)*, and *Monsoon & Night (30)* — plus Daily Challenge & Lucky Spin Wheel.
- **Cinematic 3D Visuals & WebView 60 FPS Scaling (`js/scene3d.js`, `js/textures.js`):**
  - Detailed vehicle & street prop geometry: tire tread maps, hub caps, door seams, twin wipers, side mirrors, recessed bezels, amber turn pips, drainage grates, electrical poles with sagging catenary wires, striped road barricades, weathered zebra crossing, **CHAI TAPRI** kettle/cups/awning, and layered 3D Bazaar shopfront signboards.
  - Localized rain puddle `roughnessMap`/`metalnessMap` reflections, `PMREMGenerator` 2K skybox cubemaps, selective additive emissive bloom (zero `EffectComposer` overhead), `THREE.FogExp2` + WebGL1/2-safe `ShaderMaterial` volumetric light cones, `ACESFilmicToneMapping` per-mode color grading, and rolling FPS auto-scaling safeguard.
- **18 Distinct 3D Garage Showroom Vehicles (`js/garage3d.js`):** Every catalog vehicle renders its own clearcoat silhouette on an obsidian & metallic-gold turntable with flashing emergency strobes and proper GPU disposal.
- **Optimized ~11 MB APK & Multi-Track Stereo Audio (`js/audio.js`):** Optimized PBR textures (`-8.4 MB` smaller than v5.8.0), 3 stereo music tracks, rain ambience, live Indian city traffic ambience (`amb_city_traffic.ogg`), and sampled OGG SFX.
- **Live English & Hindi (`EN` / `हिन्दी`) UI (`js/i18n.js`, `js/ui.js`):** Dynamic instant switching across main menu, HUD, power-ups, Phatak badge, pause/win modals, garage tabs, shop, lucky spin, and OTA update controls.
- **Hardened Dual-Flavor Android Host:** Separate `direct` (OTA-enabled APK with HTTPS allowlist + SHA-256 + signing cert check) and `playStore` (OTA-disabled AAB, Google Play Billing `7.1.1` with server verification guard & ack retry, zero `REQUEST_INSTALL_PACKAGES`).

## Project Structure
- `app/` — Native Android host (`Java 17`, `AndroidX`, `WebViewAssetLoader`, `UpdateManager`, `SaveManager`, `MonetizationAdapter`) + offline Three.js game under `app/src/main/assets/www/`.
- `docs/` — Architecture, OTA plan, payment setup guide, and release documentation.
- `reports/` — Audits, difficulty, security, regression, and release readiness reports.
- `releases/` — Live OTA manifest (`releases/latest.json`) updated automatically by CI.
- `scripts/` — Level, texture, audio generators, and headless Chromium verification script.
- `tests/` — Automated Node.js unit test suites (`test_core.js`, `test_ota.js`, `test_v3_mechanics.js`).
- `.github/workflows/` — CI debug build & signed dual-flavor release publishing workflows.

## Quick Verification
```bash
node tests/test_core.js
node tests/test_ota.js
node tests/test_v3_mechanics.js
```

## Versioning & Release Process
See [RELEASE_PROCESS.md](RELEASE_PROCESS.md) and [CHANGELOG.md](CHANGELOG.md). Live OTA updates automatically via `releases/latest.json` on `main`.

## Security Note
Keystores, signing passwords, and access tokens are **never** stored in this repository. Configure GitHub Actions Secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) to enable automated signed releases.
