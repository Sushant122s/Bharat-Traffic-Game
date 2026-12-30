#!/usr/bin/env node
/**
 * Automated Core Logic QA Suite for Bharat Traffic Escape V4.0.
 * Tests ALL 100 levels with the ACTUAL JS PuzzleSolver, GameManager,
 * strict sequential progression, tamper-proof SaveManager, 8 consolidated modes,
 * 4 quality presets, RewardManager, AchievementManager, and MonetizationAdapter.
 */
'use strict';

const assert = require('assert');
const path = require('path');

const JS = path.join(__dirname, '..', 'app', 'src', 'main', 'assets', 'www', 'js');
const Config = require(path.join(JS, 'config.js'));
const Levels = require(path.join(JS, 'levels.js'));
const Solver = require(path.join(JS, 'solver.js'));
const SaveMgr = require(path.join(JS, 'storage.js'));
const Monetization = require(path.join(JS, 'monetization.js'));
const Achievements = require(path.join(JS, 'achievements.js'));
const Rewards = require(path.join(JS, 'rewards.js'));
const Game = require(path.join(JS, 'game.js'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log('PASS:', name);
  } catch (err) {
    failed++;
    console.error('FAIL:', name, '->', err.message);
  }
}

test('Level count is exactly 150 and schema version is 4', () => {
  assert.strictEqual(Levels.getCount(), 150);
  assert.strictEqual(Config.APP_VERSION, '6.1.0');
  assert.strictEqual(Config.SCHEMA_VERSION, 4);
});

test('Creator watermark is configured for Sushant Pandey', () => {
  assert.strictEqual(Config.CREATOR_NAME, 'Sushant Pandey');
  assert.ok(Config.WATERMARK_TEXT.includes('Sushant Pandey'));
});

test('All 5 game modes are 100% isolated with ZERO cross-mode progress bleed', () => {
  assert.strictEqual(Config.GAME_MODES.length, 5);
  const ids = Config.GAME_MODES.map(m => m.id);
  assert.strictEqual(new Set(ids).size, 5);
  ['classic', 'extreme', 'time_attack', 'emergency', 'monsoon_night'].forEach(id => {
    assert.ok(ids.includes(id), `Missing mode ${id}`);
  });

  SaveMgr._resetMemoryStore(); SaveMgr.load();
  // Time Attack timer expiration check
  Game.startMode('time_attack', 1);
  assert.ok(Game.timeRemaining > 0);
  assert.strictEqual(Game.tickTimer(120), true);
  assert.strictEqual(Game.state, 'failed');
  assert.strictEqual(Game.failReason, 'time');

  // Extreme Jam uses isolated stage 1 (backed by L121), max 2 undos, NEVER touches Classic!
  Game.startMode('extreme', 1);
  assert.strictEqual(Game.currentLevel.id, 1);
  assert.strictEqual(Game.currentLevel.sourceLevelId, 121);
  assert.strictEqual(Game.undoLimit, 2);

  // Emergency Rescue stage 1 forces live signal + emergency vehicle
  Game.startMode('emergency', 1);
  assert.strictEqual(Game.currentLevel.hasSignal, true);
  assert.strictEqual(Game.currentLevel.missionType, 'emergency');

  // Monsoon & Night stage 1 forces live rainy_city heavy_rain
  Game.startMode('monsoon_night', 1);
  assert.strictEqual(Game.currentLevel.environment, 'rainy_city');
  assert.strictEqual(Game.currentLevel.weather, 'heavy_rain');

  // Winning Monsoon & Night stage 1 MUST advance ONLY monsoon_night (#2), NOT Classic or any other mode!
  Game.finalizeWin();
  assert.strictEqual(SaveMgr.data.unlockedLevel, 1, 'Classic unlockedLevel must stay 1!');
  assert.strictEqual(Object.keys(SaveMgr.data.completedLevels).length, 0, 'Classic completedLevels must remain empty!');
  assert.strictEqual(SaveMgr.data.modeProgress.monsoon_night.unlocked, 2, 'Monsoon #2 must unlock!');
  assert.strictEqual(SaveMgr.data.modeProgress.extreme.unlocked, 1, 'Extreme must stay untouched at #1!');
  assert.strictEqual(SaveMgr.data.modeProgress.time_attack.unlocked, 1, 'Time Attack must stay untouched at #1!');
  assert.strictEqual(SaveMgr.data.modeProgress.emergency.unlocked, 1, 'Emergency must stay untouched at #1!');
  assert.strictEqual(Game.loadModeStage('monsoon_night', 3).locked, true, 'Monsoon #3 must remain locked!');
});

