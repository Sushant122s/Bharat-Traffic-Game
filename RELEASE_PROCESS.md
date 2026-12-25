# Release Process — Bharat Traffic Escape

## Versioning Strategy (Semantic Versioning + Monotonic `versionCode`)
- `versionCode`: Strictly increasing positive integer (`1`, `2`, `3`, `4`, ...). **Never reuse or decrease.**
- `versionName`: `MAJOR.MINOR.PATCH` (e.g., `2.0.0`, `2.0.1`, `2.1.0`).

## Required GitHub Repository Secrets (for Signed Releases)
In **GitHub → Repository Settings → Secrets and variables → Actions**, add:
- `ANDROID_KEYSTORE_BASE64`: Base64 encoding of `upload-keystore.jks` (`base64 -w 0 upload-keystore.jks`).
- `ANDROID_STORE_PASSWORD`: Keystore password.
- `ANDROID_KEY_ALIAS`: `bharat_upload`
- `ANDROID_KEY_PASSWORD`: Key password.

Never paste secrets into issues, commits, or chat.

## How to Publish a New Update
1. Bump `versionCode` and `versionName` in `app/build.gradle`, `config.js`, `index.html`, and `GameBridge.java`.
2. Update `CHANGELOG.md` with accurate release notes.
3. Run local checks:
   ```bash
   node tests/test_core.js && node tests/test_ota.js
   ```
4. Commit and push to `main`.
5. In GitHub → **Actions → Release Build & Publish → Run workflow** (or push a tag like `v2.1.0`).
6. The workflow runs tests, builds the signed APK & AAB, verifies package/version/signature, computes SHA-256, generates `latest.json`, and publishes the GitHub Release.
7. Existing players tapping **Check for Updates** (or opening the game after the 12-hour check interval) automatically receive the update prompt!

## Google Play Store Builds
For Google Play `.aab` uploads, pass `-PplayStoreBuild=true` (automated in `release.yml`) so self-updating OTA APK logic is disabled in compliance with Google Play policy.
