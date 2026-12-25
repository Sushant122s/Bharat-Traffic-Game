# Bharat Traffic Escape — Release Guide

## Exact Commands to Finish GitHub Connection (Run Locally)
1. Re-authenticate GitHub CLI via browser (do NOT paste tokens in chat):
   ```bash
   gh auth login -h github.com
   ```
2. Choose repository visibility (**Public** recommended if you want ChatGPT to inspect the repo URL directly):
   ```bash
   cd "/home/sushant/Desktop/my games/bharat-traffic-escape"
   gh repo create Bharat-Traffic-Game --public --source=. --remote=origin --push
   # (Replace --public with --private if you want a private repository)
   ```
3. Add 4 signing secrets in **GitHub → Repo Settings → Secrets and variables → Actions**:
   - `ANDROID_KEYSTORE_BASE64` (output of `base64 -w 0 ~/bharat_traffic_escape_keys/upload-keystore.jks`)
   - `ANDROID_STORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (`bharat_upload`)
   - `ANDROID_KEY_PASSWORD`
4. Trigger your first **freshly compiled signed v2.0.0 APK + AAB** on GitHub Actions:
   - Open **Actions → Release Build & Publish → Run workflow**
   - Set `publish_release = true` when ready!
   - GitHub Actions runs all tests, compiles fresh `versionCode 3 / 2.0.0` APK + Play Store AAB, verifies signature, computes real SHA-256, generates `latest.json`, and publishes the Release!
5. Update `releases/latest.json` on `main` with the published release's real `sha256` and `apkSize` so in-game OTA clients detect future releases cleanly.
