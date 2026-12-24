/* Bharat Traffic Escape - Authoritative GameManager, Movement & Collision System */
(function (root) {
  'use strict';

  var Solver = (typeof module !== 'undefined' && module.exports) ? require('./solver.js') : root.PuzzleSolver;
  var Levels = (typeof module !== 'undefined' && module.exports) ? require('./levels.js') : root.LevelData;
  var SaveMgr = (typeof module !== 'undefined' && module.exports) ? require('./storage.js') : root.SaveManager;
  var RewardMgr = (typeof module !== 'undefined' && module.exports) ? require('./rewards.js') : root.RewardManager;

  function cloneVehicles(vs) {
    return vs.map(function (v) { return Object.assign({}, v); });
  }

  var GameManager = {
    currentLevel: null,
    vehicles: [],
    history: [],
    moves: 0,
    state: 'idle', // idle | playing | paused | exiting | won | failed
    activeHint: null,
    hintUsedThisLevel: false,
    lastResult: null,
    onStateChange: null,

    loadLevel: function (levelObj) {
      if (!levelObj) return { ok: false, error: 'Level not found' };
      var validation = Solver.validateLevel(levelObj);
      if (!validation.valid) {
        return { ok: false, error: validation.errors.join('; ') };
      }
      this.currentLevel = JSON.parse(JSON.stringify(levelObj));
      this.vehicles = cloneVehicles(this.currentLevel.vehicles);
      this.history = [];
      this.moves = 0;
      this.state = 'playing';
      this.activeHint = null;
      this.hintUsedThisLevel = false;
      this.lastResult = null;
      this._emit();
      return { ok: true, level: this.currentLevel };
    },

    loadLevelById: function (id) {
      var lv = Levels.getById(id);
      return this.loadLevel(lv);
    },

    loadDailyLevel: function (dateStr) {
      var lv = Levels.getDailyLevel(dateStr);
      return this.loadLevel(lv);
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

    /**
     * Authoritative move execution with strict bounds & collision validation.
     * Returns { ok, moved, won, failed, hitBoundary, vehicle }
     */
    moveVehicle: function (id, newX, newY) {
      if (this.state !== 'playing' || !this.currentLevel) {
        return { ok: false, moved: false, reason: 'Game not active' };
      }
      var v = this.getVehicle(id);
      if (!v) return { ok: false, moved: false, reason: 'Vehicle not found' };

      var G = this.currentLevel.gridSize;
      var bounds = Solver.getSlideBounds(this.vehicles, id, G);
      var targetX = v.dir === 'H' ? Math.round(newX) : v.x;
      var targetY = v.dir === 'V' ? Math.round(newY) : v.y;
      var wanted = v.dir === 'H' ? targetX : targetY;
      var hitBoundary = (wanted < bounds.min || wanted > bounds.max);
      var clamped = Math.max(bounds.min, Math.min(bounds.max, wanted));
      var prev = v.dir === 'H' ? v.x : v.y;

      if (clamped === prev) {
        return { ok: true, moved: false, hitBoundary: hitBoundary, vehicle: Object.assign({}, v) };
      }

      // Push snapshot for Undo
      this.history.push({
        vehicleId: v.id,
        fromX: v.x,
        fromY: v.y,
        toX: v.dir === 'H' ? clamped : v.x,
        toY: v.dir === 'V' ? clamped : v.y
      });

      if (v.dir === 'H') v.x = clamped;
      else v.y = clamped;

      this.moves++;
      this.activeHint = null;
      SaveMgr.data.stats.totalMoves++;

      // Check exit win condition: either hero reached exit cell OR has clear exit path right now
      var hero = this.vehicles.find(function (item) { return item.isTarget; });
      var exitRow = this.currentLevel.exitRow;
      var goalX = G - hero.len;
      if (hero.x === goalX || Solver.canTargetExit(this.vehicles, G, exitRow)) {
        // Complete! If hero isn't already at edge, count this final slide (if hero wasn't the one moved, +0 or auto-exit)
        SaveMgr.data.stats.totalCarsCleared += this.vehicles.length;
        this.state = 'exiting';
        this._emit();
        return { ok: true, moved: true, won: true, failed: false, hitBoundary: false, vehicle: Object.assign({}, v) };
      }

      // Check move-limit failure condition
      if (this.currentLevel.moveLimit && this.moves >= this.currentLevel.moveLimit) {
        this.state = 'failed';
        SaveMgr.data.stats.currentWinStreak = 0;
        SaveMgr.save();
        this._emit();
        return { ok: true, moved: true, won: false, failed: true, hitBoundary: false, vehicle: Object.assign({}, v) };
      }

      this._emit();
      return { ok: true, moved: true, won: false, failed: false, hitBoundary: hitBoundary, vehicle: Object.assign({}, v) };
    },

    /** Finalize win after exit animation finishes */
    finalizeWin: function () {
      if (!this.currentLevel) return null;
      if (this.state === 'won' && this.lastResult) return this.lastResult;
      var lv = this.currentLevel;
      var stars = this.computeStars(this.moves, lv);
      var isDaily = !!lv.isDaily;
      var key = String(lv.id);
      var prevEntry = isDaily ? SaveMgr.data.dailyChallenges[lv.dailyDate] : SaveMgr.data.completedLevels[key];
      var isFirstClear = !prevEntry;
      var coins = RewardMgr.computeLevelReward(lv, stars, isFirstClear, isDaily);

      SaveMgr.data.coins += coins;
      SaveMgr.data.stats.totalCoinsEarned += coins;
      SaveMgr.data.stats.currentWinStreak++;
      if (SaveMgr.data.stats.currentWinStreak > SaveMgr.data.stats.bestWinStreak) {
        SaveMgr.data.stats.bestWinStreak = SaveMgr.data.stats.currentWinStreak;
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
        if (lv.id >= SaveMgr.data.unlockedLevel && lv.id < Levels.getCount()) {
          SaveMgr.data.unlockedLevel = lv.id + 1;
        }
      }

      SaveMgr.save();
      this.state = 'won';
      this.lastResult = {
        levelId: lv.id,
        levelName: lv.name,
        isDaily: isDaily,
        moves: this.moves,
        optimalMoves: lv.optimalMoves,
        stars: stars,
        coins: coins,
        isFirstClear: isFirstClear,
        hasNext: !isDaily && lv.id < Levels.getCount()
      };
      this._emit();
      return this.lastResult;
    },

    computeStars: function (moves, level) {
      var par3 = level.par3 || level.optimalMoves || moves;
      var par2 = level.par2 || Math.ceil(par3 * 1.45);
      // Allow +1 grace for players if not exact optimal? Actually strict +1 makes 3 stars rewarding & achievable!
      if (moves <= par3 + 1) return 3;
      if (moves <= par2 + 1) return 2;
      return 1;
    },

    undo: function () {
      if ((this.state !== 'playing' && this.state !== 'failed') || this.history.length === 0) {
        return { ok: false, reason: 'Nothing to undo' };
      }
      var last = this.history.pop();
      var v = this.getVehicle(last.vehicleId);
      if (!v) return { ok: false, reason: 'Vehicle missing' };
      v.x = last.fromX;
      v.y = last.fromY;
      this.moves = Math.max(0, this.moves - 1);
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
      return this.loadLevel(this.currentLevel);
    },

    pause: function () {
      if (this.state === 'playing') {
        this.state = 'paused';
        this._emit();
      }
    },

    resume: function () {
      if (this.state === 'paused') {
        this.state = 'playing';
        this._emit();
      }
    },

    /** Compute live BFS hint from current state without charging if already showing */
    requestHint: function (chargePlayer) {
      if (this.state !== 'playing' && this.state !== 'failed') {
        return { ok: false, reason: 'Cannot use hint right now.' };
      }
      if (this.activeHint) {
        return { ok: true, hint: this.activeHint, alreadyActive: true };
      }
      var sol = Solver.solve(this.vehicles, this.currentLevel.gridSize, this.currentLevel.exitRow, 45000);
      if (!sol.solvable || !sol.firstMove) {
        return { ok: false, reason: 'Hint solver could not find a quick path. Try Undo or Restart.' };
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
      if (typeof this.onStateChange === 'function') {
        this.onStateChange(this.getSnapshot());
      }
    },

    getSnapshot: function () {
      return {
        state: this.state,
        level: this.currentLevel,
        moves: this.moves,
        canUndo: this.history.length > 0,
        activeHint: this.activeHint,
        lastResult: this.lastResult
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = GameManager;
  else root.GameManager = GameManager;
})(typeof window !== 'undefined' ? window : globalThis);
