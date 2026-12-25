# Final Release Readiness — V4.0.0 (`dev/v4.0`)

**Branch:** `dev/v4.0` (separate from `main`; `v2.0.0` live production & `v3.0.0` preserved untouched)  
**Target Version:** `versionCode 5`, `versionName "4.0.0"`  
**Package ID:** `com.bharattrafficescape.game` (unchanged for OTA & save compatibility)

## Release Gate Status
- [x] Pre-V4.0 backup created (`backups/pre-v4.0.0-backup.tar.gz`)
- [x] 100/100 levels strictly ascending & JS BFS-verified
- [x] Consolidated to exactly 8 distinct core game modes
- [x] Strict sequential level progression + anti-tamper save sanitizer
- [x] 18 Indian vehicles with wheel rotation, suspension tilt, headlight beams & vehicle-specific horns
- [x] 8 distinct Indian environments + `BHARAT FUEL` pump, `BUS STOP` shelter, road divider median
- [x] 4 graphics quality presets (`Low`, `Medium`, `High`, `Ultra`)
- [x] 6 sandbox billing products prepared (zero fake purchases / zero secrets)
- [x] 33/33 automated JS/OTA/Mechanics tests passed
- [ ] GitHub Actions CI Debug build on `dev/v4.0` (pushing next)
- [ ] Real-device testing on Vivo T2 Pro 5G (`PENDING` — no USB device attached)
- [ ] Explicit owner approval before merging to `main` or publishing `v4.0.0` release

**DO NOT publish a production release until real-device checks pass and owner explicitly approves.**
