# Real-Device Test Checklist (Vivo T2 Pro 5G)

**Status:** `PENDING` — attach device via USB debugging and run checks below before approving production release.

- [ ] Install `direct` Debug/Release APK on top of existing `v2.0.0` (do NOT uninstall!) and confirm save data migration (`v1/v2 → v4`).
- [ ] Verify Splash → Main Menu displays `100 Levels • 8 Modes • 18 Vehicles` and `Created by Sushant Pandey`.
- [ ] Verify scrolling on Modes, Levels, Settings, Garage, and Shop screens.
- [ ] Test strict progression: tap Level 2 on fresh save → blocked with `"Clear Level 1 to unlock!"`.
- [ ] Clear Level 1 → Level 2 unlocks; verify wheel rotation, suspension tilt, and optimal comparison badge on Win screen.
- [ ] Test Restart confirmation modal when `moves > 0`.
- [ ] Test Traffic Signal RED/GREEN switching and Locked Vehicle countdown.
- [ ] Test `Low`, `Medium`, `High`, and `Ultra` presets + Battery-Friendly 30 FPS mode + `Reduce Motion`.
- [ ] Test `Monsoon Challenge` (rain ambience + wet road) & `Night Drive` (headlight beam cones + streetlights).
- [ ] Test vehicle-specific horns via Horn button.
- [ ] Test English ↔ Hindi (`हिन्दी`) toggle.
- [ ] Test backgrounding/resuming app (music pauses, state preserved).
- [ ] Check thermal & FPS feel on 10+ minute play session.
- [ ] Verify OTA update modal checks `latest.json` gracefully when online and handles offline gracefully.
