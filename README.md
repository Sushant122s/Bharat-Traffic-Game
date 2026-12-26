# Bharat Traffic Escape

**3D Indian Traffic Escape Puzzle Game** — Created by **Sushant Pandey**.

![App Icon](store_assets/app_icon_512x512.png)

## Highlights (v5.0.0 — Studio Asset Edition)
- **150 Strictly Ascending, BFS-Verified 6×6 Levels** across 8 distinct Indian environments.
- **Real Studio PBR Textures & 2K Skyboxes:** 1024px asphalt/paver/grass albedo, normal & roughness maps, Indian Bazaar shopfronts, 2048×1024 skybox panoramas driving `PMREMGenerator` car reflections, and crisp `1080×1920` Splash backdrop.
- **Multi-Track Stereo Audio Engine:** 3 dynamic stereo music tracks, stereo rain + thunder ambience, city ambience, and sampled OGG SFX pack.
- **Genuine Google Play Billing 7.1.1 (`playStore` flavor)** with strict HTTPS server-side verification hook (`BILLING_VERIFY_URL`) + clean disabled stub in `direct` APK builds.
- **Modular Architecture:** `js/textures.js` PBR cache, `js/telemetry.js` offline local-only analytics, `scripts/build_v5_textures.py`, `scripts/build_v5_audio.py`.
- **8 Consolidated, Rule-Accurate Game Modes**: *Classic Traffic Puzzle*, *Extreme Challenge*, *Time Attack (45s)*, *Indian City Traffic*, *Emergency Rescue*, *Monsoon Challenge*, *Night Drive*, and *Daily Brain Challenge*.
- **Strict Sequential Progression**: Level `N` remains locked until Level `N-1` is completed via the game engine, with tamper-resistant `SaveManager` validation and fair Undo limits on Hard/Expert/Master/Extreme.
- **18 Original Indian Vehicles**: Hatchback, Sedan, SUV, Premium SUV, EV Car, Auto-Rickshaw, E-Rickshaw, City Bus, School Bus, Delivery Van, Cargo Truck, Mini Truck, Rural Tractor, Ambulance, Police SUV, Fire Engine, Motorcycle, and Scooter — with rotating spoke wheels, suspension pitch, headlight beam cones, and vehicle-specific horn audio.
- **Environment & Audio Immersion**: `BHARAT FUEL` petrol pump, `BUS STOP` shelter, road divider medians, dynamic weather (`clear`, `light_rain`, `heavy_rain`, `fog`, `sunset`, `night`, `festival_night`), synthesized rain ambience, engine slide, and brake SFX.
- **4 Graphics Quality Presets**: `Low`, `Medium`, `High`, and `Ultra` (plus Battery-Friendly 30 FPS & Reduce Motion).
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
See [RELEASE_PROCESS.md](RELEASE_PROCESS.md) and [CHANGELOG.md](CHANGELOG.md). Live production release remains `v2.0.0` until owner approves publishing `v4.0.0`.

## Security Note
Keystores, signing passwords, and access tokens are **never** stored in this repository. Configure GitHub Actions Secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) to enable automated signed releases.
