# Changelog

## [6.1.0] — 2026-12-30 *(Global Root-Cause Visual Overhaul Across All 150 Levels & 5 Modes — Live OTA)*
### Fixed & Upgraded Globally
- **Zero Curb Clipping (`js/scene3d.js`):** Tightened shared vehicle bounds (`L = v.len * CELL - 0.44`, `W = CELL * 0.58`) giving generous `0.22m` clearance per end so NO beveled bus, truck, auto, car, tractor, spare tire, bumper, exhaust, or license plate ever clips over the orange-white curb boundary in any of the 150 levels.
- **Grounded Contact Shadows (`js/scene3d.js`):** Fixed root-cause bug where `_addContactShadow` sat at `y = 0.015` (buried *underneath* the road top at `y = 0.020`!). Raised cleanly to `y = 0.026` with `polygonOffset` (`sHalo` at `0.028`, `heroHalo` at `0.029`) and added contact shadows underneath all outer-road traffic prefabs!
- **Zero Duplicate Bazaar Names (`js/scene3d.js`):** Replaced the colliding 4-name hash with a sequential 12-name Indian Bazaar deck (`BHARAT BAKERY`, `UTSAV BAZAAR`, `SHARMA MEDICAL`, `GUPTA GENERAL`, `VERMA SWEETS`, `PATEL HARDWARE`, `MEHTA TEXTILES`, `DESAI BOOKS`, `RAJA ELECTRONICS`, `SINGH DAIRY`, `KISAN AGRO`, `MUMBAI SNACKS`).
- **Grid-Snapped Lane Markings (`js/scene3d.js`):** Snapped EXIT-row dashed centerline strictly inside cells `0..4` (clean stop before cell-5 zebra crossing) and added `polygonOffset` flush seating on outer perimeter road dashes.
- **Rooftops, Foliage, Outer Traffic & Skyline (`js/scene3d.js`):** Replaced flat shop roofs with raised 4-wall parapets, weathered concrete slabs, ribbed Sintex water tanks, AC outdoor condenser units, DTH dishes, and glass-tower HVAC/beacon masts; upgraded trees to multi-tier layered organic foliage clusters & 9-frond coconut palms; upgraded outer-road traffic to beveled car/auto prefabs with wheels, rims & contact shadows; upgraded distant skyline silhouettes with stepped towers, heritage domes, telecom spires & night window pin-lights.
- **Per-Mode Dramatic Grading (`js/scene3d.js`):** Added `applyModeGrading()` tuning `FogExp2` dusk/mist tint, `ACESFilmicToneMapping` exposure (de-washed Day `1.07–1.08`), and rim lights distinctly across *Classic Escape*, *Time Attack* (amber dusk), *Emergency Rescue* (steel-cyan twilight), *Extreme Jam* (slate contrast), and *Monsoon & Night*.

## [6.0.0] — 2026-12-30 *(Full Dynamic Hindi UI, Play Billing Ack Hardening & Docs Sync — Live OTA)*
### Added & Improved
- **Dynamic Full-UI English & Hindi (`EN` / `हिन्दी`) Toggle (`js/ui.js`):** Added `UIManager.applyLanguage()` so switching languages immediately updates Main Menu, bottom nav bar, HUD action buttons, Undo/Hint/Signal/Phatak dynamic labels, power-up tray (preserving live qty badges!), Pause/Win modals, Garage tabs, Lucky Spin, Chest modal, Shop Restore, and OTA Update buttons.
- **Play Billing Acknowledgement Hardening (`FlavorBillingAdapter.java`):** Added automatic retry-once and explicit status event reporting on `acknowledgePurchase()` failures to protect Play Store purchases from silent 3-day auto-refunds.
- **Updated Documentation (`README.md`, `reports/REMAINING_ISSUES.md`):** Synced project overview and honest remaining-items tracker to `v6.0.0` (150 levels, 5 isolated modes, 18 distinct 3D vehicles, ~11 MB optimized APK).

