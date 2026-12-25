# Graphics & Performance Report — V4.0

## 4 Configurable Quality Presets (`js/config.js`, `js/scene3d.js`)
| Preset | DPR Cap | Shadows | Shadow Size | Particles | AA | Rain Streaks | Headlight Beams | Target FPS |
|---|---|---|---|---|---|---|---|---|
| `low` | `1.0` | Off | 512 | 10 | Off | 45 | Off | 30 |
| `medium` *(migrated from `balanced`)* | `1.35` | On | 1024 | 26 | On | 110 | On | 60 |
| `high` | `1.75` | On | 1536 | 44 | On | 190 | On | 60 |
| `ultra` | `2.0` | On | 2048 | 64 | On | 280 | On | 60 |

## Rendering Optimizations
- `preserveDrawingBuffer: false` reduces mobile GPU memory bandwidth.
- `webglcontextlost` / `webglcontextrestored` listeners with clean fallback message.
- Animation loop pauses cleanly on Android `onPause` / tab `visibilitychange`.
- Battery-Friendly Mode & `low` preset cap frame rate to ~30 FPS.
- `reduceMotion` disables rain streak animation & chassis suspension tilt.
- Procedural Three.js geometry keeps total offline asset payload compact (~1 MB APK/AAB).

## Real-Device Performance Status
- **Target Device:** Vivo T2 Pro 5G (8 GB RAM, 256 GB storage).
- **Status:** `PENDING` — no physical device attached via `adb devices` in this session.
