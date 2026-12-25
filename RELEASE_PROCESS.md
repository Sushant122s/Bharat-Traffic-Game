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

## Owner Standing Policy (Effective 2026-12-25)
- **Always publish live OTA updates** for every completed new feature or bug fix after all automated tests and manifest/signature checks pass.
- Bump `versionCode` strictly monotonically (`3` → `5` → `6` → ...) and update `CHANGELOG.md`, `releases/latest.json`, and the official GitHub Release together so players always receive updates via **Settings → Check for Updates**.

## How to Publish a New Update
1. Bump `versionCode` and `versionName` in `app/build.gradle`, `config.js`, and `index.html`.
2. Update `CHANGELOG.md` with accurate release notes.
3. Run local checks:
   ```bash
   node tests/test_core.js && node tests/test_ota.js && node tests/test_v3_mechanics.js
   ```
4. Commit and push to `main`.
5. Run the release workflow with `publish_release=true` (or push a tag like `v4.0.1`):
   ```bash
   gh workflow run release.yml --ref main -f release_title="Bharat Traffic Escape vX.Y.Z" -f release_notes="..." -f publish_release=true
   ```
6. The workflow runs tests, builds the signed `direct` APK & `playStore` AAB, verifies package/version/signature and manifest isolation (`REQUEST_INSTALL_PACKAGES` excluded from Play Store), computes SHA-256, generates `latest.json`, publishes the GitHub Release, and updates `releases/latest.json` on `main`.
7. Existing players tapping **Check for Updates** (or opening the game after the 12-hour check interval) automatically receive the update prompt!

## Google Play Store Builds
`release.yml` automatically builds the Google Play compliant flavor (`bundlePlayStoreRelease`) with `OTA_ENABLED = false` and zero `REQUEST_INSTALL_PACKAGES`.
