# Bharat Traffic Escape — OTA Update System Report

## Implemented Components
- **`app/src/main/java/com/bharattrafficescape/game/UpdateManager.java`**: Hardened HTTPS-only GitHub Release updater with 12h auto-check throttle, manual check support, rate-limit handling (`403`/`429`), streaming progress/speed callbacks, cancellation, `StatFs` storage guard, SHA-256 verification, `PackageManager` package/version/signing-cert verification, atomic rename, `canRequestPackageInstalls()` check, and official `FileProvider` + `ACTION_VIEW` Package Installer handoff.
- **`app/src/main/res/xml/file_paths.xml`**: Scoped strictly to `updates/` cache/downloads folders.
- **`app/src/main/java/com/bharattrafficescape/game/GameBridge.java`**: Exposes `checkForUpdates`, `downloadUpdate`, `cancelUpdateDownload`, `installUpdate`, `isOtaEnabled`, `getAppVersion`, `getAppVersionCode`.
- **`app/src/main/assets/www/js/updater.js`**: Strict manifest validator, HTTPS domain allowlist, version comparator, size formatter, and native bridge client.
- **UI Integration (`index.html`, `js/ui.js`, `js/main.js`)**: Styled Update Available modal (current vs latest version, mandatory/optional badge, What's New, features, bug fixes, APK size, live `%` & `KB/s` progress bar, Download / Cancel / Install / Remind Later / Check Again) plus "Check for Updates" buttons in Settings and About.
- **Build Gate (`app/build.gradle`)**: `BuildConfig.OTA_ENABLED = true` for direct APKs, `false` when `-PplayStoreBuild=true` is passed for Google Play AABs.

## Data Preservation
Updates install over the existing package (`com.bharattrafficescape.game`) with the matching upload signing certificate — never uninstalling — preserving all player progress, unlocked levels, coins, skins, achievements, and settings.
