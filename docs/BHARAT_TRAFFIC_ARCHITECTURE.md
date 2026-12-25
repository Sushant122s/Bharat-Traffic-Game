# Bharat Traffic Escape — System Architecture

## Layers
1. **Native Android Host (`app/src/main/java/com/bharattrafficescape/game/`)**
   - `MainActivity.java`: Portrait immersive fullscreen host, `WebViewAssetLoader` serving local APK assets strictly from `https://appassets.androidplatform.net/`, `WebChromeClient` console logging, lifecycle & back-button routing.
   - `GameBridge.java`: Scoped `@JavascriptInterface` bridge for atomic save, haptics (API 24–36 safe), monetization status, version info, and OTA update controls.
   - `SaveManager.java`: Atomic temp-file write + `fsync` + `.bak` recovery + JSON validation.
   - `MonetizationAdapter.java`: Safe disabled monetization adapter (zero fake ads, zero production ad IDs).
   - `UpdateManager.java`: Hardened in-game OTA updater (HTTPS allowlist, GitHub Release manifest check, streaming download with progress/speed/cancel/retry, storage space check via `StatFs`, SHA-256 verification, `PackageManager` package/version/signing cert compatibility check, atomic final APK move, official `FileProvider` + `ACTION_VIEW` Package Installer launch).
2. **Offline 3D Game Engine (`app/src/main/assets/www/`)**
   - `vendor/three.min.js`: Offline Three.js 0.160.0 (MIT).
   - `js/config.js`: Creator metadata, 22 game modes, 4 environments, 8 skins, 14 achievements, graphics presets.
   - `js/levels.js`: 80 clean, unique, BFS-verified 6×6 levels + deterministic Daily Challenge.
   - `js/solver.js`: Exact BFS shortest-path solver & structural validator.
   - `js/game.js`: Authoritative gameplay engine, mode rules, live timers, chain queues, Undo/Hint/Fail/Win.
   - `js/scene3d.js`: HD sculpted beveled 3D vehicles, 1024px PBR asphalt + bump maps, contact shadows, drifting clouds, night lighting, generous touch hitboxes, swipe-flick assist.
   - `js/storage.js`, `js/rewards.js`, `js/achievements.js`, `js/audio.js`, `js/monetization.js`, `js/updater.js`, `js/ui.js`, `js/main.js`.
3. **Automation & Release Infrastructure**
   - `.github/workflows/ci-debug.yml`: Automated tests + debug APK build on push/PR (no automatic release publishing).
   - `.github/workflows/release.yml`: Manual `workflow_dispatch` or `v*` tag controlled release build → unit tests → signed APK/AAB → `apksigner` verify → SHA-256 checksum → `releases/latest.json` manifest → authorized GitHub Release.
   - `scripts/`: Asset, audio, level generation & headless Chrome verification scripts.
   - `releases/`: Update manifest schema (`update-manifest.schema.json`) & release manifest (`latest.json`).

## Important Policy Note: Direct APK vs Google Play
- **Direct / sideloaded APK builds** enable `UpdateManager` (`BuildConfig.OTA_ENABLED = true`).
- **Google Play AAB builds** MUST disable self-updating APKs (`-PplayStoreBuild=true` sets `OTA_ENABLED = false` and omits `REQUEST_INSTALL_PACKAGES` handling) to comply with Google Play Device and Network Abuse policy.
