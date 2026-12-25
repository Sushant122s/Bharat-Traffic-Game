# Vehicle Audit — V4.0 Baseline & Upgrades

**Baseline Verified At:** `3cc33fd` (v3.0.0) → upgraded on `dev/v4.0`

## All 18 Original Indian Vehicle Categories
| # | ID | Category | Length | Notes |
|---|---|---|---|---|
| 1 | `hatch` | Cars | 2 | Sculpted beveled hatchback + tinted glass + Indian plate |
| 2 | `sedan` | Cars | 2 | Classic 3-box sedan, wing mirrors, chrome bumpers |
| 3 | `suv` | Cars | 2 | Roof rack, rear-mounted spare tire |
| 4 | `premium_suv` | Cars | 2 | Executive dark SUV with LED lightbar |
| 5 | `ev_car` | Cars | 2 | Aero electric silhouette with green EV trim |
| 6 | `auto` | Rickshaw | 2 | Iconic green-yellow curved canopy 3-wheeler |
| 7 | `e_rickshaw` | Rickshaw | 2 | Blue-white open-canopy city Toto |
| 8 | `bus` | Heavy | 3 | Metro transit bus with AC roof unit & route box |
| 9 | `school_bus` | Heavy | 3 | Safety-striped bright yellow school bus |
| 10 | `van` | Commercial | 2 | High-roof delivery van |
| 11 | `truck` | Heavy | 3 | Decorated Indian highway truck + cab crown + tarp |
| 12 | `mini_truck` | Commercial | 2 | Compact flatbed goods carrier |
| 13 | `tractor` | Rural | 2 | Oversized rear wheels, vertical exhaust |
| 14 | `ambulance` | Emergency | 2 | Flashing red/blue lightbar + red cross |
| 15 | `police` | Emergency | 2 | Traffic cruiser with blue band + flashing beacon |
| 16 | `fire_engine` | Emergency | 3 | Ladder rack + flashing red/amber beacons |
| 17 | `bike` | 2-Wheeler | 2 | Street commuter motorcycle |
| 18 | `scooter` | 2-Wheeler | 2 | Step-through urban scooter |

## V4.0 Realism Additions Applied
- **Dynamic wheel rotation:** Every 4-wheel alloy wheel pivot now carries a spoke bar and rotates proportionally to vehicle movement distance.
- **Chassis suspension pitch:** Smooth tilt proportional to acceleration/slide motion (disabled when `reduceMotion` is enabled).
- **Headlight beam cones:** Soft additive yellow headlight cones render in `coastal_night`, `rainy_city`, and `festival_city` (disabled in `Low` quality preset).
- **Vehicle-specific horn audio:** Heavy diesel air horn (`bus`, `truck`, `fire_engine`), siren chirp (`ambulance`, `police`), nimble high beep (`auto`, `e_rickshaw`, `bike`, `scooter`), classic double-horn (cars).
