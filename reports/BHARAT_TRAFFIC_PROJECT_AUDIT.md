# Bharat Traffic Escape — Project Audit (`Phase 1`)

- **Audit Date:** 2026-12-25
- **Project Root:** `/home/sushant/Desktop/my games/bharat-traffic-escape`
- **Creator:** Sushant Pandey
- **Framework:** Native Android (`Java 17`, `AndroidX AppCompat 1.7.1`, `Activity 1.10.1`, `Core 1.15.0`, `WebKit 1.14.0` / `WebViewAssetLoader`) + offline-bundled `Three.js 0.160.0` (MIT)
- **Build System:** Gradle `8.14.3` + Android Gradle Plugin `8.13.0` (`compileSdk 36`, `targetSdk 36`, `minSdk 24`)
- **Application ID:** `com.bharattrafficescape.game`
- **Source Version:** `versionName "2.0.0"`, `versionCode 3`
  - *Note:* The fast-repacked local APK (`bharat-traffic-escape-v2.0.0-release.apk`) carries all v2.0.0 web assets over the v1.1.0 compiled binary (`versionCode 2` in manifest). Running the new GitHub Actions Release workflow produces a fresh Gradle-compiled APK/AAB with `versionCode 3` / `2.0.0`.
- **Signing Configuration:** External gitignored `keystore.properties` pointing to `~/bharat_traffic_escape_keys/upload-keystore.jks` (no secrets exposed in source or reports).
- **Existing Assets & Features:**
  - 80 clean BFS-verified 6×6 levels across 4 environments (`Indian City`, `Modern Metro`, `Highway NH-48`, `Marine Drive Night`).
  - 22 playable game modes (`Core`, `Timed`, `Skill`, `Relax`, `World`, `Gauntlet`).
  - Sculpted beveled 3D vehicles (`ExtrudeGeometry`), 1024px asphalt + bump PBR textures, 8 hero skins, 15 UI screens, 14 achievements, daily 7-day rewards, `bgm_indian_lounge.ogg` (33 KB).
  - Creator watermark: `Created by Sushant Pandey`.
- **Existing Update Mechanism:** None prior to this implementation.
- **Existing CI/CD Workflows:** None prior to this implementation.
- **GitHub CLI Status:** `gh 2.45.0` installed (account `Sushant122s`); saved token expired (`gh auth login -h github.com` required before pushing).
