/* Bharat Traffic Escape v2.0 - Config, 20+ Game Modes, 4 HD Themes, Skins & Achievements */
(function (root) {
  'use strict';

  var GameConfig = {
    APP_NAME: 'Bharat Traffic Escape',
    APP_VERSION: '2.0.0',
    CREATOR_NAME: 'Sushant Pandey',
    WATERMARK_TEXT: 'Created by Sushant Pandey',
    PACKAGE_ID: 'com.bharattrafficescape.game',
    SAVE_KEY: 'bte_save_v1',
    SAVE_BACKUP_KEY: 'bte_save_v1_bak',
    SCHEMA_VERSION: 2,
    HINT_COST: 40,
    MAX_STARS_PER_LEVEL: 3,

    GRAPHICS_PRESETS: {
      low: { label: 'Low', dprCap: 1.0, shadows: false, shadowSize: 512, particles: 12, antialias: false },
      balanced: { label: 'HD', dprCap: 1.75, shadows: true, shadowSize: 1024, particles: 28, antialias: true },
      high: { label: 'Ultra HD', dprCap: 2.0, shadows: true, shadowSize: 2048, particles: 50, antialias: true }
    },

    ENVIRONMENTS: {
      indian_city: {
        id: 'indian_city',
        name: 'Indian City',
        subtitle: 'Levels 1–25',
        curbA: 0xf59e0b,
        curbB: 0xffffff,
        roadColor: 0x4b5563,
        sunPos: [12, 20, 14]
      },
      metro_city: {
        id: 'metro_city',
        name: 'Modern Metro',
        subtitle: 'Levels 26–45',
        curbA: 0x0ea5e9,
        curbB: 0xffffff,
        roadColor: 0x3f4a5a,
        sunPos: [-10, 22, 12]
      },
      highway: {
        id: 'highway',
        name: 'Highway NH-48',
        subtitle: 'Levels 46–65',
        curbA: 0xfacc15,
        curbB: 0x1f2937,
        roadColor: 0x464d56,
        sunPos: [16, 13, -10]
      },
      coastal_night: {
        id: 'coastal_night',
        name: 'Marine Drive Night',
        subtitle: 'Levels 66–80',
        curbA: 0x38bdf8,
        curbB: 0x1e1b4b,
        roadColor: 0x252e3f,
        sunPos: [-8, 18, 10]
      }
    },

    /* 22 Distinct Playable Game Modes (Classic + Daily + 20 New Modes!) */
    GAME_MODES: [
      { id: 'career', name: 'Classic Career', cat: 'Core', desc: 'Progress across all 80 verified levels', color: '#f97316', badge: '80 LVL', coinMult: 1.0, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, chain: 1, minLv: 1, maxLv: 80 },
      { id: 'daily', name: 'Daily Challenge', cat: 'Core', desc: 'Today\'s featured puzzle +150 bonus coins', color: '#0ea5e9', badge: 'DAILY', coinMult: 1.5, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, chain: 1, isDaily: true },
      { id: 'time_rush', name: 'Time Rush', cat: 'Timed', desc: 'Escape before 45 seconds run out!', color: '#ef4444', badge: '45 SEC', coinMult: 1.5, undo: true, hints: true, timeSec: 45, moveMode: 'normal', envOverride: null, chain: 1, minLv: 6, maxLv: 55 },
      { id: 'blitz_25', name: 'Blitz Sprint', cat: 'Timed', desc: 'Intense 25-second quick traffic escape', color: '#e11d48', badge: '25 SEC', coinMult: 1.8, undo: true, hints: true, timeSec: 25, moveMode: 'normal', envOverride: null, chain: 1, minLv: 4, maxLv: 30 },
      { id: 'turbo_60', name: 'Turbo Minute', cat: 'Timed', desc: 'Clear a highway jam in 60 seconds', color: '#f59e0b', badge: '60 SEC', coinMult: 1.6, undo: true, hints: true, timeSec: 60, moveMode: 'normal', envOverride: 'highway', chain: 1, minLv: 46, maxLv: 65 },
      { id: 'speedrun_3', name: 'Speedrun 3-Pack', cat: 'Timed', desc: 'Solve 3 puzzles back-to-back in 120s', color: '#dc2626', badge: '3× RUSH', coinMult: 2.2, undo: true, hints: true, timeSec: 120, moveMode: 'normal', envOverride: null, chain: 3, minLv: 5, maxLv: 35 },
      { id: 'par_perfect', name: 'Par Perfect', cat: 'Skill', desc: 'Win strictly in optimal moves — zero waste!', color: '#8b5cf6', badge: 'EXACT', coinMult: 2.0, undo: true, hints: true, timeSec: 0, moveMode: 'exact', envOverride: null, chain: 1, minLv: 1, maxLv: 50 },
      { id: 'hardcore_plus1', name: 'Precision +1', cat: 'Skill', desc: 'Move limit is strictly optimal + 1', color: '#7c3aed', badge: 'OPT+1', coinMult: 1.7, undo: true, hints: true, timeSec: 0, moveMode: 'plus1', envOverride: null, chain: 1, minLv: 5, maxLv: 60 },
      { id: 'no_undo', name: 'No Undo', cat: 'Skill', desc: 'Undo locked! Think before every slide', color: '#be123c', badge: 'NO UNDO', coinMult: 1.8, undo: false, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, chain: 1, minLv: 6, maxLv: 60 },
      { id: 'no_hints', name: 'Pure Brain', cat: 'Skill', desc: 'Hints disabled — earn +80% coins', color: '#4f46e5', badge: 'NO HINT', coinMult: 1.8, undo: true, hints: false, timeSec: 0, moveMode: 'normal', envOverride: null, chain: 1, minLv: 8, maxLv: 75 },
      { id: 'ironman', name: 'Ironman Strict', cat: 'Skill', desc: 'No Undo, No Hints, tight moves (2.5×)', color: '#1e293b', badge: '2.5×', coinMult: 2.5, undo: false, hints: false, timeSec: 0, moveMode: 'plus2', envOverride: null, chain: 1, minLv: 10, maxLv: 65 },
      { id: 'zen_relax', name: 'Zen Relax', cat: 'Relax', desc: 'Unlimited moves, zero timer, calm vibe', color: '#10b981', badge: 'CHILL', coinMult: 0.8, undo: true, hints: true, timeSec: 0, moveMode: 'unlimited', envOverride: null, chain: 1, minLv: 1, maxLv: 80 },
      { id: 'double_coins', name: 'Double Coins', cat: 'Relax', desc: 'Earn 2× coins on every cleared jam!', color: '#eab308', badge: '2× ₹', coinMult: 2.0, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, chain: 1, minLv: 10, maxLv: 60 },
      { id: 'practice_easy', name: 'Easy Warmup', cat: 'Relax', desc: 'Quick, low-traffic confidence boosters', color: '#14b8a6', badge: 'WARMUP', coinMult: 0.9, undo: true, hints: true, timeSec: 0, moveMode: 'unlimited', envOverride: 'indian_city', chain: 1, minLv: 1, maxLv: 15 },
      { id: 'city_tour', name: 'Indian City Tour', cat: 'World', desc: 'Colorful bazaars, autos & chai lanes', color: '#f97316', badge: 'CITY', coinMult: 1.1, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'indian_city', chain: 1, minLv: 1, maxLv: 25 },
      { id: 'metro_express', name: 'Metro Express', cat: 'World', desc: 'Elevated viaducts & glossy blue towers', color: '#0284c7', badge: 'METRO', coinMult: 1.2, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'metro_city', chain: 1, minLv: 26, maxLv: 45 },
      { id: 'highway_convoy', name: 'Highway Convoy', cat: 'World', desc: 'Golden sunset NH-48 expressway jams', color: '#d97706', badge: 'NH-48', coinMult: 1.3, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'highway', chain: 1, minLv: 46, maxLv: 65 },
      { id: 'marine_night', name: 'Marine Drive Night', cat: 'World', desc: 'Glowing coastal neon boulevard puzzles', color: '#1d4ed8', badge: 'NIGHT', coinMult: 1.5, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'coastal_night', chain: 1, minLv: 66, maxLv: 80 },
      { id: 'midnight_remix', name: 'Midnight Remix', cat: 'World', desc: 'Classic puzzles transformed into night!', color: '#312e81', badge: 'REMIX', coinMult: 1.4, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'coastal_night', chain: 1, minLv: 1, maxLv: 45 },
      { id: 'combo_5', name: 'Combo 5 Streak', cat: 'Gauntlet', desc: 'Clear 5 consecutive levels in one run', color: '#059669', badge: '5× RUN', coinMult: 2.0, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: null, chain: 5, minLv: 1, maxLv: 40 },
      { id: 'heavy_ops', name: 'Heavy Traffic Ops', cat: 'Gauntlet', desc: '3 tough Highway & Night truck puzzles', color: '#b45309', badge: 'TRUCKS', coinMult: 1.9, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'highway', chain: 3, minLv: 50, maxLv: 80 },
      { id: 'boss_gauntlet', name: 'Boss Gauntlet', cat: 'Gauntlet', desc: 'The final 5 Master puzzles (76–80)!', color: '#991b1b', badge: 'BOSS', coinMult: 3.0, undo: true, hints: true, timeSec: 0, moveMode: 'normal', envOverride: 'coastal_night', chain: 5, fixedList: [76, 77, 78, 79, 80] }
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
      { id: 'bharat_champion', title: 'Bharat Legend', desc: 'Complete all 80 levels', goal: 80, metric: 'completedCount', reward: 800 },
      { id: 'star_collector_25', title: 'Rising Star', desc: 'Earn 25 total stars', goal: 25, metric: 'totalStars', reward: 140 },
      { id: 'star_collector_100', title: 'Golden Navigator', desc: 'Earn 100 total stars', goal: 100, metric: 'totalStars', reward: 350 },
      { id: 'star_collector_200', title: 'Grand Master', desc: 'Earn 200 total stars', goal: 200, metric: 'totalStars', reward: 600 },
      { id: 'perfect_10', title: 'Sharp Solver', desc: 'Get 3 stars on 10 levels', goal: 10, metric: 'threeStarCount', reward: 200 },
      { id: 'daily_warrior', title: 'Daily Commuter', desc: 'Complete a Daily Challenge', goal: 1, metric: 'dailyCompleted', reward: 150 },
      { id: 'mode_explorer', title: 'Mode Explorer', desc: 'Win 5 different game modes', goal: 5, metric: 'modesWonCount', reward: 250 },
      { id: 'skin_style', title: 'Showroom Shine', desc: 'Unlock any new vehicle skin', goal: 2, metric: 'unlockedSkinsCount', reward: 120 },
      { id: 'clean_mover', title: 'Smooth Operator', desc: 'Make 250 valid vehicle slides', goal: 250, metric: 'totalMoves', reward: 200 },
      { id: 'collector_rich', title: 'Coin Tycoon', desc: 'Earn 2000 lifetime coins', goal: 2000, metric: 'totalCoinsEarned', reward: 300 }
    ],

    SHOP_PACKS: [
      { id: 'coins_small', title: 'Starter Coin Pouch', amount: 500, priceLabel: '₹49 (Planned)', type: 'iap', desc: 'Requires Google Play Billing setup before activation.' },
      { id: 'coins_medium', title: 'Highway Treasure', amount: 1500, priceLabel: '₹129 (Planned)', type: 'iap', desc: 'Requires Google Play Billing setup before activation.' },
      { id: 'remove_ads', title: 'Ad-Free Pass', amount: 0, priceLabel: '₹199 (Planned)', type: 'iap', desc: 'Prepared for future AdMob integration. Currently 100% ad-free.' }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = GameConfig;
  else root.GameConfig = GameConfig;
})(typeof window !== 'undefined' ? window : globalThis);
