# Realistic Vehicle Asset Report — V4.0

All **18 original Indian vehicle categories** are implemented in procedural sculpted beveled 3D (`ExtrudeGeometry`) with zero copyrighted or ripped assets:

- **Cars (5):** `hatch`, `sedan`, `suv`, `premium_suv`, `ev_car`
- **Rickshaws (2):** `auto`, `e_rickshaw`
- **Heavy / Transit (3):** `bus`, `school_bus`, `truck`
- **Commercial (2):** `van`, `mini_truck`
- **Rural (1):** `tractor`
- **Emergency (3):** `ambulance`, `police`, `fire_engine`
- **2-Wheelers (2):** `bike`, `scooter`

**Total unique Indian vehicle categories:** `5 + 2 + 3 + 2 + 1 + 3 + 2 = 18`

## V4.0 Upgrades Verified in Source (`js/scene3d.js`, `js/audio.js`)
- Wheel pivot groups with spoke bars rotating proportionally to slide/exit displacement.
- Smooth chassis suspension pitch tilt on vehicle motion (respects `reduceMotion`).
- Semi-transparent yellow headlight beam cones in `coastal_night`, `rainy_city`, and `festival_city`.
- Roadside Indian environment props with original branding: `BHARAT FUEL` petrol pump, `BUS STOP` shelter, striped road divider median.
- Vehicle-specific horn audio via `AudioManager.playHornFor(vehicleType)`.
- Crisp tinted glass windows, side mirrors, bumpers, alloy rims, and Indian license plates (`DL 01`, `MH 12`, `KA 05`, `UP 32`, `GJ 01`, `RJ 14`, `TN 09`, `WB 02`).