## [5.9.0] — 2026-12-30 *(18-Vehicle 3D Showroom, Live City Ambience & 8.4 MB Smaller APK — Live OTA)*
### Added & Optimized
- **18 Distinct 3D Garage Showroom Models (`js/garage3d.js`):** Every vehicle in `VEHICLE_CATALOG` now renders its own unmistakable clearcoat 3D silhouette on the obsidian & metallic-gold turntable — Auto-Rickshaw (3-wheel yellow-green canopy), E-Rickshaw Toto, Motorcycle & Scooter (chrome forks/exhaust), Rural Tractor (oversized rear wheels + vertical exhaust), Highway Truck (painted crown + tarp), Mini Truck, City Bus (AC unit + route sign), School Bus, Ambulance (red cross + flashing strobes), Fire Engine (ladder + flashing strobes), Police SUV (beacon), Premium SUV (LED bar + sunroof), SUV (roof rack + rear spare), Delivery Van, EV Car, Sedan, and Hatchback — plus live tire treads, side mirrors, headlamp glow sprites, and proper GPU disposal on vehicle switches!
- **Live City Traffic Ambience (`js/audio.js`, `js/ui.js`):** Wired the bundled `amb_city_traffic.ogg` loop for subtle ambient traffic sound during non-rain urban/highway/night stages (auto-pauses during rain, village, menus, system pause, or muted SFX).
- **8.4 MB Smaller APK & Faster Mobile Decode (`textures/*.png`):** Optimized 11 heavy asphalt/terrain PNG maps (`14.27 MB → 5.90 MB`, **58.7% reduction**) while keeping full `1024×1024` albedo sharpness and crisp `512×512` normal/roughness maps with zero filename changes.
- **Deeper Hindi Localization (`js/i18n.js`):** Added Hindi translations for power-ups, Phatak gate states, Lucky Spin, bonus challenges, chest, garage tabs, and OTA update states.

## [5.8.0] — 2026-12-30 *(Cinematic 3D Visuals, Wet Reflections, Selective Bloom & Volumetric Fog — Live OTA)*
### Upgraded
- **Detailed Vehicle & Street Geometry (`js/scene3d.js`):** Tire tread bump/roughness maps + brushed hub caps, door panel seams, twin wipers, distinct side mirror stalks/caps, recessed dark headlight/taillight bezels, amber turn-signal pips, upgraded auto-rickshaw detailing, mortar-seamed curb stones, cast-iron drainage grates, electrical poles with sagging catenary wires, striped road barricades with amber reflectors, weathered zebra crossing + tire tracks, **CHAI TAPRI** corrugated awning/kettle/cups/stool, and layered 3D Bazaar shopfront signboards.
- **Enhanced PBR Texture Caching (`js/textures.js`):** Added deterministic cached procedural maps (`getPuddleMaps`, `getTireTreadPack`, `getGlowSpriteTexture`, `getWetStreakTexture`) with `_bteCached` guard, stronger `normalScale`/`bumpScale` contrast, and balanced clearcoat paint (`clearcoat: 0.94`, `envMapIntensity: 1.35`).
- **Wet Reflections (*Monsoon & Night*):** Localized rain puddle `roughnessMap` + `metalnessMap` (near-zero roughness in puddles, damp asphalt outside) paired with `PMREMGenerator` 2K skybox reflections + elongated additive reflection streaks under lamps, cat-eye studs, CHAI TAPRI, festival bulbs, and neon Bazaar signage (zero planar mirror cost).
- **Selective Emissive Bloom:** Zero-dependency additive radial glow sprites strictly on high-emissive lights (headlights, dynamic flare brake lights, flashing red/blue emergency strobes, LED cat-eye studs, active traffic signal lens, streetlamps, CHAI TAPRI bulb, festival bulbs, barricade reflectors, neon signs, and hero golden beacon).
- **Volumetric Fog & Light Cones:** Replaced linear `THREE.Fog` with per-mode `THREE.FogExp2` + WebGL1/2-safe `ShaderMaterial` soft additive volumetric cones on streetlamps, CHAI TAPRI bulb, outer traffic headlights, puzzle headlights, and golden hero beacon.
- **Color Grading & Adaptive 60 FPS Scaling:** Per-mode `ACESFilmicToneMapping` exposure tuning (cool cyan-indigo shadows vs warm amber pools in *Monsoon & Night*; crisp vibrant Day) + automatic rolling FPS safeguard (`< 32 FPS` sheds volumetric cones, halves bloom opacity, caps DPR to `1.0`).

