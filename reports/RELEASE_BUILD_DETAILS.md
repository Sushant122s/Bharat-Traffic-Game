# Release Build Details (v3.0.0)

- **Package ID:** `com.bharattrafficescape.game`
- **Version:** `versionName "3.0.0"`, `versionCode 4`
- **SDK Targets:** `minSdk 24`, `compileSdk 36`, `targetSdk 36`
- **Flavors:**
  - `direct`: `OTA_ENABLED=true`, includes `REQUEST_INSTALL_PACKAGES` + `FileProvider`
  - `playStore`: `OTA_ENABLED=false`, **NO `REQUEST_INSTALL_PACKAGES`**, **NO `FileProvider`**
- **Signing Key:** Preserved upload key (`SHA-256 02598ec83c11002e8809c335c6a59321ea1b36e040fd351cee56fb48e035b1f2`) via GitHub Actions Secrets.
- **Note:** Production GitHub Release for `v3.0.0` is NOT auto-published; run `release.yml` with `publish_release=true` after your real-device sign-off.
