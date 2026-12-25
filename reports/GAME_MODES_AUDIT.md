# Game Modes Audit (Resolving 22 vs 26 Discrepancy)

- **Actual Source Count (`3cc33fd`):** **26 modes** (`career`, `daily`, `signal_ops`, `emergency_ops`, `rainy_drive`, `village_run`, `festival_event`, `mumbai_rush`, `delhi_metro`, `time_rush`, `blitz_25`, `turbo_60`, `speedrun_3`, `par_perfect`, `hardcore_plus1`, `no_undo`, `no_hints`, `ironman`, `zen_relax`, `double_coins`, `city_tour`, `metro_express`, `highway_convoy`, `marine_night`, `combo_5`, `boss_gauntlet`).
- **Issue:** Too many overlapping modes cluttered the Mode Hub.
- **V4.0 Consolidation → EXACTLY 8 Distinct Modes:**
  1. `classic` — **Classic Traffic Puzzle** (strict 1→100 progression)
  2. `extreme` — **Extreme Challenge** (strict move limits `optimal + 1`, locked Undo/high difficulty pool)
  3. `time_attack` — **Time Attack** (strict countdown timers)
  4. `indian_city` — **Indian City Traffic** (realistic mixed traffic across City/Mumbai/Delhi/Village/Highway)
  5. `emergency` — **Emergency Rescue** (Ambulance, Police, Fire Engine priority missions + Signals)
  6. `monsoon` — **Monsoon Challenge** (rain, wet roads, fog, reduced visibility)
  7. `night_drive` — **Night Drive** (night lighting, headlight beams, streetlights, Festival lights)
  8. `daily` — **Daily Brain Challenge** (rotating deterministic daily puzzle + streak & personal best)
