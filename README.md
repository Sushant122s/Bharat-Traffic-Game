# Bharat Traffic Escape

**3D Indian Traffic Escape Puzzle Game** — Created by **Sushant Pandey**.

![App Icon](store_assets/app_icon_512x512.png)

## Highlights (v2.0.0)
- **80 Clean, BFS-Verified 6×6 Levels** across 4 environments: *Indian City*, *Modern Metro*, *Highway NH-48*, and *Marine Drive Night*.
- **22 Playable Game Modes**: Classic Career, Daily Challenge, Time Rush (45s), Blitz (25s), Turbo (60s), Speedrun 3-Pack, Par Perfect, Precision +1, No Undo, Pure Brain (No Hints), Ironman Strict, Zen Relax, Double Coins (2×), Easy Warmup, City Tour, Metro Express, Highway Convoy, Marine Drive Night, Midnight Remix, Combo 5 Streak, Heavy Traffic Ops, and Boss Gauntlet.
- **Realistic Sculpted 3D Vehicles**: Beveled rounded sedans, hatchbacks, SUVs, yellow-green Indian auto-rickshaws, city buses, decorated highway trucks, and flashing emergency ambulances — with alloy rims, tinted windows, headlights, and Indian license plates.
- **HD Offline Graphics**: 1024×1024 procedural asphalt + bump map PBR textures, drifting clouds, streetlamps, glowing EXIT archway, and Low / HD / Ultra HD presets.
- **Built-in Safe OTA Updater** (for direct APK builds): Checks official GitHub Releases, validates SHA-256 + package name + signing certificate, and launches Android's official Package Installer without losing player progress.
- **Privacy & Offline Ready**: Core game works offline with atomic local save backup (`.bak`), no required account login, and no fake ads.

## Project Structure
- `app/` — Native Android host (`Java 17`, `AndroidX`, `WebViewAssetLoader`, `UpdateManager`) + offline Three.js game under `app/src/main/assets/www/`.
- `docs/` — Architecture, OTA plan, contributing, and release documentation.
- `reports/` — Project audit, security audit, OTA report, and test reports.
- `releases/` — Update manifest JSON schema and latest release metadata.
- `scripts/` — Level generator/BFS verifier, procedural audio & icon generators, headless Chrome verification script.
- `tests/` — Automated Node.js unit test suite (`test_core.js`, `test_ota.js`).
- `.github/workflows/` — CI debug build & controlled release publishing workflows.

## Quick Verification
```bash
node tests/test_core.js
node tests/test_ota.js
```

## Versioning & Release Process
See [RELEASE_PROCESS.md](RELEASE_PROCESS.md) and [CHANGELOG.md](CHANGELOG.md).

## Security Note
Keystores, signing passwords, and access tokens are **never** stored in this repository. Configure GitHub Actions Secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) to enable automated signed releases.
