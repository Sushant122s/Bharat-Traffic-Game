# Contributing to Bharat Traffic Escape

1. Keep gameplay logic pure and unit-testable inside `app/src/main/assets/www/js/`.
2. Never commit keystores (`*.jks`, `*.keystore`), `keystore.properties`, `local.properties`, APKs, AABs, or API tokens.
3. Run automated tests before committing:
   ```bash
   node tests/test_core.js
   node tests/test_ota.js
   ```
4. For level changes, regenerate and verify via `python3 scripts/generate_levels.py` so every level stays unique and BFS-solvable.
5. Do not publish GitHub Releases on experimental commits; use the controlled release workflow described in `RELEASE_PROCESS.md`.
