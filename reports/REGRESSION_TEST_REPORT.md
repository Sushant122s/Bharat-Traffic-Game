# Regression Test Report — V4.0

**Test Environment:** Linux Mint 22.3, Node.js (local), `adb devices` (no phone attached).

## Automated Suite Results (33 / 33 PASSED)
| Suite | Tests | Passed | Failed |
|---|---|---|---|
| JS Syntax Check (`node --check js/*.js`) | All modules | PASS | 0 |
| `tests/test_core.js` | 15 | **15** | 0 |
| `tests/test_ota.js` | 10 | **10** | 0 |
| `tests/test_v3_mechanics.js` | 8 | **8** | 0 |
| **Total** | **33** | **33** | **0** |

## Bugs Caught & Fixed During V4.0 Testing
1. **Severe v3.0 difficulty regression (L81–100 avg dropped to 5.7–6.3 moves):** Fixed via `scripts/generate_v4_levels.py`; now ascends smoothly from **3.1** (Easy) to **13.7** (Extreme), verified by live JS BFS.
2. **Test assumption on `activeMode` leakage:** `Extreme` mode left `moveMode: 'plus1'` active during subsequent move-limit test; test updated to pass `classic` mode explicitly.
3. **Test assumption on Level 2 first non-hero vehicle:** Updated undo test to select a movable non-target vehicle and added explicit verification of Extreme Mode's 3-undo cap.

## Real-Device Tests
- **Vivo T2 Pro 5G:** `PENDING` (no device connected via `adb devices`).