## [5.7.1] — 2026-12-30 *(Stability, Fairness & Texture Safety Fixes — Live OTA)*
### Fixed
- **Railway Phatak Exit Guard (`game.js`, `ui.js`):** Signal GREEN exit now properly checks that any active Railway Phatak gate is OPEN so players cannot bypass closed gates.
- **Phatak Move-Limit Fairness (`game.js`):** Levels with a cycling Railway Phatak now guarantee at least `optimalMoves + 3` moves so tight limits cannot make waiting for an open gate unwinnable.
- **Crane Lift Undo Safety (`game.js`, `main.js`):** Clearing the undo stack after removing a vehicle prevents `"Vehicle missing"` errors and board state desync; active hint arrows also clear immediately.
- **Free Green Power-Up Value & Auto-Exit (`game.js`, `ui.js`, `config.js`):** Free Green now also opens a closed Railway Phatak on Signal+Phatak stages and triggers the exit sequence immediately when the path is clear.
- **Accurate Per-Run Challenge & Combo Tracking (`main.js`, `ui.js`):** Properly resets `comboCount`, road coins, and bump counters across restarts, mode starts, next/replay, and timeouts, and records bonus challenges/combos on Signal exits too.
- **Cached GPU Texture Disposal Fix (`textures.js`, `scene3d.js`):** Prevents disposing shared `TextureLib` cached textures (skyboxes, asphalt, pavers, facades) during board/environment reloads, and safely disposes non-cached `normalMap`/`emissiveMap` resources to avoid black textures and GPU memory leaks.
- **Reward Callback Collision Guard (`monetization.js`):** Added numeric counter to `_bteRewardCb_` IDs (still matching native `^_bteRewardCb_\d+$` validation).
- **150-Level Metadata Sync (`config.js`, `index.html`, `updater.js`):** Updated *Bharat Legend* achievement from `100` to `150` Classic levels and refreshed environment subtitles.

## [5.7.0] — 2026-12-26 *(AAA Dark Navy, Graphite & Metallic-Gold UI/UX Redesign — Live OTA)*
### Redesigned
- **Complete AAA Design System (`css/style.css`):** Deep dark-navy, graphite, and midnight-blue foundation with controlled saffron, emerald, and brushed metallic-gold accents, hairline glass borders, realistic layered elevation shadows, tabular numerals, and consistent spacing/radii across all 15 screens and dialogs.
- **Bespoke SVG Icon Sprite Sheet:** Replaced noisy UI emojis across navigation, HUD, modes, power-ups, challenges, shop, rank, and dialogs with crisp custom inline SVG vector icons.
- **Main Home Screen:** Refined editorial typography, compact top wallet/profile pills, unobstructed center 3D Indian city diorama, single hook chip tucked cleanly beside the subtle creator watermark, satin saffron Play button, and modern frosted 5-tab bottom navigation bar.
- **Board-First Gameplay HUD:** Slim floating midnight-glass top bar, compact power-up tray with SVG icons, and clean bottom action deck (Undo, Reset, Horn, Signal, Hint).
- **Architectural Mode Cards & Level Map:** Upgraded the 5 isolated modes to structured dark-navy cards with SVG emblems, left color indicators, and progress bars; refined the 150-level map with clear completed, active, and locked states.
- **Luxury 3D Garage Showroom (`garage3d.js`):** Upgraded turntable to obsidian with brushed metallic-gold rings and studio 3-point key/rim/fill lighting.
- **Jewel-Toned Lucky Spin Wheel:** Added metallic-gold outer bezel and refined jewel-toned slices with crisp centered labels.
- **Release Metadata Cleanup:** Updated About version display (`v5.7.0`) and `.github/workflows/release.yml` default title/notes to match `v5.7.0`.

## [5.6.1] — 2026-12-26 *(Mystery Chest Modal Overlay Fix — Live OTA)*
### Fixed
- **Fixed Mystery Chai Break Chest modal overlay bug:** Added missing `.mini-modal`, `.mini-modal.active`, and `.mini-modal-card` styles in `style.css` so `#modal-chest` stays hidden (`display: none`) until a player unlocks their 5-win Mystery Chest, then opens as a crisp centered glassmorphic card!

