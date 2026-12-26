# Bharat Traffic Escape

**3D Indian Traffic Escape Puzzle Game** — Created by **Sushant Pandey**.

![App Icon](store_assets/app_icon_512x512.png)

## Highlights (v5.1.0 — Grandmaster Realism & Live World Edition)
- **150 Redefined, Strictly Ascending BFS-Verified Levels (ZERO Inversions):** Tougher sequential curve from L1 to L150 with tight move limits, zero duplicate layouts, signals, and locked vehicles.
- **5 Focused, Distinct Game Modes:** *Classic Escape*, *Extreme Jam*, *Time Attack (Dynamic Timer)*, *Emergency Rescue*, and *Monsoon & Night* — plus dedicated Daily Challenge button on Home.
- **Live Animated Indian City:** Moving outer-road traffic, gliding sky birds, swaying trees, twinkling festival lights, rain splash ripples, glowing emergency strobe ground washes, and floating golden hero beacon.
- **Seamless PBR & High-Contrast Night/Rain Visibility:** Toroidally seamless grass (zero seams!), `emissiveMap` glowing night windows, LED cat-eye road studs, warm streetlamp pools, *CHAI TAPRI* stall, outer avenue, and distant skyline silhouettes.
- **Real Studio PBR Textures & 2K Skyboxes:** 1024px asphalt/paver/grass albedo, normal & roughness maps, Indian Bazaar shopfronts, 2048×1024 skybox panoramas driving `PMREMGenerator` car reflections, and crisp `1080×1920` Splash backdrop.
- **Multi-Track Stereo Audio Engine:** 3 dynamic stereo music tracks, stereo rain + thunder ambience, city ambience, and sampled OGG SFX pack.
- **Genuine Google Play Billing 7.1.1 (`playStore` flavor)** with strict HTTPS server-side verification hook (`BILLING_VERIFY_URL`) + clean disabled stub in `direct` APK builds.
- **Modular Architecture:** `js/textures.js` PBR cache, `js/telemetry.js` offline local-only analytics, `scripts/build_v5_textures.py`, `scripts/build_v5_audio.py`.
- **Play Store & Direct Flavor Isolation**: Separate `direct` (OTA-enabled APK) and `playStore` (OTA-disabled AAB, zero `REQUEST_INSTALL_PACKAGES`) Gradle flavors enforced by CI.
- **Sandbox Payment Architecture**: 6 non-consumable products prepared with flavor separation (`docs/PAYMENT_SETUP_GUIDE.md`); zero live charges, zero fake purchases, zero hardcoded secrets.
- **English & Hindi UI** (`EN` / `हिन्दी`), crash-safe atomic local saves, and offline-first gameplay.

## Project Structure
- `app/` — Native Android host (`Java 17`, `AndroidX`, `WebViewAssetLoader`, `UpdateManager`, `SaveManager`, `MonetizationAdapter`) + offline Three.js game under `app/src/main/assets/www/`.
- `docs/` — Architecture, OTA plan, payment setup guide, and release documentation.
- `reports/` — V4.0 baseline audits, difficulty, modes, vehicles, graphics, security, regression, and release readiness reports.
- `releases/` — Update manifest JSON schema and latest production release metadata (`v2.0.0`).
- `scripts/` — V4.0 bitmask BFS level generator (`generate_v4_levels.py`), audio & icon generators, and headless Chrome verification script.
- `tests/` — Automated Node.js unit test suites (`test_core.js`, `test_ota.js`, `test_v3_mechanics.js`).
- `.github/workflows/` — CI debug build & controlled dual-flavor release publishing workflows.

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
