# Bugs Fixed (v3.0.0)

1. **Play Store Restricted Permission Leak:** Moved `REQUEST_INSTALL_PACKAGES` & `FileProvider` exclusively into `app/src/direct/AndroidManifest.xml`; verified absent in `src/main/` and gated in CI.
2. **Save Replacement Safety:** Hardened `SaveManager.java` to validate the temp JSON file and write a verified `.bak` before replacing primary, with rollback recovery.
3. **WebView Security:** Added exact scheme/host/path (`/assets/www/`) validation, traversal guard (`..`), `MIXED_CONTENT_NEVER_ALLOW`, disabled multiple windows/popups, and strict `Content-Security-Policy` `<meta>`.
4. **Mobile Scrolling:** Removed global `touch-action: none` from `html, body`; restricted strictly to `#scene-container` and `canvas`.
5. **GPU / Battery Performance:** Changed `preserveDrawingBuffer` from `true` to `false`, added `webglcontextlost`/`restored` handling + fallback UI, implemented Battery-Friendly 30 FPS cap & Reduce Motion toggle.
6. **Duplicate `localScores` Edit Bug:** Caught by `test_core.js` immediately and cleaned up cleanly before commit.
