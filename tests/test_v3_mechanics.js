#!/usr/bin/env node
/**
 * Automated v3.0.0 Mechanics, Vehicles, Environments, i18n, Save Migration
 * & Play Store Manifest Isolation Test Suite.
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');
const JS = path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'js');
const Config = require(path.join(JS, 'config.js'));
const Levels = require(path.join(JS, 'levels.js'));
const Solver = require(path.join(JS, 'solver.js'));
const SaveMgr = require(path.join(JS, 'storage.js'));
const Game = require(path.join(JS, 'game.js'));
const I18n = require(path.join(JS, 'i18n.js'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try { fn(); passed++; console.log('PASS:', name); }
  catch (err) { failed++; console.error('FAIL:', name, '->', err.message); }
}

test('Exactly 18 recognizable Indian vehicle categories in catalog', () => {
  assert.strictEqual(Config.VEHICLE_CATALOG.length, 18);
  ['hatch', 'sedan', 'suv', 'premium_suv', 'ev_car', 'auto', 'e_rickshaw', 'bus', 'school_bus',
   'van', 'truck', 'mini_truck', 'tractor', 'ambulance', 'police', 'fire_engine', 'bike', 'scooter'].forEach(id => {
    assert.ok(Config.VEHICLE_CATALOG.some(v => v.id === id), `Missing vehicle ${id}`);
  });
});

test('All 8 distinct Indian environments exist in config and levels', () => {
  const envsInLevels = new Set(Levels.getAll().map(l => l.environment));
  ['indian_city', 'mumbai_city', 'delhi_city', 'highway', 'indian_village', 'rainy_city', 'coastal_night', 'festival_city'].forEach(e => {
    assert.ok(Config.ENVIRONMENTS[e], `Missing config env ${e}`);
    assert.ok(envsInLevels.has(e), `No level uses env ${e}`);
  });
});

test('Traffic Signal mechanic blocks exit while RED and opens when toggled GREEN', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const lv = Levels.getAll().find(l => l.hasSignal);
  assert.ok(lv, 'Must have at least one Traffic Signal level');
  Game.loadLevel(lv);
  assert.strictEqual(Game.signalOpen, false, 'Signal level must start RED');

  // Solve board using BFS hints while signal stays RED
  let safety = 0;
  while (safety < 40 && Game.state === 'playing') {
    safety++;
    const h = Game.requestHint(false);
    if (!h.ok) break;
    const mv = Game.moveVehicle(h.hint.vehicleId, h.hint.toX, h.hint.toY);
    if (mv.blockedBySignal) break;
  }
  assert.strictEqual(Game.state, 'playing', 'RED signal must prevent exiting!');
  const tog = Game.toggleSignal();
  assert.strictEqual(tog.signalOpen, true);
  assert.strictEqual(Solver.canTargetExit(Game.vehicles, lv.gridSize, lv.exitRow), true);
});

test('Locked vehicle mechanic refuses movement until unlocked by other slides', () => {
  SaveMgr._resetMemoryStore(); SaveMgr.load();
  const lv = Levels.getAll().find(l => !!l.lockedVehicleId);
  assert.ok(lv && lv.lockedVehicleId, 'Must have at least one locked-vehicle level');
  Game.loadLevel(lv);
  const blocked = Game.moveVehicle(lv.lockedVehicleId, 0, 0);
  assert.strictEqual(blocked.locked, true);
  assert.strictEqual(blocked.moved, false);
});

test('Backwards-compatible Save migration preserves v1/v2/v3 progress into v4 schema with strict lock', () => {
  const cl = {};
  for (let i = 1; i <= 80; i++) cl[String(i)] = { stars: 2, bestMoves: 10, clears: 1 };
  const migrated = SaveMgr.sanitizeSave({
    schemaVersion: 1,
    unlockedLevel: 24,
    coins: 777,
    completedLevels: cl,
    settings: { musicEnabled: false, quality: 'high' }
  });
  assert.strictEqual(migrated.schemaVersion, 4);
  assert.strictEqual(migrated.coins, 777);
  assert.strictEqual(migrated.unlockedLevel, 81);
  assert.strictEqual(migrated.settings.musicEnabled, false);
  assert.strictEqual(migrated.settings.language, 'en');
  assert.strictEqual(migrated.settings.reduceMotion, false);
  assert.strictEqual(migrated.settings.batterySaver, false);
  assert.ok(Array.isArray(migrated.ownedVehicles) && migrated.ownedVehicles.length >= 7);
});

test('Hindi and English localization dictionaries return valid strings', () => {
  I18n.setLang('en');
  assert.strictEqual(I18n.t('play'), 'Play Modes');
  I18n.setLang('hi');
  assert.strictEqual(I18n.t('play'), 'गेम मोड');
  assert.strictEqual(I18n.t('checkUpdates'), 'अपडेट जाँचें');
  I18n.setLang('en');
});

test('Play Store main manifest contains NO REQUEST_INSTALL_PACKAGES (isolated to direct flavor)', () => {
  const mainManifest = fs.readFileSync(path.join(BASE, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
  const directManifest = fs.readFileSync(path.join(BASE, 'app', 'src', 'direct', 'AndroidManifest.xml'), 'utf8');
  assert.strictEqual(mainManifest.includes('REQUEST_INSTALL_PACKAGES'), false, 'Main manifest must not contain REQUEST_INSTALL_PACKAGES!');
  assert.strictEqual(directManifest.includes('REQUEST_INSTALL_PACKAGES'), true, 'Direct manifest must declare REQUEST_INSTALL_PACKAGES');
});

test('Hardened WebView CSP & scroll rules verified', () => {
  const html = fs.readFileSync(path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'css', 'style.css'), 'utf8');
  const scene = fs.readFileSync(path.join(JS, 'scene3d.js'), 'utf8');
  assert.ok(html.includes('Content-Security-Policy'), 'Missing CSP meta tag');
  assert.ok(!css.match(/html,\s*body\s*\{[^}]*touch-action\s*:\s*none/), 'html/body must not have global touch-action: none');
  assert.ok(scene.includes('preserveDrawingBuffer: false'), 'preserveDrawingBuffer should be false for mobile GPU perf');
  assert.ok(scene.includes('webglcontextlost'), 'Missing WebGL context loss handler');
  assert.strictEqual(scene.includes('GRAPHICS_PRESETS.balanced'), false, 'scene3d.js must not reference removed GRAPHICS_PRESETS.balanced!');
  assert.strictEqual(html.includes('0/90'), false, 'index.html must not show stale 0/90 stars default');
  assert.strictEqual(html.includes('v2.0.0'), false, 'index.html must not show stale v2.0.0 placeholder');
  assert.strictEqual(html.includes('v1.0.0'), false, 'index.html must not show stale v1.0.0 placeholder');
  assert.ok(scene.includes('_addClearGlass') && scene.includes('_createPadlockBadge') && scene.includes('setLockState') && scene.includes('spawnRing'), 'Missing V4.1 vehicle clarity, padlock, or animation helpers');
  assert.ok(scene.includes('PMREMGenerator') && scene.includes('roughnessMap'), 'Missing V4.2 PBR reflections or asphalt roughnessMap');
  const psBilling = fs.readFileSync(path.join(BASE, 'app', 'src', 'playStore', 'java', 'com', 'bharattrafficescape', 'game', 'FlavorBillingAdapter.java'), 'utf8');
  const drBilling = fs.readFileSync(path.join(BASE, 'app', 'src', 'direct', 'java', 'com', 'bharattrafficescape', 'game', 'FlavorBillingAdapter.java'), 'utf8');
  assert.ok(psBilling.includes('BillingClient') && psBilling.includes('BILLING_VERIFY_URL'), 'Play Store flavor must include BillingClient 7 + server verification guard');
  assert.strictEqual(drBilling.includes('BillingClient'), false, 'Direct flavor must NOT include BillingClient SDK');
  // V5.0.0 real studio assets & modules
  assert.ok(fs.existsSync(path.join(JS, 'textures.js')), 'Missing js/textures.js');
  assert.ok(fs.existsSync(path.join(JS, 'telemetry.js')), 'Missing js/telemetry.js');
  assert.ok(fs.existsSync(path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'textures', 'sky_day.jpg')), 'Missing 2K sky_day.jpg');
  assert.ok(fs.existsSync(path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'textures', 'asphalt_city_albedo.png')), 'Missing PBR asphalt_city_albedo.png');
  assert.ok(fs.existsSync(path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'audio', 'bgm_highway_drive.ogg')), 'Missing stereo bgm_highway_drive.ogg');
  assert.ok(fs.existsSync(path.join(BASE, 'app', 'src', 'main', 'assets', 'www', 'audio', 'amb_rain_stereo.ogg')), 'Missing stereo amb_rain_stereo.ogg');
});

console.log(`\n=== V3 MECHANICS SUMMARY: ${passed} passed, ${failed} failed ===`);
process.exit(failed > 0 ? 1 : 0);
