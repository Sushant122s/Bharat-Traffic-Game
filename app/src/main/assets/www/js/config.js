/* Bharat Traffic Escape - Core Configuration & Content Catalog */
(function (root) {
  'use strict';

  var GameConfig = {
    APP_NAME: 'Bharat Traffic Escape',
    APP_VERSION: '1.0.0',
    PACKAGE_ID: 'com.bharattrafficescape.game',
    SAVE_KEY: 'bte_save_v1',
    SAVE_BACKUP_KEY: 'bte_save_v1_bak',
    SCHEMA_VERSION: 1,
    HINT_COST: 40,
    SKIP_COST: 0, // disabled for honest progression
    MAX_STARS_PER_LEVEL: 3,

    GRAPHICS_PRESETS: {
      low: { label: 'Low', dprCap: 1.0, shadows: false, particles: 10, antialias: false },
      balanced: { label: 'Balanced', dprCap: 1.5, shadows: true, particles: 24, antialias: true },
      high: { label: 'High', dprCap: 2.0, shadows: true, particles: 44, antialias: true }
    },

    ENVIRONMENTS: {
      indian_city: {
        id: 'indian_city',
        name: 'Indian City',
        subtitle: 'Levels 1–10',
        skyTop: 0x5da9e9,
        skyBottom: 0xffe0b2,
        fogColor: 0xfde2c4,
        groundColor: 0xc9b392,
        roadColor: 0x3b4048,
        curbA: 0xf59e0b,
        curbB: 0x1e293b,
        ambientColor: 0xfff5e6,
        ambientIntensity: 0.72,
        sunColor: 0xfff0cc,
        sunIntensity: 1.15,
        sunPos: [10, 16, 11],
        buildingPalette: [0xe07a5f, 0xf2cc8f, 0xf4a261, 0xe9c46a, 0xd4a373, 0x81b29a]
      },
      metro_city: {
        id: 'metro_city',
        name: 'Modern Metro',
        subtitle: 'Levels 11–20',
        skyTop: 0x3b82f6,
        skyBottom: 0xdbeafe,
        fogColor: 0xc7dcf5,
        groundColor: 0x94a3b8,
        roadColor: 0x2d3540,
        curbA: 0x38bdf8,
        curbB: 0xf8fafc,
        ambientColor: 0xeaf4ff,
        ambientIntensity: 0.76,
        sunColor: 0xffffff,
        sunIntensity: 1.12,
        sunPos: [-9, 17, 10],
        buildingPalette: [0x334155, 0x475569, 0x0284c7, 0x0ea5e9, 0x64748b, 0x1e293b]
      },
      highway: {
        id: 'highway',
        name: 'Highway Traffic',
        subtitle: 'Levels 21–30',
        skyTop: 0x312e81,
        skyBottom: 0xfb923c,
        fogColor: 0xf6b27e,
        groundColor: 0xb09f7e,
        roadColor: 0x333840,
        curbA: 0xfacc15,
        curbB: 0x18181b,
        ambientColor: 0xffd7b5,
        ambientIntensity: 0.65,
        sunColor: 0xffb36b,
        sunIntensity: 1.25,
        sunPos: [14, 10, -8],
        buildingPalette: [0x78716c, 0x57534e, 0xb45309, 0x9a3412, 0x44403c, 0x0f766e]
      }
    },

    SKINS: [
      { id: 'saffron_classic', name: 'Saffron Flyer', body: '#f97316', accent: '#ffffff', trim: '#16a34a', price: 0, desc: 'Signature Indian tricolor racing stripe' },
      { id: 'royal_indigo', name: 'Royal Indigo', body: '#3730a3', accent: '#fbbf24', trim: '#e0e7ff', price: 250, desc: 'Deep royal blue with gold detailing' },
      { id: 'emerald_express', name: 'Emerald Express', body: '#059669', accent: '#fef08a', trim: '#064e3b', price: 400, desc: 'Crisp highway green finish' },
      { id: 'jaipur_rose', name: 'Jaipur Rose', body: '#e11d48', accent: '#fde68a', trim: '#fff1f2', price: 550, desc: 'Pink City festive gloss coat' },
      { id: 'mumbai_gold', name: 'Mumbai Gold', body: '#d97706', accent: '#111827', trim: '#fef3c7', price: 800, desc: 'Bold metallic amber-gold edition' },
      { id: 'stealth_onyx', name: 'Deccan Onyx', body: '#1e293b', accent: '#38bdf8', trim: '#f97316', price: 1100, desc: 'Matte midnight chassis with neon trim' }
    ],

    DAILY_REWARDS: [
      { day: 1, coins: 60, label: 'Day 1' },
      { day: 2, coins: 80, label: 'Day 2' },
      { day: 3, coins: 110, label: 'Day 3' },
      { day: 4, coins: 140, label: 'Day 4' },
      { day: 5, coins: 180, label: 'Day 5' },
      { day: 6, coins: 220, label: 'Day 6' },
      { day: 7, coins: 350, label: 'Day 7', bonus: true }
    ],

    ACHIEVEMENTS: [
      { id: 'first_escape', title: 'First Escape', desc: 'Complete Level 1', goal: 1, metric: 'completedCount', reward: 50, icon: '🚦' },
      { id: 'city_driver', title: 'City Driver', desc: 'Complete 5 levels', goal: 5, metric: 'completedCount', reward: 100, icon: '🛺' },
      { id: 'metro_master', title: 'Metro Master', desc: 'Complete 15 levels', goal: 15, metric: 'completedCount', reward: 220, icon: '🏙️' },
      { id: 'bharat_champion', title: 'Bharat Champion', desc: 'Complete all 30 levels', goal: 30, metric: 'completedCount', reward: 500, icon: '🏆' },
      { id: 'star_collector_10', title: 'Rising Star', desc: 'Earn 15 total stars', goal: 15, metric: 'totalStars', reward: 120, icon: '⭐' },
      { id: 'star_collector_50', title: 'Golden Navigator', desc: 'Earn 50 total stars', goal: 50, metric: 'totalStars', reward: 300, icon: '🌟' },
      { id: 'perfect_3', title: 'Sharp Solver', desc: 'Get 3 stars on 5 levels', goal: 5, metric: 'threeStarCount', reward: 150, icon: '🎯' },
      { id: 'daily_warrior', title: 'Daily Commuter', desc: 'Complete a Daily Challenge', goal: 1, metric: 'dailyCompleted', reward: 120, icon: '📅' },
      { id: 'skin_style', title: 'Showroom Shine', desc: 'Unlock any new vehicle skin', goal: 2, metric: 'unlockedSkinsCount', reward: 100, icon: '✨' },
      { id: 'clean_mover', title: 'Smooth Operator', desc: 'Make 100 valid vehicle slides', goal: 100, metric: 'totalMoves', reward: 150, icon: '🛣️' }
    ],

    SHOP_PACKS: [
      { id: 'coins_small', title: 'Starter Coin Pouch', amount: 500, priceLabel: '₹49 (Planned)', type: 'iap', desc: 'Requires Google Play Billing setup before activation.' },
      { id: 'coins_medium', title: 'Highway Treasure', amount: 1500, priceLabel: '₹129 (Planned)', type: 'iap', desc: 'Requires Google Play Billing setup before activation.' },
      { id: 'remove_ads', title: 'Ad-Free Pass', amount: 0, priceLabel: '₹199 (Planned)', type: 'iap', desc: 'Prepared for future AdMob integration. Game is currently 100% ad-free.' }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = GameConfig;
  else root.GameConfig = GameConfig;
})(typeof window !== 'undefined' ? window : globalThis);
