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

  function pickModeLevelIds(mode) {
    if (mode.fixedList && mode.fixedList.length) return mode.fixedList.slice();
    var all = Levels.getAll();
    var pool = all.filter(function (l) {
      if (l.id < (mode.minLv || 1) || l.id > (mode.maxLv || all.length)) return false;
      if (mode.onlyEmergencyOrSignal) return !!(l.hasSignal || l.missionType === 'emergency');
      if (mode.onlyWeatherEnvs) return mode.onlyWeatherEnvs.indexOf(l.environment) >= 0;
      return true;
    }).map(function (l) { return l.id; });
    if (!pool.length) pool = [1];
    // Deterministic-friendly shuffle for chain modes
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, mode.chain || 1);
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

    isLevelUnlocked: function (levelId) {
      var id = Number(levelId);
      if (id <= 1) return true;
      var cl = (SaveMgr.data && SaveMgr.data.completedLevels) || {};
      return !!cl[String(id - 1)];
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

    startMode: function (modeId) {
      var mode = (Config.GAME_MODES || []).find(function (m) { return m.id === modeId; });
      if (!mode) mode = Config.GAME_MODES[0];
      this.activeMode = mode;

      if (mode.isDaily) {
        this.modeQueue = [];
        this.modeIndex = 0;
        this.timeRemaining = mode.timeSec || 0;
        return this.loadDailyLevel();
      }
      if (mode.id === 'classic') {
        this.modeQueue = [];
        this.modeIndex = 0;
        this.timeRemaining = 0;
        var nextLv = Math.min(Levels.getCount(), SaveMgr.data.unlockedLevel);
        return this.loadLevelById(nextLv, mode);
      }

      this.modeQueue = pickModeLevelIds(mode);
      this.modeIndex = 0;
      this.timeRemaining = mode.timeSec || 0;
      return this.loadLevelById(this.modeQueue[0], mode, true);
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
      // Strict sequential progression enforcement in Classic mode
      if (mode.strictProgression && !this.isLevelUnlocked(id)) {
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
      var justUnlocked = false;
      if (this.lockMovesLeft > 0) {
        this.lockMovesLeft--;
        if (this.lockMovesLeft === 0) justUnlocked = true;
      }

      var hero = this.vehicles.find(function (item) { return item.isTarget; });
      var goalX = G - hero.len;
      var exitClear = (hero.x === goalX || Solver.canTargetExit(this.vehicles, G, this.currentLevel.exitRow));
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
      var prevEntry = isDaily ? SaveMgr.data.dailyChallenges[lv.dailyDate] : SaveMgr.data.completedLevels[key];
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
        hasNext: isChainMore || (!isDaily && mode.id === 'classic' && lv.id < Levels.getCount())
      };
      this._emit();
      return this.lastResult;
    },

    advanceChainOrNext: function () {
      if (this.modeQueue.length > 0 && this.modeIndex + 1 < this.modeQueue.length) {
        this.modeIndex++;
        var keepTimer = this.activeMode && this.activeMode.timeSec > 0 && this.activeMode.chain > 1;
        return this.loadLevelById(this.modeQueue[this.modeIndex], this.activeMode, keepTimer);
      }
      if (this.currentLevel && !this.currentLevel.isDaily && this.currentLevel.id < Levels.getCount()) {
        return this.loadLevelById(this.currentLevel.id + 1, this.activeMode);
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
        lockMovesLeft: this.lockMovesLeft,
        activeHint: this.activeHint,
        lastResult: this.lastResult
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = GameManager;
  else root.GameManager = GameManager;
})(typeof window !== 'undefined' ? window : globalThis);
