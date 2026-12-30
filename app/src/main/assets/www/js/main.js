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
    var BUMP_EN = ['Horn OK Please!', 'Side do bhai!', 'Arre brake maar!', 'Oye ruko!', 'Jaldi chal yaar!', 'Beep Beep!'];
    var BUMP_HI = ['हॉर्न ओके प्लीज़!', 'साइड दो भाई!', 'अरे ब्रेक मारो!', 'ओये रुको!', 'जल्दी चलो यार!', 'बीप बीप!'];
    function isHi() { return SaveManager.data && SaveManager.data.settings && SaveManager.data.settings.language === 'hi'; }
    function pickQuip() { var arr = isHi() ? BUMP_HI : BUMP_EN; return arr[Math.floor(Math.random() * arr.length)]; }
    var comboCount = 0;
    var lastMoveAt = 0;
    var runCoins = 0, runBumps = 0, runMaxCombo = 1;
    function resetRunStats() { runCoins = 0; runBumps = 0; runMaxCombo = 1; }
    function finalizeExitRunBonus() {
      UIManager.lastRunStats = { coins: runCoins, bumps: runBumps, maxCombo: runMaxCombo };
      resetRunStats();
      var comboBonus = comboCount >= 3 ? (comboCount * 10) : 0;
      if (comboBonus > 0) {
        SaveManager.data.coins += comboBonus;
        SaveManager.data.stats.totalCoinsEarned += comboBonus;
        SaveManager.save();
      }
      comboCount = 0;
      UIManager.updateComboBadge(0);
    }
    window.BTE_RESET_RUN = function () {
      comboCount = 0;
      lastMoveAt = 0;
      resetRunStats();
      if (window.UIManager) UIManager.updateComboBadge(0);
    };
    window.BTE_FINALIZE_EXIT_RUN = finalizeExitRunBonus;
    UIManager.updateFestivalBanner();

    try {
      Scene3D.init(container, {
        canInteract: function () { return GameManager.state === 'playing'; },
        getSlideBounds: function (vid) { return GameManager.getSlideBounds(vid); },
        onMenuHonk: function () {
          AudioManager.unlock();
          AudioManager.play('horn');
          UIManager.spawnPopup(pickQuip(), Scene3D.projectVehicleTop('HERO'), 'bubble');
        },
        onCraneTarget: function (vid) {
          var cr = GameManager.useCraneLift(vid);
          if (cr.ok) {
            if (AudioManager.playCraneLift) AudioManager.playCraneLift();
            Scene3D.clearHint();
            Scene3D.setCraneArmed(false);
            Scene3D.liftVehicleWithCrane(vid);
            UIManager.spawnPopup('🏗️ LIFTED!', Scene3D.projectVehicleTop(vid), 'turbo');
            UIManager.renderHUD();
          } else {
            AudioManager.play('bump');
            UIManager.toast(cr.reason, 2000);
          }
        },
        onTick: function (dt) {
          if (GameManager.state === 'playing' && GameManager.activeMode && GameManager.activeMode.timeSec > 0) {
            var expired = GameManager.tickTimer(dt);
            UIManager.updateTimerDisplay(GameManager.timeRemaining);
            if (expired) {
              window.BTE_RESET_RUN();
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
          runBumps++;
          AudioManager.play('bump');
          Scene3D.triggerBump(vid);
          UIManager.spawnPopup(pickQuip(), Scene3D.projectVehicleTop(vid), 'bubble');
        },
        onMoveCommit: function (vid, toX, toY) {
          var res = GameManager.moveVehicle(vid, toX, toY);
          Scene3D.syncVehicles(GameManager.vehicles);
          if (!res.ok) return;
          if (res.locked) {
            AudioManager.play('bump');
            Scene3D.triggerBump(vid);
            UIManager.spawnPopup('🔒 LOCKED!', Scene3D.projectVehicleTop(vid), 'bubble');
            UIManager.toast(res.reason, 2200);
            return;
          }
          if (res.moved) {
            Scene3D.clearHint();
            Scene3D.triggerSnapBounce(vid);
            AudioManager.play('engine');
            AudioManager.play('snap');

            // Live 3D Collectible Road Coins pickup (2X in Fever Mode x4+!)
            if (Scene3D.checkCoinPickup) {
              Scene3D.checkCoinPickup(GameManager.vehicles, function (pt, amt) {
                var isFever = comboCount >= 4;
                var earn = isFever ? amt * 2 : amt;
                runCoins++;
                SaveManager.data.coins += earn;
                SaveManager.data.stats.totalCoinsEarned += earn;
                SaveManager.save();
                AudioManager.play('coin');
                UIManager.spawnPopup((isFever ? '⚡ 2X +' : '+') + earn + ' ₹', pt, isFever ? 'turbo' : 'coin');
              });
            }

            // Live Rush Combo Streak + Rising Musical Pitch Chime + Fever 2x Mode!
            var nowMs = Date.now();
            if (nowMs - lastMoveAt < 4800) comboCount = Math.min(8, comboCount + 1);
            else comboCount = 1;
            lastMoveAt = nowMs;
            if (comboCount > runMaxCombo) runMaxCombo = comboCount;
            UIManager.updateComboBadge(comboCount);
            if (AudioManager.playComboChime) AudioManager.playComboChime(comboCount);
            if (comboCount === 3) {
              UIManager.spawnPopup(isHi() ? '🔥 सुपर फ्लो x3!' : '🔥 SUPER FLOW x3!', Scene3D.projectVehicleTop(vid), '');
            } else if (comboCount === 4) {
              if (AudioManager.playFeverStart) AudioManager.playFeverStart();
              UIManager.spawnPopup(isHi() ? '⚡ फीवर 2X कॉइंस!' : '⚡ FEVER MODE! 2X COINS!', Scene3D.projectVehicleTop(vid), 'turbo');
            } else if (comboCount >= 5) {
              AudioManager.play('star');
              UIManager.spawnPopup((isHi() ? '⚡ धमाका x' : '⚡ UNSTOPPABLE x') + comboCount + '!', Scene3D.projectVehicleTop(vid), 'turbo');
            }
            if (res.phatakToggled) {
              if (AudioManager.playPhatakBell) AudioManager.playPhatakBell();
              UIManager.spawnPopup(GameManager.phatakOpen ? (isHi() ? '🚂 फाटक खुल गया!' : '🚂 PHATAK OPEN!') : (isHi() ? '🚂 फाटक बंद!' : '🚂 PHATAK CLOSED!'), null, 'bubble');
            }

            if (res.unlocked) {
              AudioManager.play('unlock');
              UIManager.spawnPopup(isHi() ? '🔓 खुल गया!' : '🔓 KHUL GAYA!', Scene3D.projectVehicleTop(vid), 'turbo');
              UIManager.toast('Vehicle UNLOCKED!', 1800);
            }
          } else if (res.hitBoundary) {
            comboCount = 0;
            UIManager.updateComboBadge(0);
            AudioManager.play('brake');
            AudioManager.play('bump');
            Scene3D.triggerBump(vid);
          }
          if (res.blockedByPhatak) {
            if (AudioManager.playPhatakBell) AudioManager.playPhatakBell();
            UIManager.spawnPopup('🚂 PHATAK BAND! Keep sliding!', Scene3D.projectVehicleTop('HERO'), 'bubble');
            UIManager.toast('Railway Phatak is CLOSED! Make a move to cycle it OPEN.', 2600);
          } else if (res.blockedBySignal) {
            AudioManager.play('bump');
            UIManager.spawnPopup('🚦 RUKO! RED!', Scene3D.projectVehicleTop('HERO'), 'bubble');
            UIManager.toast('Signal is RED! Tap Signal button to switch GREEN.', 2600);
          } else if (res.won) {
            AudioManager.play('horn');
            AudioManager.play('exit');
            UIManager.flashTurboOverlay();
            UIManager.spawnPopup(isHi() ? '🚀 शाबाश! निकल गए!' : '🚀 SHABASH! NIKAL GAYE!', Scene3D.projectVehicleTop('HERO'), 'turbo');
            finalizeExitRunBonus();
            Scene3D.triggerExitSequence(function () {
              var winData = GameManager.finalizeWin();
              AudioManager.play('win');
              UIManager.renderWin(winData);
            });
          } else if (res.failed) {
            window.BTE_RESET_RUN();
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
