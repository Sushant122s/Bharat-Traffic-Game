# All Levels Difficulty Report — V4.0

**Generator:** `scripts/generate_v4_levels.py` (precomputed bitmask BFS solver)  
**Verification:** 100/100 levels passed **live JavaScript `PuzzleSolver.solve()`**, uniqueness check, structural validation, and strict tier-by-tier ascending assertions in `tests/test_core.js`.

## Verified Difficulty Curve (Optimal Moves)
| Level Range | Rating | Min Moves | Max Moves | Avg Moves | Environment(s) |
|---|---|---|---|---|---|
| L01–L10 | Easy | 2 | 5 | **3.1** | `indian_city` |
| L11–L20 | Medium | 5 | 6 | **5.2** | `indian_city`, `mumbai_city` |
| L21–L35 | Medium | 7 | 9 | **7.7** | `mumbai_city`, `delhi_city` |
| L36–L50 | Hard | 8 | 11 | **9.2** | `highway` |
| L51–L65 | Hard | 8 | 18 | **10.9** | `indian_village`, `rainy_city` |
| L66–L80 | Expert | 10 | 15 | **11.9** | `rainy_city`, `coastal_night` |
| L81–L90 | Master | 10 | 15 | **13.2** | `coastal_night`, `festival_city` |
| L91–L100 | Extreme | 11 | 18 | **13.7** | `festival_city` |

## Regression Fixed vs v3.0.0
- In v3.0.0, Levels 81–90 averaged only **5.7** moves and Levels 91–100 averaged **6.3** moves (easier than Levels 51–80!).
- In V4.0.0, every tier strictly climbs from **3.1** avg (Easy) to **13.7** avg (Extreme), with peak 18-move jams.
- Special mechanics integrated cleanly: **Traffic Signals** (`hasSignal`), **Locked Vehicles** (`lockedVehicleId`), **Weather** (`clear`, `light_rain`, `heavy_rain`, `fog`, `sunset`, `night`, `festival_night`), and hero rescue missions (`ambulance`, `police`, `fire_engine`, `school_bus`, `tractor`, `ev_car`).
- Zero duplicate board layouts across all 100 levels.