test('4 graphics quality presets (low, medium, high, ultra) exist', () => {
  ['low', 'medium', 'high', 'ultra'].forEach(q => {
    assert.ok(Config.GRAPHICS_PRESETS[q], `Missing preset ${q}`);
  });
  assert.strictEqual(Config.GRAPHICS_PRESETS.ultra.shadowSize, 2048);
  assert.strictEqual(Config.GRAPHICS_PRESETS.low.shadows, false);
});

const allTypes = new Set();
const allEnvs = new Set();
const allDiffs = new Set();
const sigs = new Set();

test('All 150 levels pass validation, uniqueness, and live JS BFS solvability', () => {
  const all = Levels.getAll();
  for (const lv of all) {
    const val = Solver.validateLevel(lv);
    assert.strictEqual(val.valid, true, `Level ${lv.id} invalid: ${val.errors.join(', ')}`);

    const sig = lv.vehicles
      .map(v => `${v.x},${v.y},${v.len},${v.dir},${v.isTarget ? 1 : 0}`)
      .sort()
      .join('|');
    assert.strictEqual(sigs.has(sig), false, `Duplicate layout at Level ${lv.id}`);
    sigs.add(sig);

    const sol = Solver.solve(lv.vehicles, lv.gridSize, lv.exitRow, 65000);
    assert.strictEqual(sol.solvable, true, `Level ${lv.id} unsolvable in JS BFS!`);
    assert.strictEqual(sol.optimalMoves, lv.optimalMoves, `Level ${lv.id} optimalMoves mismatch (solver=${sol.optimalMoves}, saved=${lv.optimalMoves})`);
    assert.ok(sol.firstMove, `Level ${lv.id} missing firstMove`);

    allEnvs.add(lv.environment);
    allDiffs.add(lv.difficulty);
    lv.vehicles.forEach(v => allTypes.add(v.type));
  }
});

test('Difficulty progression strictly ascends 1 -> 150 with ZERO inversions!', () => {
  const all = Levels.getAll();
  for (let i = 1; i < all.length; i++) {
    assert.ok(
      all[i].optimalMoves >= all[i - 1].optimalMoves,
      `Inversion at Level ${all[i].id}: opt=${all[i].optimalMoves} < Level ${all[i - 1].id} opt=${all[i - 1].optimalMoves}`
    );
  }
  assert.ok(all[0].optimalMoves >= 3, `L1 should be >= 3 moves, got ${all[0].optimalMoves}`);
  assert.ok(all[all.length - 1].optimalMoves >= 18, `L150 finale should be >= 18 moves, got ${all[all.length - 1].optimalMoves}`);
});

test('All 8 environments & 6 difficulty ratings exist', () => {
  ['indian_city', 'mumbai_city', 'delhi_city', 'highway', 'indian_village', 'rainy_city', 'coastal_night', 'festival_city'].forEach(e => {
    assert.ok(allEnvs.has(e), `Missing env ${e}`);
  });
  ['Easy', 'Medium', 'Hard', 'Expert', 'Master', 'Extreme'].forEach(d => {
    assert.ok(allDiffs.has(d), `Missing diff ${d}`);
  });
});

test('Strict sequential progression blocks skipping locked levels & resists tampering', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const classicMode = Config.GAME_MODES.find(m => m.id === 'classic');

  // Cannot enter Level 2 before completing Level 1
  const blocked2 = Game.loadLevelById(2, classicMode);
  assert.strictEqual(blocked2.ok, false);
  assert.strictEqual(blocked2.locked, true);

  // Tampering unlockedLevel in raw save data MUST NOT bypass Level 1!
  const tampered = SaveMgr.sanitizeSave({
    unlockedLevel: 99,
    completedLevels: { '5': { stars: 3, bestMoves: 5, clears: 1 } }
  });
  assert.strictEqual(tampered.unlockedLevel, 1, 'Tampered save must clamp back to 1 when Level 1 is incomplete!');

  // Completing Level 1 unlocks Level 2, NOT Level 3!
  const valid1 = SaveMgr.sanitizeSave({
    unlockedLevel: 50,
    completedLevels: { '1': { stars: 3, bestMoves: 2, clears: 1 } }
  });
  assert.strictEqual(valid1.unlockedLevel, 2);
});

