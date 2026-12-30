/* Bharat Traffic Escape - OTA Update Manifest Validator & Native Bridge Wrapper */
(function (root) {
  'use strict';

  var EXPECTED_PACKAGE = 'com.bharattrafficescape.game';
  var ALLOWED_HOSTS = [
    'github.com',
    'api.github.com',
    'raw.githubusercontent.com',
    'objects.githubusercontent.com',
    'release-assets.githubusercontent.com'
  ];

  function isAllowedHttpsUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl.startsWith('https://')) return false;
    try {
      var u = new URL(rawUrl);
      return u.protocol === 'https:' && ALLOWED_HOSTS.indexOf(u.hostname.toLowerCase()) !== -1;
    } catch (e) {
      return false;
    }
  }

  function validateManifest(m) {
    if (!m || typeof m !== 'object' || Array.isArray(m)) {
      return { valid: false, error: 'Manifest must be a JSON object.' };
    }
    if (m.packageName !== EXPECTED_PACKAGE) {
      return { valid: false, error: 'Package identity mismatch.' };
    }
    if (!Number.isInteger(m.versionCode) || m.versionCode < 1) {
      return { valid: false, error: 'Invalid versionCode.' };
    }
    if (typeof m.versionName !== 'string' || !/^\d+\.\d+\.\d+$/.test(m.versionName)) {
      return { valid: false, error: 'Invalid versionName.' };
    }
    if (typeof m.title !== 'string' || m.title.trim().length === 0) {
      return { valid: false, error: 'Missing release title.' };
    }
    if (!isAllowedHttpsUrl(m.apkUrl) || !m.apkUrl.toLowerCase().endsWith('.apk')) {
      return { valid: false, error: 'Untrusted or non-HTTPS APK URL.' };
    }
    if (!Number.isInteger(m.apkSize) || m.apkSize < 100000 || m.apkSize > 209715200) {
      return { valid: false, error: 'Invalid APK file size.' };
    }
    if (typeof m.sha256 !== 'string' || !/^[a-fA-F0-9]{64}$/.test(m.sha256)) {
      return { valid: false, error: 'Invalid SHA-256 checksum.' };
    }
    if (typeof m.mandatory !== 'boolean') {
      return { valid: false, error: 'Invalid mandatory flag.' };
    }
    return { valid: true, error: null };
  }

  function isNewerVersion(installedCode, manifest) {
    var val = validateManifest(manifest);
    if (!val.valid) return { updateAvailable: false, mandatory: false, error: val.error };
    var newer = manifest.versionCode > Number(installedCode || 0);
    var minSupported = Number.isInteger(manifest.minSupportedVersionCode) ? manifest.minSupportedVersionCode : 1;
    var forced = newer && (manifest.mandatory || Number(installedCode || 0) < minSupported);
    return { updateAvailable: newer, mandatory: forced, error: null };
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 KB';
    var mb = bytes / (1024 * 1024);
    if (mb >= 1) return mb.toFixed(1) + ' MB';
    return Math.round(bytes / 1024) + ' KB';
  }

  function hasNativeUpdater() {
    return typeof window !== 'undefined' && window.AndroidBridge &&
      typeof window.AndroidBridge.checkForUpdates === 'function';
  }

  var UpdateClient = {
    EXPECTED_PACKAGE: EXPECTED_PACKAGE,
    ALLOWED_HOSTS: ALLOWED_HOSTS,
    isAllowedHttpsUrl: isAllowedHttpsUrl,
    validateManifest: validateManifest,
    isNewerVersion: isNewerVersion,
    formatBytes: formatBytes,
    latestManifest: null,
    onEvent: null,

    checkForUpdates: function (manual) {
      if (!hasNativeUpdater()) {
        if (this.onEvent) {
          this.onEvent({
            event: 'error',
            code: 'web_preview',
            message: 'In-game OTA updates run on installed Android APK builds.'
          });
        }
        return;
      }
      window.AndroidBridge.checkForUpdates(!!manual);
    },

    downloadUpdate: function (manifest) {
      if (!hasNativeUpdater()) return;
      var val = validateManifest(manifest);
      if (!val.valid) {
        if (this.onEvent) this.onEvent({ event: 'error', code: 'invalid_manifest', message: val.error });
        return;
      }
      window.AndroidBridge.downloadUpdate(
        manifest.apkUrl,
        manifest.apkSize,
        manifest.sha256,
        manifest.versionCode
      );
    },

    cancelDownload: function () {
      if (hasNativeUpdater() && typeof window.AndroidBridge.cancelUpdateDownload === 'function') {
        window.AndroidBridge.cancelUpdateDownload();
      }
    },

    installUpdate: function () {
      if (hasNativeUpdater() && typeof window.AndroidBridge.installUpdate === 'function') {
        window.AndroidBridge.installUpdate();
      }
    },

    getInstalledVersion: function () {
      if (typeof window !== 'undefined' && window.AndroidBridge &&
          typeof window.AndroidBridge.getAppVersion === 'function') {
        return window.AndroidBridge.getAppVersion();
      }
      return (typeof GameConfig !== 'undefined' && GameConfig.APP_VERSION) || '6.1.0';
    }
  };

  if (typeof window !== 'undefined') {
    window.BTE_OTA_CALLBACK = function (rawJson) {
      try {
        var evt = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
        if (evt && evt.event === 'update_available') UpdateClient.latestManifest = evt;
        if (typeof UpdateClient.onEvent === 'function') UpdateClient.onEvent(evt);
      } catch (e) { /* ignore malformed bridge event */ }
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = UpdateClient;
  else root.UpdateClient = UpdateClient;
})(typeof window !== 'undefined' ? window : globalThis);
