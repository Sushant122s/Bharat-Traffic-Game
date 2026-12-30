/* Bharat Traffic Escape v4.0 - GameManager (8 Core Modes, Strict Progression, Fair Undo Limits) */
(function (root) {
  'use strict';

  var Solver = (typeof module !== 'undefined' && module.exports) ? require('./solver.js') : root.PuzzleSolver;
  var Levels = (typeof module !== 'undefined' && module.exports) ? require('./levels.js') : root.LevelData;
  var SaveMgr = (typeof module !== 'undefined' && module.exports) ? require('./storage.js') : root.SaveManager;
  var RewardMgr = (typeof module !== 'undefined' && module.exports) ? require('./rewards.js') : root.RewardManager;
  var Config = (typeof module !== 'undefined' && module.exports) ? require('./config.js') : root.GameConfig;

  function cloneVehicles(vs) {
    return vs.map(function (v) { return Object.assign({}, v); });
  }

  var EMERGENCY_HEROES = ['ambulance', 'police', 'fire_engine'];

  /* Builds a completely independent, non-connected 30-stage list for each side mode! */
  function buildModeStageLevel(modeId, stageNum) {
    var all = Levels.getAll();
    var idx = Math.max(1, Math.min(30, Number(stageNum) || 1));
    var sourceId;
    var envOverride = null;
    var weatherOverride = null;
    var forceSignal = false;
    var forceEmergencyHero = null;
    var stageLabelPrefix = 'Level';

    if (modeId === 'extreme') {
      // Strictly maps to toughest 30 levels (L121..L150) with tight opt+1 move limit & 2-undo cap!
      sourceId = 120 + idx;
      stageLabelPrefix = 'Extreme';
    } else if (modeId === 'time_attack') {
      // Evenly spread across L21..L110 in ascending order
      sourceId = Math.min(all.length, 18 + idx * 3);
      stageLabelPrefix = 'Timer';
    } else if (modeId === 'emergency') {
      // Spread across L16..L136 with guaranteed emergency hero & live traffic signal!
      sourceId = Math.min(all.length, 12 + idx * 4);
      forceSignal = true;
      forceEmergencyHero = EMERGENCY_HEROES[(idx - 1) % EMERGENCY_HEROES.length];
      stageLabelPrefix = 'Rescue';
    } else if (modeId === 'monsoon_night') {
      // Spread across L20..L140 alternating LIVE pouring heavy rain & glowing night skyline!
      sourceId = Math.min(all.length, 16 + idx * 4);
      envOverride = (idx % 2 === 1) ? 'rainy_city' : 'coastal_night';
      weatherOverride = (idx % 2 === 1) ? 'heavy_rain' : 'clear';
      stageLabelPrefix = (idx % 2 === 1) ? 'Monsoon' : 'Night';
    } else {
      return Levels.getById(stageNum);
    }

    var base = Levels.getById(sourceId) || all[0];
    var lv = JSON.parse(JSON.stringify(base));
    lv.sourceLevelId = base.id;
    lv.id = idx;
    lv.modeId = modeId;
    lv.isSideModeStage = true;
    lv.name = stageLabelPrefix + ' #' + idx + ' • ' + base.name;
    if (envOverride) lv.environment = envOverride;
    if (weatherOverride) lv.weather = weatherOverride;
    if (forceSignal) lv.hasSignal = true;
    if (forceEmergencyHero) {
      lv.missionType = 'emergency';
      lv.heroVehicle = forceEmergencyHero;
      for (var vi = 0; vi < lv.vehicles.length; vi++) {
        if (lv.vehicles[vi].isTarget) {
          lv.vehicles[vi].type = forceEmergencyHero;
          lv.vehicles[vi].color = forceEmergencyHero === 'fire_engine' ? '#dc2626' : (forceEmergencyHero === 'police' ? '#1d4ed8' : '#f8fafc');
        }
      }
    }
    return lv;
  }

  function pickModeLevelIds(mode) {
    if (mode.id === 'classic') return [];
    var out = [];
    for (var i = 1; i <= (mode.stageCount || 30); i++) out.push(i);
    return out;
  }

  var GameManager = {
    currentLevel: null,
    activeMode: null,
    modeQueue: [],
    modeIndex: 0,
    timeRemaining: 0,
    vehicles: [],
    history: [],
    moves: 0,
    state: 'idle', // idle | playing | paused | exiting | won | failed
    failReason: 'moves', // moves | time
    signalOpen: true, // true = GREEN (or no signal); false = RED blocks exit!
    lockMovesLeft: 0, // moves remaining before lockedVehicleId unlocks
    undosUsed: 0,
    undoLimit: 0, // 0 = unlimited
    activeHint: null,
    hintUsedThisLevel: false,
    lastResult: null,
    onStateChange: null,

    getEffectiveMoveLimit: function (level, mode) {
      if (!mode || mode.moveMode === 'normal') return level.moveLimit;
      if (mode.moveMode === 'unlimited') return 999;
      if (mode.moveMode === 'exact') return level.optimalMoves;
      if (mode.moveMode === 'plus1') return level.optimalMoves + 1;
      if (mode.moveMode === 'plus2') return level.optimalMoves + 2;
      return level.moveLimit;
    },

    getModeProgress: function (modeId) {
      if (!modeId || modeId === 'classic') {
        return {
          unlocked: SaveMgr.data.unlockedLevel || 1,
          completed: SaveMgr.data.completedLevels || {},
          total: Levels.getCount()
        };
      }
      if (!SaveMgr.data.modeProgress) SaveMgr.data.modeProgress = {};
      if (!SaveMgr.data.modeProgress[modeId]) SaveMgr.data.modeProgress[modeId] = { unlocked: 1, completed: {} };
      return {
        unlocked: SaveMgr.data.modeProgress[modeId].unlocked || 1,
        completed: SaveMgr.data.modeProgress[modeId].completed || {},
        total: 30
      };
    },

    getModeStageLevel: function (modeId, stageNum) {
      return buildModeStageLevel(modeId, stageNum);
    },

    isLevelUnlocked: function (levelId, modeId) {
      var id = Number(levelId);
      if (id <= 1) return true;
      var mp = this.getModeProgress(modeId || (this.activeMode && this.activeMode.id) || 'classic');
      return !!mp.completed[String(id - 1)];
    },

    getUndoLimitFor: function (level, mode) {
      if (mode && mode.undo === false) return 0;
      if (mode && mode.undoLimit > 0) return mode.undoLimit;
      if (!level) return 0;
      var d = level.difficulty;
      if (d === 'Extreme') return 3;
      if (d === 'Master' || d === 'Expert') return 4;
      if (d === 'Hard') return 5;
      return 0; // unlimited on Easy & Medium
    },

    startMode: function (modeId, stageNum) {
      var mode = (Config.GAME_MODES || []).find(function (m) { return m.id === modeId; });
      if (!mode) mode = Config.GAME_MODES[0];
      this.activeMode = mode;

      if (mode.isDaily) {
        this.modeQueue = [];
        this.modeIndex = 0;
        this.timeRemaining = mode.timeSec || 0;
        return this.loadDailyLevel();
      }
      this.modeQueue = [];
      this.modeIndex = 0;
      var mp = this.getModeProgress(mode.id);
      var targetStage = stageNum ? Number(stageNum) : Math.min(mp.total, mp.unlocked);
      return this.loadModeStage(mode.id, targetStage);
    },

    loadModeStage: function (modeId, stageNum) {
      var mode = (Config.GAME_MODES || []).find(function (m) { return m.id === modeId; }) || Config.GAME_MODES[0];
      if (mode.strictProgression && !this.isLevelUnlocked(stageNum, mode.id)) {
        return { ok: false, locked: true, error: 'Complete ' + mode.name + ' #' + (Number(stageNum) - 1) + ' first!' };
      }
      var lv = buildModeStageLevel(mode.id, stageNum);
      return this.loadLevel(lv, mode, false);
    },

    loadLevel: function (levelObj, modeOverride, keepTimer) {
      if (!levelObj) return { ok: false, error: 'Level not found' };
      var validation = Solver.validateLevel(levelObj);
      if (!validation.valid) return { ok: false, error: validation.errors.join('; ') };

      var mode = modeOverride !== undefined ? modeOverride : this.activeMode;
      if (!mode) mode = Config.GAME_MODES[0];
      this.activeMode = mode;

      var cloned = JSON.parse(JSON.stringify(levelObj));
      if (mode.envOverride) cloned.environment = mode.envOverride;
      cloned.effectiveMoveLimit = this.getEffectiveMoveLimit(cloned, mode);

      this.currentLevel = cloned;
      this.vehicles = cloneVehicles(cloned.vehicles);
      this.history = [];
      this.moves = 0;
      this.state = 'playing';
      this.failReason = 'moves';
      this.signalOpen = !cloned.hasSignal; // starts RED on signal levels!
      this.hasPhatak = (cloned.id % 10 === 0) || ((mode.id === 'extreme' || mode.id === 'emergency') && cloned.id % 5 === 0);
      this.phatakOpen = !this.hasPhatak; // alternating Indian railway crossing gate (toggles every 3 moves!)
      // Fairness guard: ensure levels with a cycling Railway Phatak have enough headroom to wait for an OPEN cycle
      if (this.hasPhatak && cloned.effectiveMoveLimit < 999 && cloned.optimalMoves > 0) {
        cloned.effectiveMoveLimit = Math.max(cloned.effectiveMoveLimit, cloned.optimalMoves + 3);
      }
      this.freezeTimeLeft = 0;
      this.craneArmed = false;
      this.lockMovesLeft = cloned.lockedVehicleId ? (cloned.unlockAfterMoves || 2) : 0;
      this.undosUsed = 0;
      this.undoLimit = this.getUndoLimitFor(cloned, mode);
      this.activeHint = null;
      this.hintUsedThisLevel = false;
      this.lastResult = null;
      if (!keepTimer) {
        this.timeRemaining = mode.timeSec ? Math.max(mode.timeSec, Math.min(110, (cloned.optimalMoves || 8) * 4)) : 0;
      }
      this._emit();
      return { ok: true, level: this.currentLevel, mode: mode };
    },

    loadLevelById: function (id, modeOverride, keepTimer) {
      var mode = modeOverride || Config.GAME_MODES[0];
      if (mode.id && mode.id !== 'classic' && !mode.isDaily) {
        return this.loadModeStage(mode.id, id);
      }
      // Strict sequential progression enforcement in Classic mode
      if (mode.strictProgression && !this.isLevelUnlocked(id, 'classic')) {
        return { ok: false, locked: true, error: 'Complete Level ' + (Number(id) - 1) + ' first to unlock Level ' + id + '.' };
      }
      var lv = Levels.getById(id);
      return this.loadLevel(lv, mode, keepTimer);
    },

    loadDailyLevel: function (dateStr) {
      var d = dateStr || (SaveMgr && typeof SaveMgr.getTodayStr === 'function' ? SaveMgr.getTodayStr() : undefined);
      var lv = Levels.getDailyLevel(d);
      var dailyMode = { id: 'daily', name: 'Daily Challenge', coinMult: 1.8, undo: true, undoLimit: 0, hints: true, timeSec: 0, moveMode: 'normal', strictProgression: false, isDaily: true };
      return this.loadLevel(lv, dailyMode, false);
    },

    tickTimer: function (dtSec) {
      if (this.state !== 'playing' || !this.activeMode || !this.activeMode.timeSec) return false;
      if (this.freezeTimeLeft > 0) {
        this.freezeTimeLeft = Math.max(0, this.freezeTimeLeft - dtSec);
        return false; // Clock frozen by Time Freeze power-up!
      }
      this.timeRemaining = Math.max(0, this.timeRemaining - dtSec);
      if (this.timeRemaining <= 0) {
        this.state = 'failed';
        this.failReason = 'time';
        SaveMgr.data.stats.currentWinStreak = 0;
        SaveMgr.save();
        this._emit();
        return true; // timer expired!
      }
      return false;
    },

    getVehicle: function (id) {
      for (var i = 0; i < this.vehicles.length; i++) {
        if (this.vehicles[i].id === id) return this.vehicles[i];
      }
      return null;
    },

    getSlideBounds: function (id) {
      if (!this.currentLevel) return null;
      return Solver.getSlideBounds(this.vehicles, id, this.currentLevel.gridSize);
    },

    useCraneLift: function (vehicleId) {
      if (this.state !== 'playing' || !this.currentLevel) return { ok: false, reason: 'Game not active' };
      var inv = SaveMgr.data.powerups || {};
      if ((inv.crane || 0) <= 0) return { ok: false, reason: 'No Crane Lift left! Buy in Shop.' };
      var idx = -1;
      for (var i = 0; i < this.vehicles.length; i++) {
        if (this.vehicles[i].id === vehicleId) { idx = i; break; }
      }
      if (idx === -1) return { ok: false, reason: 'Tap a blocking vehicle!' };
      var v = this.vehicles[idx];
      if (v.isTarget) return { ok: false, reason: 'Cannot lift your own car!' };
      this.vehicles.splice(idx, 1);
      // Clear undo stack after removing a vehicle so Undo cannot desync board state or hit "Vehicle missing"
      this.history = [];
      SaveMgr.data.powerups.crane = Math.max(0, (SaveMgr.data.powerups.crane || 0) - 1);
      SaveMgr.save();
      this.craneArmed = false;
      this.activeHint = null;
      this._emit();
      return { ok: true, liftedId: vehicleId };
    },

    useTimeFreeze: function () {
      if (this.state !== 'playing' || !this.activeMode || !this.activeMode.timeSec) {
        return { ok: false, reason: 'Time Freeze works in Time Attack!' };
      }
      var inv = SaveMgr.data.powerups || {};
      if ((inv.freeze || 0) <= 0) return { ok: false, reason: 'No Time Freeze left! Buy in Shop.' };
      SaveMgr.data.powerups.freeze = Math.max(0, (SaveMgr.data.powerups.freeze || 0) - 1);
      this.freezeTimeLeft = 10.0;
      SaveMgr.save();
      this._emit();
      return { ok: true, seconds: 10 };
    },

    useSignalSkip: function () {
      if (this.state !== 'playing' || !this.currentLevel || !this.currentLevel.hasSignal) {
        return { ok: false, reason: 'No RED signal on this stage!' };
      }
      if (this.signalOpen && (!this.hasPhatak || this.phatakOpen)) return { ok: false, reason: 'Signal is already GREEN!' };
      var inv = SaveMgr.data.powerups || {};
      if ((inv.green || 0) <= 0) return { ok: false, reason: 'No Free Green left! Buy in Shop.' };
      SaveMgr.data.powerups.green = Math.max(0, (SaveMgr.data.powerups.green || 0) - 1);
      this.signalOpen = true;
      var openedPhatak = false;
      if (this.hasPhatak && !this.phatakOpen) {
        this.phatakOpen = true;
        openedPhatak = true;
      }
      SaveMgr.save();
      this._emit();
      return { ok: true, openedPhatak: openedPhatak };
    },

    buyPowerup: function (id) {
      var list = Config.POWERUPS || [];
      var item = list.find(function (p) { return p.id === id; });
      if (!item) return { ok: false, reason: 'Unknown power-up' };
      if (SaveMgr.data.coins < item.price) return { ok: false, reason: 'Need ' + (item.price - SaveMgr.data.coins) + ' more ₹!' };
      SaveMgr.data.coins -= item.price;
      if (!SaveMgr.data.powerups) SaveMgr.data.powerups = { crane: 2, freeze: 2, green: 2 };
      SaveMgr.data.powerups[id] = Math.min(99, (SaveMgr.data.powerups[id] || 0) + 1);
      SaveMgr.save();
      this._emit();
      return { ok: true, item: item, qty: SaveMgr.data.powerups[id] };
    },

    toggleSignal: function () {
      if (!this.currentLevel || !this.currentLevel.hasSignal) return { ok: false, reason: 'No signal on this level' };
      this.signalOpen = !this.signalOpen;
      this._emit();
      return { ok: true, signalOpen: this.signalOpen };
    },

    isVehicleLocked: function (id) {
      return !!(this.currentLevel && this.currentLevel.lockedVehicleId === id && this.lockMovesLeft > 0);
    },

    moveVehicle: function (id, newX, newY) {
      if (this.state !== 'playing' || !this.currentLevel) {
        return { ok: false, moved: false, reason: 'Game not active' };
      }
      if (this.isVehicleLocked(id)) {
        return { ok: true, moved: false, locked: true, reason: 'Locked! Make ' + this.lockMovesLeft + ' more move(s) to unlock.' };
      }
      var v = this.getVehicle(id);
      if (!v) return { ok: false, moved: false, reason: 'Vehicle not found' };

      var G = this.currentLevel.gridSize;
      var bounds = Solver.getSlideBounds(this.vehicles, id, G);
      var wanted = v.dir === 'H' ? Math.round(newX) : Math.round(newY);
      var hitBoundary = (wanted < bounds.min || wanted > bounds.max);
      var clamped = Math.max(bounds.min, Math.min(bounds.max, wanted));
      var prev = v.dir === 'H' ? v.x : v.y;

      if (clamped === prev) {
        return { ok: true, moved: false, hitBoundary: hitBoundary, vehicle: Object.assign({}, v) };
      }

      this.history.push({
        vehicleId: v.id, fromX: v.x, fromY: v.y,
        toX: v.dir === 'H' ? clamped : v.x,
        toY: v.dir === 'V' ? clamped : v.y
      });

      if (v.dir === 'H') v.x = clamped;
      else v.y = clamped;

      this.moves++;
      this.activeHint = null;
      SaveMgr.data.stats.totalMoves++;
      var phatakToggled = false;
      if (this.hasPhatak && (this.moves % 3 === 0)) {
        this.phatakOpen = !this.phatakOpen;
        phatakToggled = true;
      }
      var justUnlocked = false;
      if (this.lockMovesLeft > 0) {
        this.lockMovesLeft--;
        if (this.lockMovesLeft === 0) justUnlocked = true;
      }

      var hero = this.vehicles.find(function (item) { return item.isTarget; });
      var goalX = G - hero.len;
      var exitClear = (hero.x === goalX || Solver.canTargetExit(this.vehicles, G, this.currentLevel.exitRow));
      if (exitClear && this.hasPhatak && !this.phatakOpen) {
        this._emit();
        return { ok: true, moved: true, won: false, failed: false, blockedByPhatak: true, phatakToggled: phatakToggled, unlocked: justUnlocked, hitBoundary: false, vehicle: Object.assign({}, v) };
      }
      if (exitClear && !this.signalOpen) {
        // RED signal blocks exit crossing until switched GREEN!
        var redLimit = this.currentLevel.effectiveMoveLimit || this.currentLevel.moveLimit;
        if (redLimit && redLimit < 999 && this.moves >= redLimit) {
          this.state = 'failed';
          this.failReason = 'moves';
          SaveMgr.data.stats.currentWinStreak = 0;
          SaveMgr.save();
          this._emit();
          return { ok: true, moved: true, won: false, failed: true, blockedBySignal: true, unlocked: justUnlocked, hitBoundary: false, vehicle: Object.assign({}, v) };
        }
        this._emit();
        return { ok: true, moved: true, won: false, failed: false, blockedBySignal: true, unlocked: justUnlocked, hitBoundary: false, vehicle: Object.assign({}, v) };
      }
      if (exitClear) {
        SaveMgr.data.stats.totalCarsCleared += this.vehicles.length;
        this.state = 'exiting';
        this._emit();
        return { ok: true, moved: true, won: true, failed: false, unlocked: justUnlocked, hitBoundary: false, vehicle: Object.assign({}, v) };
      }

      var mLimit = this.currentLevel.effectiveMoveLimit || this.currentLevel.moveLimit;
      if (mLimit && mLimit < 999 && this.moves >= mLimit) {
        this.state = 'failed';
        this.failReason = 'moves';
        SaveMgr.data.stats.currentWinStreak = 0;
        SaveMgr.save();
        this._emit();
        return { ok: true, moved: true, won: false, failed: true, hitBoundary: false, vehicle: Object.assign({}, v) };
      }

      this._emit();
      return { ok: true, moved: true, won: false, failed: false, hitBoundary: hitBoundary, vehicle: Object.assign({}, v) };
    },

    completeSignalExit: function () {
      if (!this.currentLevel || this.state !== 'playing' || !this.signalOpen) return false;
      if (this.hasPhatak && !this.phatakOpen) return false;
      if (!Solver.canTargetExit(this.vehicles, this.currentLevel.gridSize, this.currentLevel.exitRow)) return false;
      SaveMgr.data.stats.totalCarsCleared += this.vehicles.length;
      this.state = 'exiting';
      this._emit();
      return true;
    },

    finalizeWin: function () {
      if (!this.currentLevel) return null;
      if (this.state === 'won' && this.lastResult) return this.lastResult;
      var lv = this.currentLevel;
      var mode = this.activeMode || Config.GAME_MODES[0];
      var stars = this.computeStars(this.moves, lv);
      var isDaily = !!lv.isDaily;
      var isChainMore = (this.modeQueue.length > 0 && this.modeIndex + 1 < this.modeQueue.length);

      var key = String(lv.id);
      var isSideMode = !isDaily && mode.id && mode.id !== 'classic';
      var sideMp = isSideMode ? this.getModeProgress(mode.id) : null;
      var prevEntry = isDaily
        ? SaveMgr.data.dailyChallenges[lv.dailyDate]
        : (isSideMode ? sideMp.completed[key] : SaveMgr.data.completedLevels[key]);
      var isFirstClear = !prevEntry;
      var baseCoins = RewardMgr.computeLevelReward(lv, stars, isFirstClear, isDaily);
      var coins = Math.max(15, Math.round(baseCoins * (mode.coinMult || 1.0)));

      SaveMgr.data.coins += coins;
      SaveMgr.data.stats.totalCoinsEarned += coins;
      SaveMgr.data.stats.currentWinStreak++;
      if (SaveMgr.data.stats.currentWinStreak > SaveMgr.data.stats.bestWinStreak) {
        SaveMgr.data.stats.bestWinStreak = SaveMgr.data.stats.currentWinStreak;
      }

      if (!isChainMore && mode.id) {
        if (!SaveMgr.data.modesWon) SaveMgr.data.modesWon = {};
        SaveMgr.data.modesWon[mode.id] = (SaveMgr.data.modesWon[mode.id] || 0) + 1;
      }

      if (isDaily) {
        SaveMgr.data.dailyChallenges[lv.dailyDate] = {
          completed: true,
          moves: prevEntry ? Math.min(prevEntry.moves, this.moves) : this.moves,
          stars: prevEntry ? Math.max(prevEntry.stars, stars) : stars
        };
      } else if (isSideMode) {
        // 100% ISOLATED WRITE: NEVER touches Classic completedLevels or unlockedLevel!
        if (!SaveMgr.data.modeProgress) SaveMgr.data.modeProgress = {};
        if (!SaveMgr.data.modeProgress[mode.id]) SaveMgr.data.modeProgress[mode.id] = { unlocked: 1, completed: {} };
        var mpRef = SaveMgr.data.modeProgress[mode.id];
        mpRef.completed[key] = {
          stars: prevEntry ? Math.max(prevEntry.stars, stars) : stars,
          bestMoves: prevEntry ? Math.min(prevEntry.bestMoves, this.moves) : this.moves,
          bestTimeSec: Math.round(this.timeRemaining || 0),
          clears: prevEntry ? prevEntry.clears + 1 : 1
        };
        var nextSide = 1;
        while (nextSide < (mode.stageCount || 30) && mpRef.completed[String(nextSide)]) nextSide++;
        mpRef.unlocked = nextSide;
      } else {
        SaveMgr.data.completedLevels[key] = {
          stars: prevEntry ? Math.max(prevEntry.stars, stars) : stars,
          bestMoves: prevEntry ? Math.min(prevEntry.bestMoves, this.moves) : this.moves,
          clears: prevEntry ? prevEntry.clears + 1 : 1
        };
        // Recompute strict sequential unlockedLevel (only advances if all prior levels are cleared!)
        var strictNext = 1;
        while (strictNext < Levels.getCount() && SaveMgr.data.completedLevels[String(strictNext)]) {
          strictNext++;
        }
        SaveMgr.data.unlockedLevel = strictNext;
      }

      // Record honest device-local best score entry
      if (!Array.isArray(SaveMgr.data.localScores)) SaveMgr.data.localScores = [];
      var scoreVal = (stars * 1000) + Math.max(0, (lv.optimalMoves * 100) - (this.moves * 40)) + coins;
      SaveMgr.data.localScores.push({
        label: (lv.isDaily ? 'Daily' : ('L' + lv.id)) + ' • ' + mode.name,
        score: scoreVal,
        date: SaveMgr.getTodayStr()
      });
      SaveMgr.data.localScores.sort(function (a, b) { return b.score - a.score; });
      SaveMgr.data.localScores = SaveMgr.data.localScores.slice(0, 10);

      SaveMgr.save();
      this.state = 'won';
      this.lastResult = {
        levelId: lv.id,
        levelName: lv.name,
        modeId: mode.id,
        modeName: mode.name,
        isDaily: isDaily,
        moves: this.moves,
        optimalMoves: lv.optimalMoves,
        moveDelta: this.moves - lv.optimalMoves,
        bestMoves: (prevEntry ? Math.min(prevEntry.bestMoves, this.moves) : this.moves),
        stars: stars,
        coins: coins,
        isFirstClear: isFirstClear,
        isChainMore: isChainMore,
        chainLabel: this.modeQueue.length > 1 ? ((this.modeIndex + 1) + '/' + this.modeQueue.length) : null,
        hasNext: isChainMore || (!isDaily && lv.id < (isSideMode ? (mode.stageCount || 30) : Levels.getCount()))
      };
      this._emit();
      return this.lastResult;
    },

    advanceChainOrNext: function () {
      if (this.currentLevel && !this.currentLevel.isDaily && this.activeMode) {
        var maxCount = (this.activeMode.id && this.activeMode.id !== 'classic')
          ? (this.activeMode.stageCount || 30)
          : Levels.getCount();
        if (this.currentLevel.id < maxCount) {
          return this.loadModeStage(this.activeMode.id, this.currentLevel.id + 1);
        }
      }
      return { ok: false };
    },

    computeStars: function (moves, level) {
      var par3 = level.par3 || level.optimalMoves || moves;
      var par2 = level.par2 || Math.ceil(par3 * 1.45);
      if (moves <= par3 + 1) return 3;
      if (moves <= par2 + 1) return 2;
      return 1;
    },

    undo: function () {
      if (this.activeMode && this.activeMode.undo === false) {
        return { ok: false, reason: 'Undo is locked in ' + this.activeMode.name + '!' };
      }
      if (this.undoLimit > 0 && this.undosUsed >= this.undoLimit) {
        return { ok: false, reason: 'Undo limit reached (' + this.undoLimit + '/' + this.undoLimit + ')!' };
      }
      if ((this.state !== 'playing' && this.state !== 'failed') || this.history.length === 0) {
        return { ok: false, reason: 'Nothing to undo' };
      }
      if (this.state === 'failed' && this.failReason === 'time') {
        return { ok: false, reason: 'Time ran out! Tap Retry.' };
      }
      var last = this.history.pop();
      var v = this.getVehicle(last.vehicleId);
      if (!v) return { ok: false, reason: 'Vehicle missing' };
      v.x = last.fromX; v.y = last.fromY;
      this.moves = Math.max(0, this.moves - 1);
      this.undosUsed++;
      if (this.state === 'failed') this.state = 'playing';
      this.activeHint = null;
      SaveMgr.data.stats.totalUndos++;
      SaveMgr.save();
      this._emit();
      return { ok: true, reverted: last };
    },

    restart: function () {
      if (!this.currentLevel) return { ok: false };
      SaveMgr.data.stats.totalRestarts++;
      SaveMgr.save();
      return this.loadLevel(this.currentLevel, this.activeMode, false);
    },

    pause: function () {
      if (this.state === 'playing') { this.state = 'paused'; this._emit(); }
    },

    resume: function () {
      if (this.state === 'paused') { this.state = 'playing'; this._emit(); }
    },

    requestHint: function (chargePlayer) {
      if (this.activeMode && this.activeMode.hints === false) {
        return { ok: false, reason: 'Hints are disabled in ' + this.activeMode.name + '!' };
      }
      if (this.state !== 'playing' && this.state !== 'failed') {
        return { ok: false, reason: 'Cannot use hint right now.' };
      }
      if (this.activeHint) return { ok: true, hint: this.activeHint, alreadyActive: true };
      var sol = Solver.solve(this.vehicles, this.currentLevel.gridSize, this.currentLevel.exitRow, 45000);
      if (!sol.solvable || !sol.firstMove) {
        return { ok: false, reason: 'Try Undo or Restart.' };
      }
      if (chargePlayer) {
        var pay = RewardMgr.consumeHint(SaveMgr);
        if (!pay.ok) return { ok: false, needCoins: true, reason: pay.reason };
      }
      this.activeHint = {
        vehicleId: sol.firstMove.vehicleId,
        toX: sol.firstMove.toX,
        toY: sol.firstMove.toY,
        remainingMoves: sol.optimalMoves
      };
      this.hintUsedThisLevel = true;
      this._emit();
      return { ok: true, hint: this.activeHint };
    },

    _emit: function () {
      if (typeof this.onStateChange === 'function') this.onStateChange(this.getSnapshot());
    },

    getSnapshot: function () {
      return {
        state: this.state,
        level: this.currentLevel,
        mode: this.activeMode,
        timeRemaining: this.timeRemaining,
        chainProgress: this.modeQueue.length > 1 ? ((this.modeIndex + 1) + '/' + this.modeQueue.length) : null,
        moves: this.moves,
        canUndo: this.history.length > 0 && (!this.activeMode || this.activeMode.undo !== false) && (this.undoLimit === 0 || this.undosUsed < this.undoLimit),
        undosLeft: this.undoLimit > 0 ? Math.max(0, this.undoLimit - this.undosUsed) : -1,
        signalOpen: this.signalOpen,
        hasSignal: !!(this.currentLevel && this.currentLevel.hasSignal),
        hasPhatak: !!this.hasPhatak,
        phatakOpen: !!this.phatakOpen,
        freezeTimeLeft: this.freezeTimeLeft || 0,
        craneArmed: !!this.craneArmed,
        powerups: (SaveMgr.data && SaveMgr.data.powerups) || { crane: 2, freeze: 2, green: 2 },
        lockMovesLeft: this.lockMovesLeft,
        activeHint: this.activeHint,
        lastResult: this.lastResult
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = GameManager;
  else root.GameManager = GameManager;
})(typeof window !== 'undefined' ? window : globalThis);