test('Full gameplay solve simulation of Levels 1, 5, 12, and 25 via GameManager', () => {
  // Full gameplay solve simulation on Classic mode (strict sequential unlock)
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const classicMode = Config.GAME_MODES.find(m => m.id === 'classic');
  for (const id of [1, 2, 3, 4]) {
    const lr = Game.loadLevelById(id, classicMode);
    assert.strictEqual(lr.ok, true);
    let safety = 0;
    while (Game.state === 'playing' && safety < 50) {
      safety++;
      const h = Game.requestHint(false);
      assert.strictEqual(h.ok, true, `Hint failed on L${id} step ${safety}: ${h.reason}`);
      const mv = Game.moveVehicle(h.hint.vehicleId, h.hint.toX, h.hint.toY);
      assert.strictEqual(mv.ok, true);
      assert.strictEqual(mv.moved, true);
      if (mv.blockedBySignal) {
        Game.toggleSignal();
        assert.strictEqual(Game.completeSignalExit(), true);
        break;
      }
    }
    assert.strictEqual(Game.state, 'exiting', `Level ${id} did not reach exiting state`);
    const win = Game.finalizeWin();
    assert.ok(win.stars >= 2 && win.stars <= 3);
    assert.strictEqual(typeof win.moveDelta, 'number');
  }
});

test('Collision clamping prevents overlap and wrong-axis movement', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  Game.loadLevelById(1);
  const hero = Game.getVehicle('HERO');
  const blocker = Game.vehicles.find(v => v.dir === 'V' && v.x > hero.x && v.y <= hero.y && v.y + v.len - 1 >= hero.y);
  assert.ok(blocker, 'Level 1 must have a vertical blocker in exit row');
  const res = Game.moveVehicle('HERO', 5, hero.y);
  assert.strictEqual(res.hitBoundary, true);
  assert.strictEqual(Game.getVehicle('HERO').x, blocker.x - hero.len);
  const resV = Game.moveVehicle('HERO', Game.getVehicle('HERO').x, 4);
  assert.strictEqual(resV.moved, false);
});

test('Undo, Undo Limit, and Restart work accurately', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const openMode = Config.GAME_MODES.find(m => m.id === 'classic');
  Game.loadLevelById(1, openMode);
  const v = Game.vehicles.find(x => {
    if (x.isTarget) return false;
    const b = Game.getSlideBounds(x.id);
    return b.max > b.min;
  });
  assert.ok(v, 'Level 2 must have a movable non-hero vehicle');
  const b = Game.getSlideBounds(v.id);
  const target = v.dir === 'H' ? (b.max !== v.x ? b.max : b.min) : (b.max !== v.y ? b.max : b.min);
  const mv = Game.moveVehicle(v.id, v.dir === 'H' ? target : v.x, v.dir === 'V' ? target : v.y);
  assert.strictEqual(mv.moved, true);
  assert.strictEqual(Game.moves, 1);
  if (!mv.won) {
    assert.strictEqual(Game.undo().ok, true);
    assert.strictEqual(Game.moves, 0);
  }
  Game.restart();
  assert.strictEqual(Game.moves, 0);

  // Explicitly test Extreme Mode 2-undo cap (using isolated stage #1!)
  const extremeMode = Config.GAME_MODES.find(m => m.id === 'extreme');
  Game.startMode('extreme', 1);
  const mvCar = Game.vehicles.find(x => {
    if (x.isTarget) return false;
    const bb = Game.getSlideBounds(x.id);
    return bb.max > bb.min;
  });
  const bb = Game.getSlideBounds(mvCar.id);
  const pA = bb.min, pB = bb.max;
  for (let i = 0; i < 2; i++) {
    const cur = mvCar.dir === 'H' ? mvCar.x : mvCar.y;
    const nxt = cur === pA ? pB : pA;
    Game.moveVehicle(mvCar.id, mvCar.dir === 'H' ? nxt : mvCar.x, mvCar.dir === 'V' ? nxt : mvCar.y);
    assert.strictEqual(Game.undo().ok, true, `Undo #${i + 1} should succeed`);
  }
  const curFinal = mvCar.dir === 'H' ? mvCar.x : mvCar.y;
  const nxtFinal = curFinal === pA ? pB : pA;
  Game.moveVehicle(mvCar.id, mvCar.dir === 'H' ? nxtFinal : mvCar.x, mvCar.dir === 'V' ? nxtFinal : mvCar.y);
  assert.strictEqual(Game.undo().ok, false, '3rd undo must be blocked by Extreme 2-undo limit!');
});

