# Update System Documentation (Direct APK vs Google Play)

## Dual Flavor Architecture (`app/build.gradle`)
- **`direct` flavor** (`assembleDirectRelease`):
  - `BuildConfig.OTA_ENABLED = true`
  - Includes `app/src/direct/AndroidManifest.xml` (`REQUEST_INSTALL_PACKAGES` + scoped `FileProvider`).
  - Fetches `https://raw.githubusercontent.com/Sushant122s/Bharat-Traffic-Game/main/releases/latest.json`.
  - Validates exact package name, monotonic `versionCode`, HTTPS allowlist, redirected hops, storage space (`StatFs`), streaming SHA-256, and signing certificate match before launching Android's official Package Installer.
  - Shows **Current vs Latest version**, **What's New**, **APK size**, **progress `%` & speed**, **Retry/Cancel**, and **Last checked** date inside Settings & About.
- **`playStore` flavor** (`bundlePlayStoreRelease`):
  - `BuildConfig.OTA_ENABLED = false`
  - **Completely excludes** `REQUEST_INSTALL_PACKAGES` and `FileProvider` (enforced by automated CI gate).
  - Directs users to Google Play updates (ready to link `com.google.android.play:app-update` In-App Updates API during Play Console onboarding).