## [5.6.0] — 2026-12-26 *(Unstoppable Addiction & Prestige Edition — Live OTA)*
### Added & Polished
- **🏆 City Rank & Player XP Level-Up System:** Earn real XP on every win and climb **6 Indian Ranks** (*Street Rookie → Auto Ustad → Signal Inspector → Flyover Boss → Traffic King → Bharat Legend*) with live XP progress bar on the Main Menu and bonus ₹ Rank-Up celebrations (`+150` → `+600 ₹`)!
- **⚡ Golden Fever 2× Coin Mode (`x4+` Combo):** Hitting a `x4` Rush Combo lights up a radiant golden Fever border, plays a fanfare chime, and **doubles ALL road coin pickups (`2× ₹`)**!
- **🎁 Mystery Chai Break Chest (Every 5 Wins):** Automatically pops a shaking Golden Treasure Chest modal after every 5th victory for a surprise jackpot (`+180–320 ₹` + random free Power-Up)!
- **Live Menu Hook Chip & Win Hype Bar:** Keeps players excited with live next-chest / free-spin / next-rank hooks!
- **Polished Spin Wheel Labels:** Shortened `"Crane Lift"` → `"Crane"` and `"Free Green"` → `"Green"` so every wheel slice is crisp and centered!

## [5.5.0] — 2026-12-26 *(Lucky Spin Wheel, Bonus Challenges, Metro Train, Police & Victory Card — Live OTA)*
### Added
- **🎡 Daily Lucky Spin Wheel (`#screen-daily`):** Interactive 8-slice spinning wheel with free daily spin for coins, Crane Lift, Time Freeze, Free Green, or **500 ₹ Jackpot!**
- **🎯 3 Level Bonus Mini-Challenges on Win Screen:** *All 3 Road Coins (`+45 ₹`)*, *Zero-Bump Clean Drive (`+35 ₹`)*, and *Combo Master x3+ (`+40 ₹`)*!
- **🚇 Live Moving Elevated Metro Train + 👮 Animated Traffic Police:** 3-coach articulated Metro train gliding across Delhi/Mumbai viaducts + khaki/white Traffic Police constable waving his STOP/GO baton beside EXIT!
- **🗣️ Full Hindi (`हिन्दी`) Desi Reaction Bubbles + Auto Festival Dates:** Native Hindi one-liners when language is set to हिन्दी, plus automatic festival banners for Republic Day, Holi, Independence Day & Diwali!
- **🖼️ Shareable Victory Card PNG Generator:** Branded `720×900` tricolor result card generated offline on HTML5 `<canvas>` for WhatsApp/Instagram sharing!

## [5.4.0] — 2026-12-26 *(Power-Ups, Railway Phatak & 3D Garage Showroom — Live OTA)*
### Added & Polished
- **3 Real Playable Power-Ups (Buyable with ₹ Coins in Shop + 2 Free Each):**
  - **Crane Lift (`🏗️`, `120 ₹`):** Arm Crane → tap any blocking vehicle to fly it cleanly off the road with a golden spark ring!
  - **Time Freeze (`❄️`, `80 ₹`):** Freezes `Time Attack` countdown for 10 seconds with a cyan frost glow border!
  - **Free Green (`🟢`, `60 ₹`):** Instantly switches any RED traffic signal to GREEN!
- **Indian Railway Crossing Gate (`🚂 PHATAK`):** Appears on every 10th Classic level (`L10, L20...`) and every 5th stage of *Extreme Jam* & *Emergency Rescue*. Animated striped boom gate alternates CLOSED ↔ OPEN every 3 moves with authentic double-clang railway bell audio!
- **Live 3D Rotating Garage Showroom (`js/garage3d.js`):** Interactive 360° swipe-to-spin clearcoat car turntable on a glowing neon podium right inside the *Garage* screen (auto-pauses when leaving the screen!).
- **Rising Combo Pitch Audio + Single-Line Pill Polish:** Fixed `.hud-combo-pill` wrapping (`🔥 x3` stays sleek single-line!) and added ascending pentatonic combo chimes (`playComboChime`).

