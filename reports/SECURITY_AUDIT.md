# Security Audit — V4.0

| Control | Status | Details |
|---|---|---|
| Play Store manifest isolation | PASS | `app/src/main/AndroidManifest.xml` excludes `REQUEST_INSTALL_PACKAGES`; isolated to `src/direct/AndroidManifest.xml` and verified in CI. |
| WebView origin & CSP hardening | PASS | Exact local asset origin check, `..` traversal blocked, `MIXED_CONTENT_NEVER_ALLOW`, CSP `<meta>` present in `index.html`. |
| Save-system anti-tamper | PASS | `SaveManager.sanitizeSave` walks `1..100` sequentially; tampered `unlockedLevel` cannot bypass incomplete levels. |
| Crash-safe native saves | PASS | Temp write + `fsync` + JSON validation + verified `.bak` rollback in `SaveManager.java`. |
| OTA update security | PASS | HTTPS-only, official repo URL check, expected package ID check, SHA-256 verification, Android Package Installer flow (never silent install). |
| Payment & secret hygiene | PASS | Zero hardcoded signing passwords, API tokens, production ad IDs, or client-side payment bypasses. |
| SSL verification | PASS | Never disabled anywhere. |
| Touch scrolling safety | PASS | Global `touch-action: none` removed from `html, body`; restricted to `#scene-container` & canvas. |
