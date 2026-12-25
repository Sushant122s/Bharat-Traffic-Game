#!/usr/bin/env node
/**
 * Automated Unit Tests for Hardened OTA Update Manifest & Security Rules.
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const Updater = require(path.join(__dirname, '..', 'app', 'src', 'main', 'assets', 'www', 'js', 'updater.js'));
const latestPath = path.join(__dirname, '..', 'releases', 'latest.json');
const latestManifest = JSON.parse(fs.readFileSync(latestPath, 'utf8'));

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

test('Repository releases/latest.json conforms to strict validator', () => {
  const res = Updater.validateManifest(latestManifest);
  assert.strictEqual(res.valid, true, res.error || '');
});

test('Rejects non-HTTPS URLs and untrusted domains', () => {
  assert.strictEqual(Updater.isAllowedHttpsUrl('http://github.com/Sushant122s/Bharat-Traffic-Game/releases/download/v2.0.0/a.apk'), false);
  assert.strictEqual(Updater.isAllowedHttpsUrl('https://evil.example.com/a.apk'), false);
  assert.strictEqual(Updater.isAllowedHttpsUrl('https://github.com.evil.com/a.apk'), false);
  assert.strictEqual(Updater.isAllowedHttpsUrl('https://github.com/Sushant122s/Bharat-Traffic-Game/releases/download/v2.0.0/bharat.apk'), true);
});

test('Rejects wrong package identity', () => {
  const bad = Object.assign({}, latestManifest, { packageName: 'com.fake.app' });
  assert.strictEqual(Updater.validateManifest(bad).valid, false);
});

test('Rejects invalid SHA-256 checksums', () => {
  const bad = Object.assign({}, latestManifest, { sha256: 'not-a-valid-sha' });
  assert.strictEqual(Updater.validateManifest(bad).valid, false);
});

test('Rejects non-APK download URLs', () => {
  const bad = Object.assign({}, latestManifest, { apkUrl: 'https://github.com/Sushant122s/Bharat-Traffic-Game/releases/download/v2.0.0/malware.sh' });
  assert.strictEqual(Updater.validateManifest(bad).valid, false);
});

test('Detects no update when installed versionCode >= manifest versionCode', () => {
  assert.strictEqual(Updater.isNewerVersion(latestManifest.versionCode, latestManifest).updateAvailable, false);
  assert.strictEqual(Updater.isNewerVersion(latestManifest.versionCode + 2, latestManifest).updateAvailable, false);
});

test('Detects optional update when newer versionCode available', () => {
  const r = Updater.isNewerVersion(Math.max(1, latestManifest.versionCode - 1), latestManifest);
  assert.strictEqual(r.updateAvailable, true);
  assert.strictEqual(r.mandatory, false);
});

test('Detects mandatory update via flag OR minSupportedVersionCode', () => {
  const vc = latestManifest.versionCode;
  const mFlag = Object.assign({}, latestManifest, { versionCode: vc + 2, mandatory: true });
  assert.strictEqual(Updater.isNewerVersion(vc, mFlag).mandatory, true);
  const mMin = Object.assign({}, latestManifest, { versionCode: vc + 2, minSupportedVersionCode: vc + 1, mandatory: false });
  assert.strictEqual(Updater.isNewerVersion(vc, mMin).mandatory, true);
});

test('FormatBytes renders KB and MB cleanly', () => {
  assert.strictEqual(Updater.formatBytes(1031000), '1007 KB');
  assert.strictEqual(Updater.formatBytes(2 * 1024 * 1024), '2.0 MB');
  assert.strictEqual(Updater.formatBytes(51200), '50 KB');
});

test('Rejects invalid APK sizes (zero, negative, oversized)', () => {
  assert.strictEqual(Updater.validateManifest(Object.assign({}, latestManifest, { apkSize: 0 })).valid, false);
  assert.strictEqual(Updater.validateManifest(Object.assign({}, latestManifest, { apkSize: -1 })).valid, false);
  assert.strictEqual(Updater.validateManifest(Object.assign({}, latestManifest, { apkSize: 999999999 })).valid, false);
});

test('Native UpdateManager event JSON includes packageName required by JS validator', () => {
  const javaSrc = fs.readFileSync(
    path.join(__dirname, '..', 'app', 'src', 'main', 'java', 'com', 'bharattrafficescape', 'game', 'UpdateManager.java'),
    'utf8'
  );
  assert.ok(javaSrc.includes('out.put("packageName"'), 'UpdateManager.java must include packageName in update_available event JSON!');
});

console.log(`\n=== OTA SUMMARY: ${passed} passed, ${failed} failed ===`);
process.exit(failed > 0 ? 1 : 0);