## [5.3.0] — 2026-12-26 *(Arcade Juice, Road Coins, Combos & Desi Humor Edition — Live OTA)*
### Added
- **Spinning 3D Collectible Road Coins:** 3 gleaming golden ₹ coins spawn on open road cells in every puzzle — slide ANY car across them for instant `+15 ₹`, sparkling burst, ring shockwave, and floating popup!
- **Rush Combo Streak (`x2`–`x8`):** Fast consecutive moves build a glowing pulsing HUD Combo Multiplier (`🔥 SUPER FLOW x3!`, `⚡ UNSTOPPABLE x5!`) and award bonus coins on win!
- **Funny Desi Traffic Reaction Bubbles:** Crisp 3D-projected speech bubbles right above vehicles (*"Horn OK Please!"*, *"Side do bhai!"*, *"Arre brake maar!"*, *"Oye ruko!"*, *"🔓 KHUL GAYA!"*, *"🚦 RUKO! RED!"*, *"🚀 SHABASH! NIKAL GAYE!"*).
- **Turbo Escape Celebration:** Radial speed-lines overlay (`#turbo-overlay`), orange/cyan exhaust flame streams behind the hero car, and 4-wave tricolor confetti fireworks on exit!
- **Squash-and-Stretch Physics + Main Menu Honk:** Tactile bounce settle on car release/bump, pulsing red urgency vignette under 10s in Time Attack, and tapping the hero car on the Main Menu makes it honk, jump, and pop a reaction bubble!

