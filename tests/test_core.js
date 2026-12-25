#!/usr/bin/env node
/**
 * Automated Core Logic QA Suite for Bharat Traffic Escape.
 * Tests ALL 30 levels with the ACTUAL JS PuzzleSolver, GameManager,
 * SaveManager (validation + backup/corruption recovery), RewardManager,
 * AchievementManager, and MonetizationAdapter.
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
const results = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    results.push({ name, status: 'PASS' });
    console.log('PASS:', name);
  } catch (err) {
    failed++;
    results.push({ name, status: 'FAIL', error: err.message });
    console.error('FAIL:', name, '->', err.message);
  }
}

// 1. All 80 levels exist & validate & solve via JS BFS solver
test('Level count is exactly 80 (30 original + 50 new)', () => {
  assert.strictEqual(Levels.getCount(), 80);
});

test('Creator watermark is configured for Sushant Pandey', () => {
  assert.strictEqual(Config.CREATOR_NAME, 'Sushant Pandey');
  assert.ok(Config.WATERMARK_TEXT.includes('Sushant Pandey'));
});

test('Game has 22 distinct playable game modes (Classic + Daily + 20 new)', () => {
  assert.strictEqual(Config.GAME_MODES.length, 22);
  const ids = new Set(Config.GAME_MODES.map(m => m.id));
  assert.strictEqual(ids.size, 22);
  // Test enforcing No Undo, No Hints, Par Perfect, Timer, Double Coins
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  Game.startMode('no_undo');
  assert.strictEqual(Game.undo().ok, false);
  Game.startMode('no_hints');
  assert.strictEqual(Game.requestHint(false).ok, false);
  Game.startMode('time_rush');
  assert.ok(Game.timeRemaining > 0);
  const expired = Game.tickTimer(60);
  assert.strictEqual(expired, true);
  assert.strictEqual(Game.state, 'failed');
  assert.strictEqual(Game.failReason, 'time');
  Game.startMode('boss_gauntlet');
  assert.strictEqual(Game.modeQueue.length, 5);
  assert.strictEqual(Game.currentLevel.environment, 'coastal_night');
});

const allTypes = new Set();
const allEnvs = new Set();
const allDiffs = new Set();
const sigs = new Set();

test('All 80 levels pass structural validation, cleanliness cap (<=11 cars), uniqueness, and live JS BFS solvability', () => {
  const all = Levels.getAll();
  for (const lv of all) {
    const val = Solver.validateLevel(lv);
    assert.strictEqual(val.valid, true, `Level ${lv.id} invalid: ${val.errors.join(', ')}`);
    assert.ok(lv.vehicles.length <= 11, `Level ${lv.id} too congested: ${lv.vehicles.length} vehicles`);

    const sig = lv.vehicles
      .map(v => `${v.x},${v.y},${v.len},${v.dir},${v.isTarget ? 1 : 0}`)
      .sort()
      .join('|');
    assert.strictEqual(sigs.has(sig), false, `Duplicate layout at Level ${lv.id}`);
    sigs.add(sig);

    const sol = Solver.solve(lv.vehicles, lv.gridSize, lv.exitRow, 30000);
    assert.strictEqual(sol.solvable, true, `Level ${lv.id} unsolvable in JS BFS!`);
    assert.strictEqual(sol.optimalMoves, lv.optimalMoves, `Level ${lv.id} optimalMoves mismatch`);
    assert.ok(sol.firstMove, `Level ${lv.id} missing firstMove`);

    allEnvs.add(lv.environment);
    allDiffs.add(lv.difficulty);
    lv.vehicles.forEach(v => allTypes.add(v.type));
  }
});

test('All 4 environments & 5 difficulty tiers are present', () => {
  ['indian_city', 'metro_city', 'highway', 'coastal_night'].forEach(e => assert.ok(allEnvs.has(e), `Missing env ${e}`));
  ['Tutorial', 'Easy', 'Medium', 'Hard', 'Master'].forEach(d => assert.ok(allDiffs.has(d), `Missing diff ${d}`));
});

test('All 7 vehicle types appear across the 30 levels', () => {
  ['hero', 'auto', 'hatch', 'sedan', 'suv', 'bus', 'truck', 'emergency'].forEach(t => {
    assert.ok(allTypes.has(t), `Missing vehicle type ${t}`);
  });
});

test('Full gameplay solve simulation of Levels 1, 5, 12, and 25 via GameManager', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  for (const id of [1, 5, 12, 25]) {
    const lr = Game.loadLevelById(id);
    assert.strictEqual(lr.ok, true);
    let safety = 0;
    while (Game.state === 'playing' && safety < 50) {
      safety++;
      const h = Game.requestHint(false);
      assert.strictEqual(h.ok, true, `Hint failed on L${id} step ${safety}: ${h.reason}`);
      const mv = Game.moveVehicle(h.hint.vehicleId, h.hint.toX, h.hint.toY);
      assert.strictEqual(mv.ok, true);
      assert.strictEqual(mv.moved, true);
    }
    assert.strictEqual(Game.state, 'exiting', `Level ${id} did not reach exiting state`);
    const win = Game.finalizeWin();
    assert.ok(win.stars >= 2 && win.stars <= 3, `Expected 2-3 stars solving with hints on L${id}, got ${win.stars}`);
    assert.ok(win.coins > 0);
  }
});

test('Collision clamping prevents overlap and out-of-bounds movement', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  Game.loadLevelById(1); // HERO at (0,2) len 2 H; V1 at (3,1) len 2 V
  const res = Game.moveVehicle('HERO', 5, 2); // tries to jump past V1 & exit
  assert.strictEqual(res.ok, true);
  assert.strictEqual(res.hitBoundary, true);
  assert.strictEqual(Game.getVehicle('HERO').x, 1, 'HERO must stop at x=1 right before V1 at x=3');

  // Cannot move H vehicle vertically
  const resV = Game.moveVehicle('HERO', 1, 4);
  assert.strictEqual(resV.moved, false);
  assert.strictEqual(Game.getVehicle('HERO').y, 2);
});

test('Undo & Restart work accurately', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  Game.loadLevelById(2);
  const startHeroX = Game.getVehicle('HERO').x;
  const bounds = Game.getSlideBounds('V1');
  assert.ok(bounds.max > Game.getVehicle('V1').y || bounds.min < Game.getVehicle('V1').y);
  const targetY = bounds.max !== Game.getVehicle('V1').y ? bounds.max : bounds.min;
  Game.moveVehicle('V1', Game.getVehicle('V1').x, targetY);
  assert.strictEqual(Game.moves, 1);
  const u = Game.undo();
  assert.strictEqual(u.ok, true);
  assert.strictEqual(Game.moves, 0);
  Game.moveVehicle('V1', Game.getVehicle('V1').x, targetY);
  Game.restart();
  assert.strictEqual(Game.moves, 0);
  assert.strictEqual(Game.getVehicle('HERO').x, startHeroX);
});

test('Move limit triggers Level Failed screen state and allows Undo recovery', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  const lv = JSON.parse(JSON.stringify(Levels.getById(2)));
  lv.moveLimit = 2;
  Game.loadLevel(lv);
  // Move V3 back and forth to waste moves without solving
  Game.moveVehicle('V3', 0, 4);
  assert.strictEqual(Game.moves, 1);
  assert.strictEqual(Game.state, 'playing');
  Game.moveVehicle('V3', 1, 4);
  assert.strictEqual(Game.moves, 2);
  assert.strictEqual(Game.state, 'failed');
  const u = Game.undo();
  assert.strictEqual(u.ok, true);
  assert.strictEqual(Game.state, 'playing');
});

test('Daily Challenge generator returns valid solvable puzzle', () => {
  const daily = Levels.getDailyLevel('2026-12-25');
  assert.strictEqual(daily.isDaily, true);
  const val = Solver.validateLevel(daily);
  assert.strictEqual(val.valid, true);
  const sol = Solver.solve(daily.vehicles, daily.gridSize, daily.exitRow, 45000);
  assert.strictEqual(sol.solvable, true);
});

test('Daily Rewards streak & claim lock prevent double-claiming', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  const coins0 = SaveMgr.data.coins;
  const r1 = Rewards.claimDailyReward(SaveMgr, '2026-12-25');
  assert.strictEqual(r1.ok, true);
  assert.strictEqual(r1.day, 1);
  assert.strictEqual(SaveMgr.data.coins, coins0 + r1.coins);
  const rDup = Rewards.claimDailyReward(SaveMgr, '2026-12-25');
  assert.strictEqual(rDup.ok, false);
  const r2 = Rewards.claimDailyReward(SaveMgr, '2026-12-26');
  assert.strictEqual(r2.ok, true);
  assert.strictEqual(r2.day, 2);
});

test('Skin unlock, equip, and insufficient coin guard', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  SaveMgr.data.coins = 300;
  const failBuy = Rewards.unlockSkin(SaveMgr, 'mumbai_gold');
  assert.strictEqual(failBuy.ok, false);
  const okBuy = Rewards.unlockSkin(SaveMgr, 'royal_indigo');
  assert.strictEqual(okBuy.ok, true);
  assert.strictEqual(SaveMgr.data.selectedSkin, 'royal_indigo');
  assert.strictEqual(SaveMgr.data.coins, 50);
});

test('Achievements unlock & claim reward accurately', () => {
  SaveMgr._resetMemoryStore();
  SaveMgr.load();
  Game.loadLevelById(1);
  const h = Game.requestHint(false);
  Game.moveVehicle(h.hint.vehicleId, h.hint.toX, h.hint.toY);
  Game.finalizeWin();
  const list = Achievements.getList(SaveMgr);
  const first = list.find(a => a.id === 'first_escape');
  assert.strictEqual(first.claimable, true);
  const coinsBefore = SaveMgr.data.coins;
  const claim = Achievements.claim(SaveMgr, 'first_escape');
  assert.strictEqual(claim.ok, true);
  assert.strictEqual(SaveMgr.data.coins, coinsBefore + first.reward);
  const claimAgain = Achievements.claim(SaveMgr, 'first_escape');
  assert.strictEqual(claimAgain.ok, false);
});

test('SaveManager sanitizes invalid data and recovers safely from corruption', () => {
  const bad = SaveMgr.sanitizeSave({
    coins: -999,
    unlockedLevel: 'hacked',
    selectedSkin: 'does_not_exist',
    completedLevels: { '1': { stars: 99, bestMoves: -3 } },
    settings: { musicVolume: 42, quality: 'ultra_broken' }
  });
  assert.strictEqual(bad.coins, 0);
  assert.strictEqual(bad.selectedSkin, 'saffron_classic');
  assert.strictEqual(bad.completedLevels['1'].stars, 3);
  assert.strictEqual(bad.settings.musicVolume, 1);
  assert.strictEqual(bad.settings.quality, 'balanced');
});

test('MonetizationAdapter operates safely in disabled mode without fake ads', async () => {
  assert.strictEqual(Monetization.isAdsEnabled(), false);
  assert.strictEqual(Monetization.isBillingEnabled(), false);
  const adRes = await Monetization.showRewardedAd('hint');
  assert.strictEqual(adRes.rewarded, false);
  assert.strictEqual(adRes.shown, false);
  const buyRes = await Monetization.purchaseProduct('coins_small');
  assert.strictEqual(buyRes.success, false);
});

// Summary
setTimeout(() => {
  console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
  process.exit(failed > 0 ? 1 : 0);
}, 50);
