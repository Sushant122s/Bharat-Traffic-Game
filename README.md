# Bharat Traffic Escape

**3D Indian Traffic Escape Puzzle Game** — Created by **Sushant Pandey**.

![App Icon](store_assets/app_icon_512x512.png)

## Highlights (v4.2.0)
- **Genuine Google Play Billing 7.1.1 (`playStore` flavor)** with strict HTTPS server-side verification hook (`BILLING_VERIFY_URL`) + clean disabled stub in `direct` APK builds.
- **PBR Environment Reflections (`PMREMGenerator`)**, wet asphalt puddle `roughnessMap`, sky-reflective automotive glass with B/C pillars, front grilles, chrome emblems, fog lamps, dual exhaust tips, and floating **3D golden padlock badge** on locked vehicles.
- **100 Strictly Ascending, BFS-Verified 6×6 Levels** across 8 distinct Indian environments: *Modern Indian City*, *Mumbai Inspired*, *Delhi Inspired*, *Indian Highway (NH-48)*, *Indian Village*, *Rainy City*, *Night City*, and *Festival City*. Optimal moves climb cleanly from **3.1** avg (Easy) to **13.7** avg (Extreme).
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