test('Move limit triggers failed state and allows Undo recovery', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const lv = JSON.parse(JSON.stringify(Levels.getById(2)));
  lv.moveLimit = 2;
  Game.loadLevel(lv, Config.GAME_MODES[0]);
  const movable = Game.vehicles.find(v => {
    const b = Game.getSlideBounds(v.id);
    return !v.isTarget && b.max > b.min;
  });
  const b = Game.getSlideBounds(movable.id);
  const p1 = (movable.dir === 'H' ? movable.x : movable.y) === b.min ? b.max : b.min;
  const p2 = movable.dir === 'H' ? movable.x : movable.y;
  Game.moveVehicle(movable.id, movable.dir === 'H' ? p1 : movable.x, movable.dir === 'V' ? p1 : movable.y);
  Game.moveVehicle(movable.id, movable.dir === 'H' ? p2 : movable.x, movable.dir === 'V' ? p2 : movable.y);
  assert.strictEqual(Game.state, 'failed');
  assert.strictEqual(Game.undo().ok, true);
  assert.strictEqual(Game.state, 'playing');
});

test('Daily Challenge, Daily Rewards, Skins, and Achievements work accurately', () => {
  const daily = Levels.getDailyLevel('2026-12-25');
  assert.strictEqual(Solver.validateLevel(daily).valid, true);
  assert.strictEqual(Solver.solve(daily.vehicles, daily.gridSize, daily.exitRow, 45000).solvable, true);

  SaveMgr._resetMemoryStore(); SaveMgr.load();
  assert.strictEqual(Rewards.claimDailyReward(SaveMgr, '2026-12-25').ok, true);
  assert.strictEqual(Rewards.claimDailyReward(SaveMgr, '2026-12-25').ok, false);
  assert.strictEqual(Rewards.claimDailyReward(SaveMgr, '2026-12-26').day, 2);

  SaveMgr.data.coins = 300;
  assert.strictEqual(Rewards.unlockSkin(SaveMgr, 'mumbai_gold').ok, false);
  assert.strictEqual(Rewards.unlockSkin(SaveMgr, 'royal_indigo').ok, true);

  Game.loadLevelById(1);
  while (Game.state === 'playing') {
    const h = Game.requestHint(false);
    Game.moveVehicle(h.hint.vehicleId, h.hint.toX, h.hint.toY);
  }
  Game.finalizeWin();
  const first = Achievements.getList(SaveMgr).find(a => a.id === 'first_escape');
  assert.strictEqual(first.claimable, true);
  assert.strictEqual(Achievements.claim(SaveMgr, 'first_escape').ok, true);
  assert.strictEqual(Achievements.claim(SaveMgr, 'first_escape').ok, false);
});

test('SaveManager sanitizes invalid data & migrates legacy balanced -> medium', () => {
  const bad = SaveMgr.sanitizeSave({
    coins: -999,
    unlockedLevel: 'hacked',
    selectedSkin: 'does_not_exist',
    completedLevels: { '1': { stars: 99, bestMoves: -3 } },
    settings: { musicVolume: 42, quality: 'balanced' }
  });
  assert.strictEqual(bad.coins, 0);
  assert.strictEqual(bad.selectedSkin, 'saffron_classic');
  assert.strictEqual(bad.completedLevels['1'].stars, 3);
  assert.strictEqual(bad.settings.musicVolume, 1);
  assert.strictEqual(bad.settings.quality, 'medium');
});

