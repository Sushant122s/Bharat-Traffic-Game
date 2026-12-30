/* Bharat Traffic Escape v5.2.0 - Config, 18 Indian Vehicles, 8 Environments, 5 Fully Isolated Modes */
(function (root) {
  'use strict';

  var GameConfig = {
    APP_NAME: 'Bharat Traffic Escape',
    APP_VERSION: '5.7.1',
    CREATOR_NAME: 'Sushant Pandey',
    WATERMARK_TEXT: 'Created by Sushant Pandey',
    PACKAGE_ID: 'com.bharattrafficescape.game',
    SAVE_KEY: 'bte_save_v1',
    SAVE_BACKUP_KEY: 'bte_save_v1_bak',
    SCHEMA_VERSION: 4,
    HINT_COST: 40,
    MAX_STARS_PER_LEVEL: 3,
    PLAY_STORE_URL: 'https://play.google.com/store/apps/details?id=com.bharattrafficescape.game',

    GRAPHICS_PRESETS: {
      low: { label: 'Low', dprCap: 1.0, shadows: false, shadowSize: 512, particles: 10, antialias: false, rainCount: 45, headlights: false, targetFps: 30 },
      medium: { label: 'Medium', dprCap: 1.35, shadows: true, shadowSize: 1024, particles: 26, antialias: true, rainCount: 110, headlights: true, targetFps: 60 },
      high: { label: 'High', dprCap: 1.75, shadows: true, shadowSize: 1536, particles: 44, antialias: true, rainCount: 190, headlights: true, targetFps: 60 },
      ultra: { label: 'Ultra', dprCap: 2.0, shadows: true, shadowSize: 2048, particles: 64, antialias: true, rainCount: 280, headlights: true, targetFps: 60 }
    },

    /* 8 Distinct Indian Environments (+ metro_city alias mapped cleanly to modern metro look) */
    ENVIRONMENTS: {
      indian_city: { id: 'indian_city', name: 'Modern Indian City', subtitle: 'Urban Traffic', curbA: 0xf59e0b, curbB: 0xffffff, roadColor: 0x4b5563, sunPos: [12, 20, 14] },
      metro_city: { id: 'metro_city', name: 'Modern Metro', subtitle: 'Bonus Alias', curbA: 0x0ea5e9, curbB: 0xffffff, roadColor: 0x3f4a5a, sunPos: [-10, 22, 12] },
      mumbai_city: { id: 'mumbai_city', name: 'Mumbai Inspired', subtitle: 'Coastal Metro', curbA: 0xfacc15, curbB: 0x1e293b, roadColor: 0x3f4754, sunPos: [14, 18, 12] },
      delhi_city: { id: 'delhi_city', name: 'Delhi Inspired', subtitle: 'Capital Avenues', curbA: 0x16a34a, curbB: 0xffffff, roadColor: 0x424a58, sunPos: [-12, 22, 14] },
      highway: { id: 'highway', name: 'Indian Highway', subtitle: 'Golden Sunset', curbA: 0xfacc15, curbB: 0x1f2937, roadColor: 0x464d56, sunPos: [16, 13, -10] },
      indian_village: { id: 'indian_village', name: 'Indian Village', subtitle: 'Rural Roads', curbA: 0xb45309, curbB: 0xfef3c7, roadColor: 0x7a6c58, sunPos: [12, 18, 12] },
      rainy_city: { id: 'rainy_city', name: 'Rainy City', subtitle: 'Monsoon Storms', curbA: 0x38bdf8, curbB: 0x334155, roadColor: 0x2f3a4a, sunPos: [-6, 19, 10] },
      coastal_night: { id: 'coastal_night', name: 'Night City', subtitle: 'Skyline Glow', curbA: 0x38bdf8, curbB: 0x1e1b4b, roadColor: 0x252e3f, sunPos: [-8, 18, 10] },
      festival_city: { id: 'festival_city', name: 'Festival City', subtitle: 'Festive Lights', curbA: 0xf97316, curbB: 0xfde047, roadColor: 0x3f3c4e, sunPos: [14, 14, -8] }
    },

    /* 18 Recognizable Original Indian Vehicle Categories (Garage Collection) */
    VEHICLE_CATALOG: [
      { id: 'hatch', name: 'Compact Hatchback', cat: 'Cars', len: 2, color: '#2563eb', price: 0, desc: 'Nimble city hatchback inspired by everyday Indian commuters' },
      { id: 'sedan', name: 'Indian Sedan', cat: 'Cars', len: 2, color: '#0d9488', price: 0, desc: 'Balanced 3-box highway and city sedan' },
      { id: 'suv', name: 'Indian SUV', cat: 'Cars', len: 2, color: '#15803d', price: 0, desc: 'Rugged utility SUV with roof rack and rear spare' },
      { id: 'premium_suv', name: 'Premium SUV', cat: 'Cars', len: 2, color: '#1e293b', price: 350, desc: 'Executive SUV with panoramic roof & LED lightbar' },
      { id: 'ev_car', name: 'Electric Car (EV)', cat: 'Cars', len: 2, color: '#06b6d4', price: 450, desc: 'Green-plate aero electric car with teal trim' },
      { id: 'auto', name: 'Auto-Rickshaw', cat: 'Rickshaw', len: 2, color: '#facc15', price: 0, desc: 'Iconic yellow-green 3-wheeler city classic' },
      { id: 'e_rickshaw', name: 'Electric Rickshaw', cat: 'Rickshaw', len: 2, color: '#0284c7', price: 250, desc: 'Clean blue-white open-canopy city Toto' },
      { id: 'bus', name: 'City Bus', cat: 'Heavy', len: 3, color: '#dc2626', price: 0, desc: 'High-capacity Indian metro transit bus' },
      { id: 'school_bus', name: 'School Bus', cat: 'Heavy', len: 3, color: '#facc15', price: 300, desc: 'Bright yellow safety-striped school bus' },
      { id: 'van', name: 'Delivery Van', cat: 'Commercial', len: 2, color: '#f97316', price: 220, desc: 'High-roof urban parcel delivery van' },
      { id: 'truck', name: 'Cargo Truck', cat: 'Heavy', len: 3, color: '#c2410c', price: 0, desc: 'Decorated Indian highway truck with arched tarp' },
      { id: 'mini_truck', name: 'Mini Truck', cat: 'Commercial', len: 2, color: '#eab308', price: 240, desc: 'Compact flatbed city goods carrier' },
      { id: 'tractor', name: 'Rural Tractor', cat: 'Rural', len: 2, color: '#16a34a', price: 380, desc: 'Oversized rear-wheel village farm tractor' },
      { id: 'ambulance', name: 'Ambulance', cat: 'Emergency', len: 2, color: '#f8fafc', price: 0, desc: 'Emergency medical van with flashing lightbar' },
      { id: 'police', name: 'Police SUV', cat: 'Emergency', len: 2, color: '#1d4ed8', price: 420, desc: 'Traffic enforcement cruiser with roof beacon' },
      { id: 'fire_engine', name: 'Fire Engine', cat: 'Emergency', len: 3, color: '#dc2626', price: 500, desc: 'Rescue fire tender with extended ladder' },
      { id: 'bike', name: 'Motorcycle', cat: '2-Wheeler', len: 2, color: '#e11d48', price: 200, desc: 'Agile Indian street commuter motorcycle' },
      { id: 'scooter', name: 'Scooter', cat: '2-Wheeler', len: 2, color: '#38bdf8', price: 180, desc: 'Step-through urban scooter for tight lanes' }
    ],

    /* EXACTLY 5 Completely Independent Modes (v5.2.0 — Zero Shared Progression!) */
    GAME_MODES: [
      { id: 'classic', name: 'Classic Escape', cat: 'Core', desc: '150 strictly ascending puzzles (L1 → L150) • Independent Campaign', color: '#f97316', badge: '150 STAGES', stageCount: 150, coinMult: 1.0, undo: true, undoLimit: 0, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, strictProgression: true },
      { id: 'extreme', name: 'Extreme Jam', cat: 'Challenge', desc: '30 standalone Master/Extreme stages • Tight moves & max 2 Undos', color: '#991b1b', badge: '30 STAGES', stageCount: 30, coinMult: 3.0, undo: true, undoLimit: 2, hints: true, timeSec: 0, moveMode: 'plus1', envOverride: null, strictProgression: true },
      { id: 'time_attack', name: 'Time Attack', cat: 'Timed', desc: '30 standalone speed stages • Beat the clock & save best times', color: '#ef4444', badge: '30 STAGES', stageCount: 30, coinMult: 2.0, undo: true, undoLimit: 4, hints: true, timeSec: 45, moveMode: 'normal', envOverride: null, strictProgression: true },
      { id: 'emergency', name: 'Emergency Rescue', cat: 'Special', desc: '30 standalone Ambulance/Police/Fire missions + live signals', color: '#e11d48', badge: '30 STAGES', stageCount: 30, coinMult: 2.2, undo: true, undoLimit: 4, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, strictProgression: true },
      { id: 'monsoon_night', name: 'Monsoon & Night', cat: 'Weather', desc: '30 standalone Live Rain & glowing Night skyline challenges', color: '#0284c7', badge: '30 STAGES', stageCount: 30, coinMult: 2.0, undo: true, undoLimit: 4, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, strictProgression: true }
    ],

    WEEKLY_MISSIONS: [
      { id: 'w_clear_5', title: 'Weekly Road Warrior', desc: 'Clear 5 levels this week', metric: 'completedCount', goal: 5, reward: 220 },
      { id: 'w_moves_40', title: 'Traffic Controller', desc: 'Make 40 valid vehicle slides', metric: 'totalMoves', goal: 40, reward: 160 },
      { id: 'w_stars_10', title: 'Star Chaser', desc: 'Earn 10 total stars', metric: 'totalStars', goal: 10, reward: 200 },
      { id: 'w_modes_2', title: 'Mode Hopper', desc: 'Win 2 different game modes', metric: 'modesWonCount', goal: 2, reward: 240 }
    ],

    SKINS: [
      { id: 'saffron_classic', name: 'Saffron Flyer', body: '#f97316', accent: '#ffffff', trim: '#16a34a', price: 0, desc: 'Signature Indian tricolor racing stripe' },
      { id: 'royal_indigo', name: 'Royal Indigo', body: '#3730a3', accent: '#fbbf24', trim: '#e0e7ff', price: 250, desc: 'Deep royal blue with gold detailing' },
      { id: 'emerald_express', name: 'Emerald Express', body: '#059669', accent: '#fef08a', trim: '#064e3b', price: 400, desc: 'Crisp highway green finish' },
      { id: 'jaipur_rose', name: 'Jaipur Rose', body: '#e11d48', accent: '#fde68a', trim: '#fff1f2', price: 550, desc: 'Pink City festive gloss coat' },
      { id: 'mumbai_gold', name: 'Mumbai Gold', body: '#d97706', accent: '#111827', trim: '#fef3c7', price: 800, desc: 'Bold metallic amber-gold edition' },
      { id: 'stealth_onyx', name: 'Deccan Onyx', body: '#1e293b', accent: '#38bdf8', trim: '#f97316', price: 1100, desc: 'Matte midnight chassis with neon trim' },
      { id: 'pearl_white', name: 'Taj Pearl', body: '#f8fafc', accent: '#f97316', trim: '#0ea5e9', price: 1400, desc: 'Glossy pearl marble GT finish' },
      { id: 'goa_cyan', name: 'Goa Aqua GT', body: '#06b6d4', accent: '#facc15', trim: '#0f172a', price: 1750, desc: 'Vibrant coastal cyan cruiser' }
    ],

    DAILY_REWARDS: [
      { day: 1, coins: 60, label: 'Day 1' },
      { day: 2, coins: 90, label: 'Day 2' },
      { day: 3, coins: 120, label: 'Day 3' },
      { day: 4, coins: 160, label: 'Day 4' },
      { day: 5, coins: 200, label: 'Day 5' },
      { day: 6, coins: 260, label: 'Day 6' },
      { day: 7, coins: 400, label: 'Day 7', bonus: true }
    ],

    ACHIEVEMENTS: [
      { id: 'first_escape', title: 'First Escape', desc: 'Complete Level 1', goal: 1, metric: 'completedCount', reward: 60 },
      { id: 'city_driver', title: 'City Driver', desc: 'Complete 10 levels', goal: 10, metric: 'completedCount', reward: 120 },
      { id: 'metro_master', title: 'Metro Master', desc: 'Complete 25 levels', goal: 25, metric: 'completedCount', reward: 220 },
      { id: 'highway_hero', title: 'Highway Hero', desc: 'Complete 50 levels', goal: 50, metric: 'completedCount', reward: 400 },
      { id: 'bharat_champion', title: 'Bharat Legend', desc: 'Complete all 150 Classic levels', goal: 150, metric: 'completedCount', reward: 1000 },
      { id: 'star_collector_25', title: 'Rising Star', desc: 'Earn 25 total stars', goal: 25, metric: 'totalStars', reward: 140 },
      { id: 'star_collector_100', title: 'Golden Navigator', desc: 'Earn 100 total stars', goal: 100, metric: 'totalStars', reward: 350 },
      { id: 'star_collector_250', title: 'Grand Master', desc: 'Earn 250 total stars', goal: 250, metric: 'totalStars', reward: 750 },
      { id: 'perfect_10', title: 'Sharp Solver', desc: 'Get 3 stars on 10 levels', goal: 10, metric: 'threeStarCount', reward: 200 },
      { id: 'daily_warrior', title: 'Daily Commuter', desc: 'Complete a Daily Challenge', goal: 1, metric: 'dailyCompleted', reward: 150 },
      { id: 'mode_explorer', title: 'Mode Explorer', desc: 'Win 5 different game modes', goal: 5, metric: 'modesWonCount', reward: 250 },
      { id: 'skin_style', title: 'Showroom Shine', desc: 'Unlock any new vehicle skin', goal: 2, metric: 'unlockedSkinsCount', reward: 120 },
      { id: 'clean_mover', title: 'Smooth Operator', desc: 'Make 250 valid vehicle slides', goal: 250, metric: 'totalMoves', reward: 200 },
      { id: 'collector_rich', title: 'Coin Tycoon', desc: 'Earn 2000 lifetime coins', goal: 2000, metric: 'totalCoinsEarned', reward: 300 }
    ],

    SPIN_PRIZES: [
      { id: 'c50', label: '+50 ₹', color: '#1e3a5f', kind: 'coins', amount: 50 },
      { id: 'crane', label: 'Crane', color: '#9a4a12', kind: 'powerup', pu: 'crane', amount: 1 },
      { id: 'c120', label: '+120 ₹', color: '#0f5c47', kind: 'coins', amount: 120 },
      { id: 'freeze', label: 'Freeze', color: '#155068', kind: 'powerup', pu: 'freeze', amount: 1 },
      { id: 'c200', label: '+200 ₹', color: '#3b2d6b', kind: 'coins', amount: 200 },
      { id: 'green', label: 'Green', color: '#145a3a', kind: 'powerup', pu: 'green', amount: 1 },
      { id: 'c80', label: '+80 ₹', color: '#7c5310', kind: 'coins', amount: 80 },
      { id: 'jackpot', label: '500 ₹ ★', color: '#8c2238', kind: 'coins', amount: 500 }
    ],

    PLAYER_RANKS: [
      { level: 1, title: 'Street Rookie', minXp: 0, bonus: 0 },
      { level: 2, title: 'Auto Ustad', minXp: 150, bonus: 150 },
      { level: 3, title: 'Signal Inspector', minXp: 400, bonus: 220 },
      { level: 4, title: 'Flyover Boss', minXp: 800, bonus: 300 },
      { level: 5, title: 'Traffic King', minXp: 1400, bonus: 420 },
      { level: 6, title: 'Bharat Legend', minXp: 2400, bonus: 600 }
    ],

    POWERUPS: [
      { id: 'crane', name: 'Crane Lift', price: 120, startQty: 2, desc: 'Lift 1 blocking vehicle clear off the road for this stage!' },
      { id: 'freeze', name: 'Time Freeze', price: 80, startQty: 2, desc: 'Freeze the Time Attack countdown clock for 10 seconds!' },
      { id: 'green', name: 'Free Green', price: 60, startQty: 2, desc: 'Switch any RED signal straight to GREEN and open a closed Phatak if present!' }
    ],

    SHOP_PACKS: [
      { id: 'premium_upgrade', title: 'Premium Upgrade', amount: 0, priceLabel: 'Sandbox', type: 'iap', desc: 'Ad-free upgrade + bonus garage liveries. Billing setup pending.' },
      { id: 'remove_ads', title: 'Remove Ads', amount: 0, priceLabel: 'Sandbox', type: 'iap', desc: 'Game is currently 100% ad-free.' },
      { id: 'vehicle_pack', title: 'Premium Vehicle Pack', amount: 0, priceLabel: 'Sandbox', type: 'iap', desc: 'Cosmetic fleet bundle (zero pay-to-win). Play Console setup pending.' },
      { id: 'skin_pack', title: 'Royal Skin Pack', amount: 0, priceLabel: 'Sandbox', type: 'iap', desc: 'All 8 tricolor & coastal paint liveries. Play Console setup pending.' },
      { id: 'extra_levels', title: 'Festival & Highway Pack', amount: 0, priceLabel: 'Sandbox', type: 'iap', desc: 'Future curated expansion puzzles. Play Console setup pending.' },
      { id: 'supporter_edition', title: 'Supporter Edition', amount: 0, priceLabel: 'Sandbox', type: 'iap', desc: 'Support creator Sushant Pandey — cosmetic badge only.' }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = GameConfig;
  else root.GameConfig = GameConfig;
})(typeof window !== 'undefined' ? window : globalThis);
