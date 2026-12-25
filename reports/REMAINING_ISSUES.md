# Remaining Issues & Honest Limitations

1. **Physical Vivo T2 Pro 5G Verification:** `PENDING` (no USB phone attached during development).
2. **Live OTA Self-Update End-to-End Test:** Requires installing `v2.0.0` (already live) and publishing `v3.0.0` as an authorized GitHub Release.
3. **Google Play In-App Updates Library:** Not added yet in v3.0.0 (zero unneeded Play Core binary bloat while not published on Play Console); flavor isolation & Play Store URL fallback are ready.
4. **Hindi Localization Depth:** Core labels/buttons translated (`i18n.js`); secondary descriptive paragraphs remain in English for clarity and can be expanded incrementally.
5. **Production v3.0.0 GitHub Release:** Held as a **dry-run build verification** (`publish_release=false`) per autonomous safety rule — approve when ready to publish!