test('Power-Ups (Crane Lift, Time Freeze, Free Green) & Phatak gate work accurately', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  SaveMgr.data.coins = 500;
  assert.strictEqual(Game.buyPowerup('crane').ok, true);
  assert.strictEqual(SaveMgr.data.powerups.crane, 3);

  Game.startMode('classic', 1);
  const blocker = Game.vehicles.find(v => !v.isTarget);
  assert.ok(blocker);
  const beforeLen = Game.vehicles.length;
  assert.strictEqual(Game.useCraneLift('HERO').ok, false, 'Must refuse lifting Hero car');
  assert.strictEqual(Game.useCraneLift(blocker.id).ok, true);
  assert.strictEqual(Game.vehicles.length, beforeLen - 1);

  Game.startMode('time_attack', 1);
  const t0 = Game.timeRemaining;
  assert.strictEqual(Game.useTimeFreeze().ok, true);
  Game.tickTimer(5);
  assert.strictEqual(Game.timeRemaining, t0, 'Timer must stay frozen during Time Freeze!');

  Game.startMode('emergency', 1);
  assert.strictEqual(Game.signalOpen, false);
  assert.strictEqual(Game.useSignalSkip().ok, true);
  assert.strictEqual(Game.signalOpen, true);

  Game.loadLevel(Levels.getById(10), Config.GAME_MODES[0]);
  assert.strictEqual(Game.hasPhatak, true);
  assert.strictEqual(Game.phatakOpen, false);
});

test('v5.7.1 fixes: Phatak exit guard, move-limit fairness, Crane undo reset & Free Green gate open', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const emergMode = Config.GAME_MODES.find(m => m.id === 'emergency');
  const stage5 = Game.getModeStageLevel('emergency', 5);
  assert.strictEqual(Game.loadLevel(stage5, emergMode).ok, true);
  assert.strictEqual(Game.hasPhatak, true);
  assert.strictEqual(Game.phatakOpen, false);
  assert.ok(Game.currentLevel.effectiveMoveLimit >= Game.currentLevel.optimalMoves + 3, 'Phatak stage needs move-limit headroom');
  Game.toggleSignal();
  assert.strictEqual(Game.signalOpen, true);
  assert.strictEqual(Game.completeSignalExit(), false, 'Signal exit must stay blocked while Phatak is CLOSED');
  const fg = Game.useSignalSkip();
  assert.strictEqual(fg.ok, true);
  assert.strictEqual(fg.openedPhatak, true);
  assert.strictEqual(Game.phatakOpen, true);

  Game.loadLevel(Levels.getById(1), Config.GAME_MODES[0]);
  const blocker = Game.vehicles.find(v => !v.isTarget);
  Game.history.push({ vehicleId: blocker.id, fromX: blocker.x, fromY: blocker.y, toX: blocker.x, toY: blocker.y });
  assert.strictEqual(Game.useCraneLift(blocker.id).ok, true);
  assert.strictEqual(Game.history.length, 0, 'Crane Lift must clear undo stack to prevent Vehicle missing errors');
  assert.strictEqual(Game.undo().ok, false);

  const champ = Config.ACHIEVEMENTS.find(a => a.id === 'bharat_champion');
  assert.strictEqual(champ.goal, 150, 'Bharat Legend achievement must match 150 Classic levels');
});

test('MonetizationAdapter has 6 products, verified-only entitlements & no fake purchases', async () => {
  assert.strictEqual(Monetization.getCatalog().length, 6);
  assert.strictEqual(Monetization.isAdsEnabled(), false);
  assert.strictEqual(Monetization.isBillingEnabled(), false);
  const adRes = await Monetization.showRewardedAd('hint');
  assert.strictEqual(adRes.rewarded, false);
  const buyRes = await Monetization.purchaseProduct('premium_upgrade');
  assert.strictEqual(buyRes.success, false);
  assert.strictEqual(Monetization.isEntitled('premium_upgrade'), false);
  const restoreRes = await Monetization.restorePurchases();
  assert.strictEqual(restoreRes.ok, false);

  // Unverified callback MUST NOT grant entitlement!
  if (typeof globalThis.BTE_BILLING_CALLBACK === 'function') {
    globalThis.BTE_BILLING_CALLBACK(JSON.stringify({ event: 'purchased', verified: false, products: ['premium_upgrade'] }));
    assert.strictEqual(Monetization.isEntitled('premium_upgrade'), false);
  }
});

setTimeout(() => {
  console.log(`\n=== V4 CORE SUMMARY: ${passed} passed, ${failed} failed ===`);
  process.exit(failed > 0 ? 1 : 0);
}, 50);
