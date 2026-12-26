/* Bharat Traffic Escape - Reliable Local SaveManager with Backup & Corruption Recovery */
(function (root) {
  'use strict';

  var Config = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.GameConfig;

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function createDefaultSave() {
    return {
      schemaVersion: Config.SCHEMA_VERSION,
      updatedAt: Date.now(),
      unlockedLevel: 1,
      coins: 120,
      freeHints: 3,
      selectedSkin: 'saffron_classic',
      unlockedSkins: ['saffron_classic'],
      selectedHeroVehicle: 'sedan',
      ownedVehicles: ['hatch', 'sedan', 'suv', 'auto', 'bus', 'truck', 'ambulance'],
      completedLevels: {}, // Classic Escape ONLY: { "1": { stars: 3, bestMoves: 2, clears: 1 } }
      modeProgress: { // 100% isolated progress per side mode (zero cross-mode bleed!)
        extreme: { unlocked: 1, completed: {} },
        time_attack: { unlocked: 1, completed: {} },
        emergency: { unlocked: 1, completed: {} },
        monsoon_night: { unlocked: 1, completed: {} }
      },
      modesWon: {}, // { "extreme": 2, ... }
      localScores: [], // honest device-local leaderboard [{ label, score, date }]
      claimedWeekly: {}, // { "w_clear_5": true }
      claimedAchievements: {}, // { "first_escape": true }
      dailyReward: {
        lastClaimDate: '',
        streak: 0
      },
      dailySpinDate: '',
      xp: 0,
      rankLevel: 1,
      chestWins: 0,
      dailyChallenges: {}, // { "2026-12-25": { completed: true, moves: 9, stars: 3 } }
      settings: {
        musicEnabled: true,
        musicVolume: 0.45,
        sfxEnabled: true,
        sfxVolume: 0.85,
        hapticsEnabled: true,
        quality: 'medium',
        language: 'en',
        reduceMotion: false,
        batterySaver: false
      },
      stats: {
        totalMoves: 0,
        totalUndos: 0,
        totalHints: 0,
        totalRestarts: 0,
        totalCoinsEarned: 120,
        totalCarsCleared: 0,
        bestWinStreak: 0,
        currentWinStreak: 0
      },
      monetization: {
        adsRemoved: false
      },
      powerups: {
        crane: 2,
        freeze: 2,
        green: 2
      }
    };
  }

  function sanitizeSave(raw) {
    var def = createDefaultSave();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return def;

    var out = createDefaultSave();
    out.schemaVersion = Config.SCHEMA_VERSION;
    out.updatedAt = Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now();
    out.unlockedLevel = Math.max(1, Math.min(300, parseInt(raw.unlockedLevel, 10) || 1));
    out.coins = Math.max(0, Math.min(9999999, parseInt(raw.coins, 10) || 0));
    out.freeHints = Math.max(0, Math.min(999, Number.isFinite(raw.freeHints) ? parseInt(raw.freeHints, 10) : def.freeHints));

    // Validate skins
    var validSkinIds = Config.SKINS.map(function (s) { return s.id; });
    if (Array.isArray(raw.unlockedSkins)) {
      var uniq = new Set(['saffron_classic']);
      raw.unlockedSkins.forEach(function (id) {
        if (validSkinIds.indexOf(id) !== -1) uniq.add(id);
      });
      out.unlockedSkins = Array.from(uniq);
    }
    if (validSkinIds.indexOf(raw.selectedSkin) !== -1 && out.unlockedSkins.indexOf(raw.selectedSkin) !== -1) {
      out.selectedSkin = raw.selectedSkin;
    }

    // Validate completedLevels
    if (raw.completedLevels && typeof raw.completedLevels === 'object' && !Array.isArray(raw.completedLevels)) {
      Object.keys(raw.completedLevels).forEach(function (k) {
        var entry = raw.completedLevels[k];
        var id = parseInt(k, 10);
        if (id >= 1 && id <= 500 && entry && typeof entry === 'object') {
          out.completedLevels[String(id)] = {
            stars: Math.max(1, Math.min(3, parseInt(entry.stars, 10) || 1)),
            bestMoves: Math.max(1, parseInt(entry.bestMoves, 10) || 1),
            clears: Math.max(1, parseInt(entry.clears, 10) || 1)
          };
        }
      });
    }

    // STRICT SEQUENTIAL PROGRESSION (V4.0):
    // Walk 1..100 and stop at the FIRST level ID missing from completedLevels!
    // Prevents direct localStorage tampering from skipping locked levels.
    var strictUnlocked = 1;
    while (strictUnlocked < 150 && out.completedLevels[String(strictUnlocked)]) {
      strictUnlocked++;
    }
    out.unlockedLevel = strictUnlocked;

    // Validate completely isolated per-mode progress (strict sequential lock inside EACH mode!)
    var sideModes = ['extreme', 'time_attack', 'emergency', 'monsoon_night'];
    sideModes.forEach(function (mid) {
      var rawMp = raw.modeProgress && raw.modeProgress[mid];
      var cleanCompleted = {};
      if (rawMp && rawMp.completed && typeof rawMp.completed === 'object' && !Array.isArray(rawMp.completed)) {
        Object.keys(rawMp.completed).forEach(function (sk) {
          var e = rawMp.completed[sk];
          var sid = parseInt(sk, 10);
          if (sid >= 1 && sid <= 60 && e && typeof e === 'object') {
            cleanCompleted[String(sid)] = {
              stars: Math.max(1, Math.min(3, parseInt(e.stars, 10) || 1)),
              bestMoves: Math.max(1, parseInt(e.bestMoves, 10) || 1),
              bestTimeSec: Number.isFinite(e.bestTimeSec) ? Math.max(0, e.bestTimeSec) : 0,
              clears: Math.max(1, parseInt(e.clears, 10) || 1)
            };
          }
        });
      }
      var mUnl = 1;
      while (mUnl < 30 && cleanCompleted[String(mUnl)]) mUnl++;
      out.modeProgress[mid] = { unlocked: mUnl, completed: cleanCompleted };
    });

    // Backwards-compatible v3 migration for Garage vehicles, weekly missions & local scores
    if (Array.isArray(raw.ownedVehicles)) {
      var vSet = new Set(def.ownedVehicles);
      var validVIds = (Config.VEHICLE_CATALOG || []).map(function (v) { return v.id; });
      raw.ownedVehicles.forEach(function (id) { if (validVIds.indexOf(id) !== -1) vSet.add(id); });
      out.ownedVehicles = Array.from(vSet);
    }
    if (typeof raw.selectedHeroVehicle === 'string' && out.ownedVehicles.indexOf(raw.selectedHeroVehicle) !== -1) {
      out.selectedHeroVehicle = raw.selectedHeroVehicle;
    }
    if (Array.isArray(raw.localScores)) {
      out.localScores = raw.localScores.slice(0, 10).filter(function (s) {
        return s && typeof s.score === 'number' && Number.isFinite(s.score);
      });
    }
    if (raw.claimedWeekly && typeof raw.claimedWeekly === 'object' && !Array.isArray(raw.claimedWeekly)) {
      Object.keys(raw.claimedWeekly).forEach(function (k) {
        if (raw.claimedWeekly[k] === true) out.claimedWeekly[k] = true;
      });
    }

    if (raw.modesWon && typeof raw.modesWon === 'object' && !Array.isArray(raw.modesWon)) {
      Object.keys(raw.modesWon).forEach(function (k) {
        var cnt = parseInt(raw.modesWon[k], 10);
        if (cnt > 0) out.modesWon[k] = cnt;
      });
    }

    if (raw.claimedAchievements && typeof raw.claimedAchievements === 'object' && !Array.isArray(raw.claimedAchievements)) {
      Object.keys(raw.claimedAchievements).forEach(function (k) {
        if (raw.claimedAchievements[k] === true) out.claimedAchievements[k] = true;
      });
    }

    if (raw.dailyReward && typeof raw.dailyReward === 'object') {
      out.dailyReward.lastClaimDate = typeof raw.dailyReward.lastClaimDate === 'string' ? raw.dailyReward.lastClaimDate : '';
      out.dailyReward.streak = Math.max(0, Math.min(7, parseInt(raw.dailyReward.streak, 10) || 0));
    }
    if (typeof raw.dailySpinDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.dailySpinDate)) {
      out.dailySpinDate = raw.dailySpinDate;
    }
    out.xp = Math.max(0, Math.min(9999999, parseInt(raw.xp, 10) || 0));
    out.rankLevel = Math.max(1, Math.min(6, parseInt(raw.rankLevel, 10) || 1));
    out.chestWins = Math.max(0, Math.min(4, parseInt(raw.chestWins, 10) || 0));

    if (raw.dailyChallenges && typeof raw.dailyChallenges === 'object' && !Array.isArray(raw.dailyChallenges)) {
      Object.keys(raw.dailyChallenges).forEach(function (d) {
        var c = raw.dailyChallenges[d];
        if (/^\d{4}-\d{2}-\d{2}$/.test(d) && c && c.completed) {
          out.dailyChallenges[d] = {
            completed: true,
            moves: Math.max(1, parseInt(c.moves, 10) || 1),
            stars: Math.max(1, Math.min(3, parseInt(c.stars, 10) || 1))
          };
        }
      });
    }

    if (raw.settings && typeof raw.settings === 'object') {
      out.settings.musicEnabled = typeof raw.settings.musicEnabled === 'boolean' ? raw.settings.musicEnabled : def.settings.musicEnabled;
      out.settings.musicVolume = Math.max(0, Math.min(1, Number.isFinite(raw.settings.musicVolume) ? raw.settings.musicVolume : def.settings.musicVolume));
      out.settings.sfxEnabled = typeof raw.settings.sfxEnabled === 'boolean' ? raw.settings.sfxEnabled : def.settings.sfxEnabled;
      out.settings.sfxVolume = Math.max(0, Math.min(1, Number.isFinite(raw.settings.sfxVolume) ? raw.settings.sfxVolume : def.settings.sfxVolume));
      out.settings.hapticsEnabled = typeof raw.settings.hapticsEnabled === 'boolean' ? raw.settings.hapticsEnabled : def.settings.hapticsEnabled;
      var q = raw.settings.quality === 'balanced' ? 'medium' : raw.settings.quality;
      out.settings.quality = Config.GRAPHICS_PRESETS[q] ? q : 'medium';
      out.settings.language = (raw.settings.language === 'hi' || raw.settings.language === 'en') ? raw.settings.language : 'en';
      out.settings.reduceMotion = !!raw.settings.reduceMotion;
      out.settings.batterySaver = !!raw.settings.batterySaver;
    }

    if (raw.stats && typeof raw.stats === 'object') {
      Object.keys(out.stats).forEach(function (k) {
        var val = parseInt(raw.stats[k], 10);
        out.stats[k] = Number.isFinite(val) && val >= 0 ? val : def.stats[k];
      });
    }

    if (raw.monetization && typeof raw.monetization === 'object') {
      out.monetization.adsRemoved = !!raw.monetization.adsRemoved;
    }

    if (raw.powerups && typeof raw.powerups === 'object') {
      ['crane', 'freeze', 'green'].forEach(function (pk) {
        var pv = parseInt(raw.powerups[pk], 10);
        out.powerups[pk] = Number.isFinite(pv) ? Math.max(0, Math.min(99, pv)) : def.powerups[pk];
      });
    }

    return out;
  }

  var memoryFallback = {};

  function hasNativeBridge() {
    return typeof window !== 'undefined' && window.AndroidBridge &&
      typeof window.AndroidBridge.loadSave === 'function' &&
      typeof window.AndroidBridge.writeSave === 'function';
  }

  function readRawString(key) {
    try {
      if (key === Config.SAVE_KEY && hasNativeBridge()) {
        var nativeStr = window.AndroidBridge.loadSave();
        if (nativeStr && typeof nativeStr === 'string' && nativeStr.length > 0) return nativeStr;
      }
    } catch (e) { /* fall back */ }
    try {
      if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
    } catch (e) { /* ignore */ }
    return memoryFallback[key] || null;
  }

  function writeRawString(key, value) {
    var ok = false;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
        ok = true;
      } else {
        memoryFallback[key] = value;
        ok = true;
      }
    } catch (e) { /* ignore */ }
    if (key === Config.SAVE_KEY && hasNativeBridge()) {
      try {
        window.AndroidBridge.writeSave(value);
        ok = true;
      } catch (e) { /* ignore */ }
    }
    return ok;
  }

  var SaveManager = {
    data: createDefaultSave(),
    recoveredFromBackup: false,
    resetDueToCorruption: false,
    _lastGoodJson: '',

    createDefaultSave: createDefaultSave,
    sanitizeSave: sanitizeSave,
    getTodayStr: todayStr,

    load: function () {
      this.recoveredFromBackup = false;
      this.resetDueToCorruption = false;
      var raw = readRawString(Config.SAVE_KEY);
      if (raw) {
        try {
          var parsed = JSON.parse(raw);
          this.data = sanitizeSave(parsed);
          this._lastGoodJson = JSON.stringify(this.data);
          return this.data;
        } catch (e) {
          // Try backup
          var bak = readRawString(Config.SAVE_BACKUP_KEY);
          if (bak) {
            try {
              var bakParsed = JSON.parse(bak);
              this.data = sanitizeSave(bakParsed);
              this.recoveredFromBackup = true;
              this.save();
              return this.data;
            } catch (e2) { /* both corrupted */ }
          }
          this.resetDueToCorruption = true;
          this.data = createDefaultSave();
          this.save();
          return this.data;
        }
      }
      // Fresh install: check if backup exists anyway
      var bakOnly = readRawString(Config.SAVE_BACKUP_KEY);
      if (bakOnly) {
        try {
          this.data = sanitizeSave(JSON.parse(bakOnly));
          this.recoveredFromBackup = true;
          this.save();
          return this.data;
        } catch (e3) { /* ignore */ }
      }
      this.data = createDefaultSave();
      this.save();
      return this.data;
    },

    save: function () {
      this.data.updatedAt = Date.now();
      var json = JSON.stringify(this.data);
      if (this._lastGoodJson) {
        writeRawString(Config.SAVE_BACKUP_KEY, this._lastGoodJson);
      }
      var ok = writeRawString(Config.SAVE_KEY, json);
      if (ok) this._lastGoodJson = json;
      return ok;
    },

    resetAll: function () {
      this.data = createDefaultSave();
      this._lastGoodJson = '';
      var json = JSON.stringify(this.data);
      writeRawString(Config.SAVE_KEY, json);
      writeRawString(Config.SAVE_BACKUP_KEY, json);
      this._lastGoodJson = json;
      return this.data;
    },

    // Computed summary helpers
    getCompletedCount: function () {
      return Object.keys(this.data.completedLevels).length;
    },
    getTotalStars: function () {
      var sum = 0;
      var cl = this.data.completedLevels;
      Object.keys(cl).forEach(function (k) { sum += cl[k].stars || 0; });
      return sum;
    },
    getThreeStarCount: function () {
      var cnt = 0;
      var cl = this.data.completedLevels;
      Object.keys(cl).forEach(function (k) { if (cl[k].stars === 3) cnt++; });
      return cnt;
    },
    getDailyCompletedCount: function () {
      return Object.keys(this.data.dailyChallenges).length;
    },
    getModesWonCount: function () {
      return Object.keys(this.data.modesWon || {}).length;
    },
    // Test helper to reset memory store
    _resetMemoryStore: function () {
      memoryFallback = {};
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = SaveManager;
  else root.SaveManager = SaveManager;
})(typeof window !== 'undefined' ? window : globalThis);
