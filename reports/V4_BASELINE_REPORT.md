# V4.0 Baseline Report (Phase 0)

- **Branch:** `dev/v4.0` (branched cleanly from verified `main` commit `3cc33fd`; `v2.0.0` production release untouched).
- **Pre-Upgrade Backup:** `backups/pre-v4.0.0-backup.tar.gz` (`SHA-256: 6c41ef1e3ea6ed23c4e0c60ee29367e3fc5ad864ba256bf24766f9ccb81ca88a`).
- **Discrepancy Resolved:** Source code (`config.js` at `3cc33fd`) actually contained **26** game modes (expanded from 22 in `v2.0.0`). V4.0 consolidates these into **EXACTLY 8** crisp, distinct game modes while preserving every useful mechanic (signals, emergency missions, rain, night, tight moves, daily streak) as real level mechanics and modifiers.
- **Level Difficulty Bug Identified:** Levels 81–90 dropped to avg **5.7** optimal moves and 91–100 dropped to avg **6.3**, easier than Levels 51–80 (avg 9.9–10.8). V4.0 rebuilds a strictly ascending, BFS-verified difficulty curve across all 100 levels.
