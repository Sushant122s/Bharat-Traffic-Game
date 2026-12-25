# Bharat Traffic Escape — Security Audit

| Control | Status | Details |
|---|---|---|
| HTTPS-only network traffic | PASS | `android:usesCleartextTraffic="false"` + URL scheme check in both Java & JS. |
| Trusted domain allowlist | PASS | Only `github.com`, `api.github.com`, `raw.githubusercontent.com`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com`. |
| Validated redirects | PASS | `setInstanceFollowRedirects(false)` with manual host validation (max 4 hops). |
| No embedded GitHub tokens | PASS | Zero access tokens in APK or source. |
| No hardcoded signing secrets | PASS | `keystore.properties` gitignored; CI reads GitHub Secrets and cleans up with `if: always()`. |
| SHA-256 integrity check | PASS | Streaming digest compared before atomic rename; partial file deleted on mismatch. |
| Package & version check | PASS | `PackageManager.getPackageArchiveInfo` enforces exact package name & strictly newer `versionCode`. |
| Signing cert compatibility | PASS | Compares SHA-256 of archive signing certificate against installed app certificate. |
| Official installer only | PASS | Uses `FileProvider` + `Intent.ACTION_VIEW` + `canRequestPackageInstalls()` (zero silent bypass). |
| Scoped `FileProvider` paths | PASS | Limited strictly to `updates/` subdirectories. |
| WebView sandboxing | PASS | `allowFileAccess=false`, `allowContentAccess=false`, navigation locked to `appassets.androidplatform.net`. |
| Play Store policy safety | PASS | `-PplayStoreBuild=true` sets `BuildConfig.OTA_ENABLED = false` for AAB builds. |