## [5.2.0] — 2026-12-26 *(Live Pouring Rain, 100% Isolated Modes & Showroom Clearcoat Cars — Live OTA)*
### Added & Upgraded
- **100% Isolated Game Mode Sections (ZERO Cross-Mode Progress Bleed):**
  - Every mode now has its **own dedicated stage section (`#screen-mode-levels`) & separate persistent save slot (`modeProgress`)** — winning in *Extreme Jam*, *Time Attack*, *Emergency Rescue*, or *Monsoon & Night* **NEVER** unlocks or modifies *Classic Escape* or any other mode!
  - Dedicated standalone **30-stage campaigns** inside each side mode (*Extreme #1–30*, *Timer #1–30*, *Rescue #1–30*, *Monsoon/Night #1–30*) plus Classic's **150-stage campaign** (`Classic #1–150`).
  - Added automated isolation unit test in `tests/test_core.js` proving zero cross-mode bleed.
- **Truly LIVE Pouring Monsoon Rain:**
  - Replaced invisible 1px WebGL `LineSegments` with **`InstancedMesh` slanted 3D raindrop streak ribbons** (fast single draw call, crisp on every Android GPU!).
  - Added lightweight pure-CSS diagonal falling rain overlay (`#rain-overlay`, `pointer-events: none`) synced to rain levels.
  - Increased wet asphalt puddle ripples (`14` live rings) + subtle atmospheric **lightning sheet-flash** every 5–8 seconds in `heavy_rain` (respects `reduceMotion`).
- **Showroom-Grade Realistic Cars:**
  - Upgraded glossy automotive paint to **`MeshPhysicalMaterial` with `clearcoat: 0.92`** reflections!
  - Added **4 flared wheel-arch fenders**, **5-spoke diamond-cut metallic alloy rims + red brake calipers**, **front splitter lip & honeycomb grille + chrome bar**, **projector LED DRLs**, **full-width connected rear LED taillight strip + rear diffuser**, **windshield wiper blades**, **chrome door handles**, **roof shark-fin antenna**, and **tinted panoramic glass sunroof**!

## [5.1.1] — 2026-12-26 *(Night/Rain Clarity & Texture Fallback Hotfix — Live OTA)*
### Fixed
- **Eliminated black skyscrapers & black asphalt flash on Night Drive / Monsoon:** Always mount instant high-contrast procedural building & asphalt textures (with glowing windows on frame 1!) and seamlessly swap in studio 1024px PNG textures inside `onLoad` once fully decoded.
- **Eliminated heavy-rain fog washout on Extreme Jam / Monsoon:** Pushed `heavy_rain` fog range from `18–52` → `32–88` so the board, locked vehicle, and golden 3D padlock remain razor-sharp.
- **Refined gliding bird altitude & opacity** so birds frame the distant sky without crossing behind the Main Menu title text.

## [5.1.0] — 2026-12-26 *(Grandmaster Realism & Live World Edition — Live OTA)*
### Changed & Added
- **ALL 150 Levels Redefined & Strictly Ascending (ZERO Inversions):** Eliminated all 33 previous difficulty dips so **every single level from L1 to L150 is strictly non-decreasing in optimal BFS moves** (`opt[i] <= opt[i+1]`), with much tougher Master/Extreme jams, tighter move limits, and signals/locks concentrated across harder tiers.
- **Consolidated Game Modes (8 → 5 Focused Modes):** Clean, distinct mode hub: *Classic Escape (150 LVL)*, *Extreme Jam (L91–150, Max 2 Undos)*, *Time Attack (Dynamic Countdown)*, *Emergency Rescue (Signals & Priority)*, and *Monsoon & Night (Wet Roads & Headlights)*. Daily Challenge lives cleanly on the Home bottom bar.
- **LIVE World Animations:** Continuous outer-road moving Indian traffic (cars & auto-rickshaws), gliding birds across sunlit skies, swaying trees & palms (stronger during Monsoon!), twinkling festival fairy lights, expanding rain splash ripples on wet asphalt, pulsing red/blue emergency strobe ground washes, and a bobbing golden 3D target beacon above your hero car.
- **Graphics Realism, Clarity & Night Visibility Overhaul:**
  - True **seamless toroidal noise** in `terrain_grass.png` — completely eliminated visible ground tile seams!
  - Brighter high-contrast Night & Monsoon asphalt, luminous LED cat-eye road studs, glowing streetlamp light pools, and real **`emissiveMap` glowing windows** on night skyscrapers and *UTSAV BAZAAR* storefronts!
  - Added outer perimeter avenue with dashed lanes, corner bollards, distant horizon skyline silhouettes, and roadside *CHAI TAPRI* stall.
  - Clearer night vehicle paint pop + clearer lock tip wording (`"slide X other car(s) to unlock!"`).
- **E2E Verification Fix:** Added `.jpg` MIME type in `scripts/verify_in_browser.cjs` so real 2K equirectangular skybox panoramas render inside headless Chromium screenshots.

## [5.0.0] — 2026-12-26 *(Large-Scale Studio Asset Edition — Live OTA)*
### Added
- **Real High-Resolution Studio PBR Textures (`textures/`):** 1024×1024 seamless asphalt albedo, normal & roughness maps (City, Highway, Rain Puddles, Night, Village), interlocking Indian concrete paver blocks (`albedo` + `normal`), lush grass terrain, and architectural facades with original Indian Bazaar shopfronts (*CHAI WALA*, *BHARAT BAKERY*, *MASALA MART*, *UTSAV BAZAAR*, *KISAN STORE*).
- **2K Equirectangular Skybox Panoramas (`2048×1024`):** Clear Day, Golden Sunset, Monsoon Storm, Starry Night with Moon, and Festive Twilight — driving real-time `PMREMGenerator` reflections across car paint, chrome grilles, alloy rims, and glass!
- **Splash Screen Hero Backdrop:** Crisp `1080×1920` Indian skyline & highway illustration.
- **Studio Multi-Track Stereo Audio (`audio/`):** 3 full stereo OGG music tracks (`bgm_indian_lounge.ogg`, `bgm_highway_drive.ogg`, `bgm_monsoon_night.ogg`) switching dynamically by environment, stereo rain + thunder ambience (`amb_rain_stereo.ogg`), city ambience, and 10 sampled stereo SFX!
- **150 BFS-Verified Levels:** Expanded from 100 → **150** with 50 brand-new Master/Extreme challenges (`L101–L150`).
- **Modular Pro Architecture:** `js/textures.js` cached PBR loader & `js/telemetry.js` strictly offline local-only analytics shown in Statistics.

## [4.2.2] — 2026-12-26 *(Fog Clarity Fix — Live OTA)*
### Fixed
- **Fixed washed-out fog on Indian Village levels:** Pushed fog range from `16–48` to `30–88` so the horizon stays misty while the puzzle board, locked vehicle, and 3D golden padlock stay razor-sharp.

## [4.2.1] — 2026-12-26 *(Visual Screenshot Polish & UX Bug Fixes — Live OTA)*
### Fixed
- **Fixed mid-air floating vehicles on Menu/Time Attack:** Replaced tall sky-drop animation (`1.9m+`) with crisp grounded `0.24m` bounce in gameplay and instant `y = 0` grounding on Main Menu.
- **Fixed Optimal Move mismatch on Win screen:** Now displays exact blocker-clear par (`Math.max(1, optimalMoves - 1)`) so winning in 1 move shows `Your Moves: 1 / Optimal: 1`.
- **Fixed clipped filter tabs (`Special` / `Festival`):** Wrapped `.mode-tabs` cleanly so every tab renders fully on narrow mobile screens.
- **Fixed `#toast` overlapping `© Sushant Pandey` watermark:** Raised toast above the HUD watermark bar.
- **Fixed outdated Level 1 tip (`"yellow auto"` → `"blocking vehicle"`), compact single-line HUD meta pill, and colored delivery vans** so vans never look identical to white ambulances.

## [4.2.0] — 2026-12-26 *(PBR Realism, Real Play Billing 7.1.1 & Gameplay/UI Bug Fixes — Live OTA)*
### Added
- **Genuine Google Play Billing 7.1.1 (`playStore` flavor ONLY):** Real `FlavorBillingAdapter.java` with `queryProductDetailsAsync`, `launchBillingFlow`, `PENDING` / `USER_CANCELED` / `ITEM_ALREADY_OWNED`, `restorePurchases()`, and strict HTTPS server-side `purchaseToken` verification guard (`BILLING_VERIFY_URL`). `direct` flavor stays cleanly separated with zero Billing SDK.
- **PBR Environment Reflections (`PMREMGenerator`):** Procedural sky-horizon-sun reflection cubemap (`scene.environment`) makes car roofs, chrome grilles, alloy rims, and tinted windshields reflect real sky light.
- **Wet Asphalt Roughness Maps:** Glossy rain puddles on `rainy_city` and `coastal_night` roads + fog lamps & dual chrome exhaust tips on vehicles.
- **Restore Purchases button** in Coin Shop + live Play Store price display.
### Fixed
- Fixed `loadDailyLevel()` UTC-vs-local date mismatch (now uses `SaveManager.getTodayStr()`).
- Fixed `totalCarsCleared` stat missing when exiting via GREEN traffic signal toggle (`completeSignalExit()`).
- Fixed RED signal move-limit enforcement (now properly emits move count and fails when move limit hits while signal stays RED).
- Fixed Win screen star-timer overlap on rapid Replay/Next taps.
- Fixed vehicles floating if grabbed during drop-in bounce animation.
- Fixed GPU leak by disposing `roughnessMap` and `scene.environment` on environment switches.

## [4.1.0] — 2026-12-25 *(Ultra-Clear Vehicles, 3D Lock Badge & Proper Animations — Live OTA)*
### Added & Improved
- **Ultra-Clear Automotive Glass & Body Detailing:** Added sky-reflective glass glare bands, vertical B/C window pillars, dark front grilles, chrome emblem badges, and side rocker skirts across all cars, SUVs, vans, buses, trucks, police cruisers, fire engines, and ambulances.
- **Professional Floating 3D Padlock Badge:** Locked vehicles now display a hovering golden/red 3D padlock with an animated hazard ring on the asphalt, popping open with a golden spark + ring burst when unlocked!
- **Smooth Animations:** Staggered elastic board drop-in cascade, hero/emergency idle engine purr, pulsing golden hero floor halo, dynamic red brake-light flare on bump/stop, expanding golden honk soundwave ring, rotating spoke wheels, and smooth suspension pitch.

## [4.0.1] — 2026-12-25 *(OTA Hotfix — Live Release)*
### Fixed
- **CRITICAL OTA Fix:** `UpdateManager.java` was omitting `packageName` in the `update_available` JSON event passed to `js/updater.js`, causing **`Package identity mismatch.`** when players tapped **Download Update** inside the app. Added `out.put("packageName", m.getString("packageName"))` plus a permanent regression test in `tests/test_ota.js`.
- Updated `js/updater.js` fallback version string from `2.0.0` to `4.0.1`.

## [4.0.0] — 2026-12-25 *(Branch: `dev/v4.0` → `main`)*
### Added & Changed
- **8 Consolidated Game Modes** (down from 26): Classic Traffic Puzzle, Extreme Challenge, Time Attack, Indian City Traffic, Emergency Rescue, Monsoon Challenge, Night Drive, and Daily Brain Challenge.
- **100 Strictly Ascending, BFS-Verified Levels** fixing the v3.0 difficulty regression (now `3.1` avg Easy → `13.7` avg Extreme, zero duplicates).
- **Strict Sequential Progression** with anti-tamper save sanitizer, fair Undo limits (`Extreme`: 3, `Expert/Master`: 4, `Hard`: 5), Restart confirmation modal, and Optimal Move Delta badge.
- **Vehicle & Environment Realism**: rotating spoke wheels, chassis suspension pitch, headlight beam cones, dynamic weather (`fog`, `light_rain`, `heavy_rain`, `sunset`), `BHARAT FUEL` petrol pump, `BUS STOP` shelter, and road divider medians.
- **Audio Immersion**: vehicle-specific horns (`playHornFor`), synthesized rain ambience, engine slide, and brake SFX.
- **4 Quality Presets**: `Low`, `Medium` (auto-migrated from `balanced`), `High`, and `Ultra`.
- **Sandbox Payment Architecture**: 6 non-consumable products prepared cleanly with `direct` vs `playStore` channel separation (live billing disabled).
### Fixed
- Fixed crash bug in `scene3d.js` where removed `GRAPHICS_PRESETS.balanced` fallback could throw when `quality` was unset or `'balanced'`.
- Cleaned stale UI defaults in `index.html` (`0/90` → `0/300`, `0/10` → `0/14`, `v1.0.0`/`v2.0.0` → `v4.0.0`).

## [3.0.0] — 2026-12-25
- Added `direct` / `playStore` Gradle product flavors (isolated `REQUEST_INSTALL_PACKAGES`), hardened WebView CSP & path checks, crash-safe `SaveManager.java`, `touch-action` scroll fix, 18 Indian vehicles, 8 environments, Traffic Signals, Locked Vehicles, EN/HI i18n, Garage, Weekly Missions, and 100 levels.

## [2.0.0] — 2026-12-25 *(Live Production Release)*
### Added
- **+50 New Clean Levels (80 Total)** across 4 environments (`Indian City 1–25`, `Modern Metro 26–45`, `Highway NH-48 46–65`, `Marine Drive Night 66–80`), all BFS-verified with `<=11` vehicles per board to eliminate congestion.
- **20 New Playable Game Modes (22 Total)** with real live countdown timers, Undo/Hint lockouts, exact Par challenges, coin multipliers, and multi-level chained gauntlets.
- **Realistic Sculpted 3D Vehicles** using beveled `ExtrudeGeometry` profiles, tinted glass windows, alloy rims, chrome bumpers, LED lights, and Indian license plates.
- **HD PBR Textures**: 1024×1024 asphalt albedo + bump map, cobblestone plaza, streetlamps, starry moonlit Marine Drive Night theme, and Ultra HD (`2048px` shadows) preset.
- **Creator Watermark**: `Created by Sushant Pandey` on Splash, Main Menu, Gameplay, and About screens.
- **Hardened In-Game OTA Update System**: Native `UpdateManager.java` + `FileProvider` + `js/updater.js` + styled Update modal + manifest schema + GitHub Actions CI/CD workflows.

## [1.1.0] — 2026-12-25
- Ground-up vibrant royal-indigo & saffron-gold UI redesign with custom inline SVG icons.
- Sunlit 3D world upgrade, drifting clouds, contact shadows, Horn button, generous touch hitboxes, swipe-flick assist, and slide-range guide rail.
- Verified with 8 headless Chrome screenshots (zero runtime errors).

## [1.0.0] — 2026-12-25
- Initial release: 30 BFS-verified 3D puzzles, 7 vehicle types, 3 environments, 15 functional screens, atomic local save, audio engine, disabled monetization adapter, and signed APK/AAB.
