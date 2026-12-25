# Performance Report (v3.0.0)

- `preserveDrawingBuffer` changed from `true` → `false` for mobile tiled-GPU throughput.
- Three graphics tiers actually tune renderer parameters:
  - **Low:** DPR 1.0, no shadows, 30 FPS cap, 10 particles, 40 rain streaks.
  - **Balanced:** DPR 1.5, 1024px PCF soft shadows, 60 FPS, 26 particles, 110 rain streaks.
  - **High:** DPR 2.0, 2048px PCF soft shadows, 60 FPS, 48 particles, 200 rain streaks.
- Battery-Friendly Mode independently caps render loop to ~30 FPS.
- Automatic `paused` stop skips rendering when backgrounded.
- Full GPU resource disposal on environment switches (`geometry`, `material`, `map`, `bumpMap`).
- WebGL context loss/restoration handler + graceful DOM fallback prevents blank crashes.
