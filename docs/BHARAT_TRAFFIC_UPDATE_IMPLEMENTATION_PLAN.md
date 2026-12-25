# Bharat Traffic Escape — OTA Update Implementation Plan

## Goals
1. Enable every player using the distributed APK to check, download, verify, and install official updates cleanly inside the game — preserving all saved data, levels, coins, skins, achievements, and settings.
2. Keep security strict: HTTPS-only, official GitHub domain allowlist, SHA-256 integrity validation, package identity check, signing certificate digest verification, and official Android Package Installer (`FileProvider` + user confirmation — NO silent/bypassed installs).

## Architecture Decisions
- **Pinned Repository:** Configured cleanly in `UpdateManager.java` & `build.gradle` (`GITHUB_OWNER = "Sushant122s"`, `GITHUB_REPO = "Bharat-Traffic-Game"`).
- **Manifest Validation (`js/updater.js` + `UpdateManager.java`):**
  - Strictly validates `versionCode` (int > installed), `versionName` (non-empty string), `apkUrl` (HTTPS only, allowlisted GitHub domains, `.apk` suffix), `sha256` (exact 64-hex string), `apkSize` (positive bytes), `mandatory` (bool), `minSupportedVersionCode` (int).
- **Storage & Atomic Download:**
  - Downloads to `getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS)/updates/update.apk.part` (or internal `getCacheDir()/updates/`).
  - Checks `StatFs` free bytes >= `apkSize * 1.25 + 20 MB`.
  - Computes streaming SHA-256 while writing; rejects & deletes partial file on mismatch or cancel.
  - Atomically renames `.part` → `bharat-traffic-escape-update.apk`.
- **Pre-Install Verification:**
  - Uses `PackageManager.getPackageArchiveInfo` (`GET_SIGNING_CERTIFICATES` on API 28+ / `GET_SIGNATURES` on API 24–27) to verify:
    1. `archiveInfo.packageName` equals `com.bharattrafficescape.game`.
    2. `archiveInfo.getLongVersionCode()` > installed `versionCode`.
    3. Signing certificate SHA-256 matches installed app certificate SHA-256!
- **Permission & Install:**
  - On Android 8+ (API 26+), checks `canRequestPackageInstalls()`. If false, opens `Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES` with clear UI prompt.
  - Launches official Android Package Installer via `FileProvider` (`${applicationId}.fileprovider`). User explicitly confirms installation; existing app data is preserved in place (never uninstalls).
- **Rate Limit & Throttling:**
  - Automatic background check throttled to max once every 12 hours (`lastCheckAt` cached in `SharedPreferences`); manual "Check for Updates" button always available in Settings & About.
  - Gracefully handles HTTP `403`/`429` rate limits, offline state, and timeouts without crashing or interrupting gameplay.
