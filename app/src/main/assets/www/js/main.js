/* Bharat Traffic Escape - Application Bootstrap & Lifecycle Controller */
(function () {
  'use strict';

  function initApp() {
    // 1. Load & validate local save data
    SaveManager.load();
    if (SaveManager.recoveredFromBackup) {
      setTimeout(function () { UIManager.toast('Progress recovered from local backup.'); }, 1400);
    }

    // 2. Init Audio, Telemetry, Localization & UI
    if (window.LocalTelemetry) LocalTelemetry.init();
    if (window.I18n) I18n.setLang(SaveManager.data.settings.language || 'en');
    AudioManager.init(SaveManager.data.settings);
    UIManager.init();

    // 3. Animate splash bar smoothly while booting 3D WebGL scene
    var fill = document.getElementById('splash-fill');
    if (fill) fill.style.width = '40%';

    var container = document.getElementById('scene-container');
    try {
      Scene3D.init(container, {
        canInteract: function () { return GameManager.state === 'playing'; },
        getSlideBounds: function (vid) { return GameManager.getSlideBounds(vid); },
        onTick: function (dt) {
          if (GameManager.state === 'playing' && GameManager.activeMode && GameManager.activeMode.timeSec > 0) {
            var expired = GameManager.tickTimer(dt);
            UIManager.updateTimerDisplay(GameManager.timeRemaining);
            if (expired) {
              AudioManager.play('fail');
              UIManager.renderFail();
            }
          }
        },
        onGrab: function () {
          AudioManager.unlock();
          AudioManager.play('grab');
        },
        onBump: function (vid) {
          AudioManager.play('bump');
          Scene3D.triggerBump(vid);
        },
        onMoveCommit: function (vid, toX, toY) {
          var res = GameManager.moveVehicle(vid, toX, toY);
          Scene3D.syncVehicles(GameManager.vehicles);
          if (!res.ok) return;
          if (res.locked) {
            AudioManager.play('bump');
            Scene3D.triggerBump(vid);
            UIManager.toast(res.reason, 2200);
            return;
          }
          if (res.moved) {
            Scene3D.clearHint();
            AudioManager.play('engine');
            AudioManager.play('snap');
            if (res.unlocked) { AudioManager.play('unlock'); UIManager.toast('Vehicle UNLOCKED!', 1800); }
          } else if (res.hitBoundary) {
            AudioManager.play('brake');
            AudioManager.play('bump');
            Scene3D.triggerBump(vid);
          }
          if (res.blockedBySignal) {
            AudioManager.play('bump');
            UIManager.toast('Signal is RED! Tap Signal button to switch GREEN.', 2600);
          } else if (res.won) {
            AudioManager.play('horn');
            AudioManager.play('exit');
            Scene3D.triggerExitSequence(function () {
              var winData = GameManager.finalizeWin();
              AudioManager.play('win');
              UIManager.renderWin(winData);
            });
          } else if (res.failed) {
            AudioManager.play('fail');
            UIManager.renderFail();
          }
          UIManager.renderHUD();
        }
      }, SaveManager.data.settings.quality);
      if (Scene3D.setMotionPrefs) Scene3D.setMotionPrefs(SaveManager.data.settings.reduceMotion, SaveManager.data.settings.batterySaver);

      // Load Level 1 as live hero diorama behind Main Menu
      var lv1 = LevelData.getById(1);
      var skin = GameConfig.SKINS.find(function (s) { return s.id === SaveManager.data.selectedSkin; }) || GameConfig.SKINS[0];
      Scene3D.loadBoard(lv1, lv1.vehicles, skin);
      if (fill) fill.style.width = '100%';
    } catch (err) {
      console.error('3D scene init error:', err);
      UIManager.toast('WebGL error: Try Low quality in Settings.', 4000);
    }

    // 4. Transition smoothly from Splash Screen to Main Menu
    setTimeout(function () {
      UIManager.showScreen('menu');
      // Gentle throttled OTA check (max once every 12h inside native UpdateManager)
      if (window.UpdateClient && window.AndroidBridge && typeof window.AndroidBridge.checkForUpdates === 'function') {
        setTimeout(function () { UpdateClient.checkForUpdates(false); }, 2500);
      }
    }, 950);
  }

  // Android Native Lifecycle Hooks
  window.BTE_LIFECYCLE = {
    onPause: function () {
      if (window.AudioManager) AudioManager.setSystemPaused(true);
      if (window.Scene3D) Scene3D.setPaused(true);
      if (window.GameManager && GameManager.state === 'playing') {
        GameManager.pause();
        if (window.UIManager && UIManager.currentScreen === 'gameplay') {
          UIManager.showScreen('pause');
        }
      }
      if (window.SaveManager) SaveManager.save();
      if (window.LocalTelemetry) LocalTelemetry.flushPlaytime();
    },
    onResume: function () {
      if (window.AudioManager) AudioManager.setSystemPaused(false);
      if (window.Scene3D) Scene3D.setPaused(false);
    },
    onBackPressed: function () {
      if (window.UIManager) return UIManager.handleBack();
      return false;
    }
  };

  // Browser visibility fallback
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) window.BTE_LIFECYCLE.onPause();
    else window.BTE_LIFECYCLE.onResume();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
