# Bugs & Risks Report (Verified Against Commit `ee15d98`)

1. **HIGH — Play Store Manifest Contamination:** `REQUEST_INSTALL_PACKAGES` and `FileProvider` were declared in `app/src/main/AndroidManifest.xml`, so even `-PplayStoreBuild=true` AABs inherited the restricted permission. **Fix:** Separate `direct` and `playStore` product flavors + CI manifest verification gate.
2. **HIGH — Save Replacement Window:** `SaveManager.java` called `saveFile.delete()` before confirming `tempFile.renameTo(saveFile)`. **Fix:** Verify temp JSON first, copy valid primary → `.bak`, rollback from `.bak` if rename fails.
3. **MEDIUM — WebView Path & CSP Hardening:** `shouldInterceptRequest` did not check exact `/assets/www/` path prefix or enforce a `Content-Security-Policy` `<meta>` tag. **Fix:** Strict scheme/host/path check + CSP + restricted bridge registration.
4. **MEDIUM — Global `touch-action: none`:** Declared on `html, body`, interfering with natural scrolling on smaller WebViews. **Fix:** Restrict strictly to `#scene-container` & canvas.
5. **MEDIUM — `preserveDrawingBuffer: true` & Continuous Idle Render:** Wastes mobile GPU bandwidth & battery. **Fix:** Set `preserveDrawingBuffer: false`, add WebGL context loss/restore + fallback, idle throttle, Battery-Friendly mode, and Reduce Motion toggle.
