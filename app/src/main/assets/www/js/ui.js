/* Bharat Traffic Escape - Upgraded UIManager (SVGs, Horn, Live Stars, Car Skin Previews) */
(function (root) {
  'use strict';

  var ALL_SCREENS = [
    'splash', 'menu', 'play', 'levels', 'mode-levels', 'gameplay', 'pause', 'win', 'fail',
    'settings', 'daily', 'achievements', 'skins', 'shop', 'stats', 'about'
  ];

  function $(id) { return document.getElementById(id); }

  function showToast(msg, ms) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () { t.classList.remove('show'); }, ms || 2400);
  }

  function getSelectedSkinObj() {
    var id = SaveManager.data.selectedSkin;
    return GameConfig.SKINS.find(function (s) { return s.id === id; }) || GameConfig.SKINS[0];
  }

  function renderCarSvg(skin) {
    return (
      '<svg width="58" height="34" viewBox="0 0 64 38">' +
      '<rect x="4" y="6" width="56" height="26" rx="9" fill="' + skin.body + '" stroke="rgba(255,255,255,0.65)" stroke-width="2"/>' +
      '<rect x="6" y="15" width="52" height="4" fill="' + skin.accent + '"/>' +
      '<rect x="6" y="19" width="52" height="4" fill="' + skin.trim + '"/>' +
      '<rect x="20" y="9" width="22" height="20" rx="5" fill="#0f172a"/>' +
      '<rect x="23" y="11" width="7" height="16" rx="2" fill="#7dd3fc" opacity="0.65"/>' +
      '<rect x="56" y="9" width="4" height="6" rx="1.5" fill="#fef08a"/>' +
      '<rect x="56" y="23" width="4" height="6" rx="1.5" fill="#fef08a"/>' +
      '</svg>'
    );
  }

  var UIManager = {
    currentScreen: 'splash',
    previousScreen: 'menu',
    statsReturnScreen: 'menu',
    shopReturnScreen: 'menu',
    levelFilter: 'all',
    modeFilter: 'All',
    garageTab: 'skins',
    _starTimers: [],

    init: function () {
      this._bindGlobalNav();
      this._bindControls();
      this.refreshAllCounters();
      this._updateQuickSoundIcon();
      this.applyLanguage();
    },

    /* Applies active EN / हिन्दी strings across core UI buttons while preserving SVG icons & badges */
    applyLanguage: function () {
      if (!window.I18n) return;
      var t = function (k, fb) { return I18n.t(k, fb); };
      function setBtnText(el, txt) {
        if (!el) return;
        var sp = el.querySelector('span');
        if (sp) { sp.textContent = txt; return; }
        for (var i = el.childNodes.length - 1; i >= 0; i--) {
          var n = el.childNodes[i];
          if (n.nodeType === 3 && n.nodeValue.trim().length > 0) { n.nodeValue = txt; return; }
        }
        el.textContent = txt;
      }
      if ($('lbl-menu-play')) $('lbl-menu-play').textContent = t('play', 'Play Modes');
      setBtnText($('btn-hud-restart'), t('reset', 'Reset'));
      setBtnText($('btn-hud-horn'), t('horn', 'Horn'));
      setBtnText($('btn-pu-crane'), t('craneLift', 'Crane'));
      setBtnText($('btn-pu-freeze'), t('timeFreeze', 'Freeze'));
      setBtnText($('btn-pu-green'), t('freeGreen', 'Green'));
      setBtnText($('btn-pause-resume'), t('resume', 'Resume'));
      setBtnText($('btn-pause-restart'), t('restart', 'Restart'));
      setBtnText($('btn-pause-settings'), t('settings', 'Settings'));
      setBtnText($('btn-pause-levels'), t('levels', 'Levels'));
      setBtnText($('btn-pause-menu'), t('menu', 'Main Menu'));
      setBtnText($('btn-win-next'), t('nextLevel', 'Next Level'));
      setBtnText($('btn-win-replay'), t('replay', 'Replay'));
      setBtnText($('btn-win-share'), t('shareWin', 'Share'));
      setBtnText($('btn-win-menu'), t('menu', 'Menu'));
      setBtnText($('btn-chest-open'), t('openChest', 'Open Chest'));
      setBtnText($('btn-spin-wheel'), t('spinNow', 'Spin Free'));
      setBtnText($('btn-shop-restore'), t('restorePurchases', 'Restore Purchases'));
      setBtnText($('btn-check-updates'), t('checkUpdates', 'Check for Updates'));
      setBtnText($('btn-about-updates'), t('checkUpdates', 'Check for Updates'));
      if ($('tab-garage-skins')) $('tab-garage-skins').textContent = t('garageSkins', 'Skins') + ' (8)';
      if ($('tab-garage-vehicles')) $('tab-garage-vehicles').textContent = t('garageVehicles', 'Vehicles') + ' (18)';
      var navMap = { levels: 'levels', daily: 'daily', skins: 'garage', achievements: 'goals', shop: 'shop' };
      document.querySelectorAll('.bottom-nav [data-nav]').forEach(function (btn) {
        var key = navMap[btn.dataset.nav];
        var lbl = btn.querySelector('span');
        if (key && lbl) lbl.textContent = t(key, lbl.textContent);
      });
    },

    toast: showToast,

    _updateQuickSoundIcon: function () {
      var ico = $('ico-quick-sound');
      if (!ico) return;
      var muted = !SaveManager.data.settings.musicEnabled && !SaveManager.data.settings.sfxEnabled;
      ico.innerHTML = '<use href="#' + (muted ? 'ic-mute' : 'ic-sound') + '"/>';
    },

    showScreen: function (name) {
      if (ALL_SCREENS.indexOf(name) === -1) return;
      if (name === 'stats' && this.currentScreen === 'settings') this.statsReturnScreen = 'settings';
      else if (name === 'stats') this.statsReturnScreen = 'menu';

      if (name === 'shop' && (this.currentScreen === 'gameplay' || this.currentScreen === 'pause')) {
        this.shopReturnScreen = 'pause';
        if (GameManager.state === 'playing') GameManager.pause();
      } else if (name === 'shop') {
        this.shopReturnScreen = 'menu';
      }

      if (this.currentScreen !== name && name !== 'settings') this.previousScreen = this.currentScreen;
      else if (name === 'settings' && this.currentScreen !== 'settings') this.previousScreen = this.currentScreen;
      this.currentScreen = name;

      ALL_SCREENS.forEach(function (s) {
        var el = $('screen-' + s);
        if (el) el.classList.toggle('active', s === name);
      });
      $('confirm-reset').classList.remove('active');
      if ($('confirm-restart')) $('confirm-restart').classList.remove('active');

      if (window.Scene3D && Scene3D._initialized) {
        Scene3D.setOrbitMode(name === 'menu' || name === 'splash');
      }
      if (name === 'pause' && $('pause-subtitle') && GameManager.currentLevel) {
        $('pause-subtitle').textContent = GameManager.currentLevel.name;
      }
      if (name !== 'gameplay' && window.AudioManager && AudioManager.setRainAmbience) {
        AudioManager.setRainAmbience(false);
        if (AudioManager.setCityAmbience) AudioManager.setCityAmbience(false);
      }
      if (name !== 'gameplay' && $('rain-overlay')) {
        $('rain-overlay').classList.remove('active', 'lightning');
      }
      if (name !== 'gameplay' && $('freeze-overlay')) {
        $('freeze-overlay').classList.remove('active');
      }
      if (name !== 'skins' && window.Garage3D && Garage3D.hide) {
        Garage3D.hide();
      }

      this.refreshAllCounters();
      this._updateQuickSoundIcon();
      if (name === 'play') this.renderPlay();
      if (name === 'levels') this.renderLevels();
      if (name === 'settings') this.renderSettings();
      if (name === 'daily') this.renderDaily();
      if (name === 'achievements') this.renderAchievements();
      if (name === 'skins') this.renderSkins();
      if (name === 'shop') this.renderShop();
      if (name === 'stats') this.renderStats();
      if (name === 'gameplay') this.renderHUD();
    },

    handleBack: function () {
      var updModal = $('modal-update');
      if (updModal && updModal.classList.contains('active')) {
        if (window.UpdateClient && UpdateClient.latestManifest && UpdateClient.latestManifest.mandatory) {
          showToast('Mandatory update required.');
          return true;
        }
        updModal.classList.remove('active');
        return true;
      }
      switch (this.currentScreen) {
        case 'gameplay':
          GameManager.pause();
          this.showScreen('pause');
          return true;
        case 'pause':
          GameManager.resume();
          this.showScreen('gameplay');
          return true;
        case 'settings':
          this.showScreen(this.previousScreen === 'pause' ? 'pause' : 'menu');
          return true;
        case 'stats':
          this.showScreen(this.statsReturnScreen === 'settings' ? 'settings' : 'menu');
          return true;
        case 'shop':
          this.showScreen(this.shopReturnScreen === 'pause' ? 'pause' : 'menu');
          return true;
        case 'play':
        case 'levels':
        case 'daily':
        case 'achievements':
        case 'skins':
        case 'about':
        case 'win':
        case 'fail':
          this.showScreen('menu');
          return true;
        default:
          return false;
      }
    },

    startMode: function (modeId, stageNum) {
      if (window.LocalTelemetry) LocalTelemetry.recordModeStart(modeId);
      var res = GameManager.startMode(modeId, stageNum);
      if (!res.ok) { showToast('Could not start mode: ' + res.error); return; }
      if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
      Scene3D.loadBoard(res.level, GameManager.vehicles, getSelectedSkinObj());
      this.showScreen('gameplay');
      this.renderHUD();
      AudioManager.play('click');
      if (res.mode && res.mode.id !== 'classic') {
        showToast(res.mode.name + ' #' + res.level.id + ' started!', 1800);
      }
    },

    openModeSection: function (modeId) {
      if (modeId === 'classic') {
        this.showScreen('levels');
        return;
      }
      this.activeModeSection = modeId;
      this.renderModeLevels(modeId);
      this.showScreen('mode-levels');
    },

    renderModeLevels: function (modeId) {
      var mode = (GameConfig.GAME_MODES || []).find(function (m) { return m.id === modeId; });
      if (!mode) return;
      var mp = GameManager.getModeProgress(modeId);
      var clearedCount = Object.keys(mp.completed || {}).length;
      if ($('mode-levels-title')) $('mode-levels-title').textContent = mode.name;
      if ($('mode-levels-prog')) $('mode-levels-prog').textContent = clearedCount + '/' + mp.total;
      if ($('mode-levels-hdr')) {
        $('mode-levels-hdr').style.borderBottomColor = mode.color || 'rgba(217, 165, 71, 0.36)';
      }
      if ($('mode-levels-sub')) {
        $('mode-levels-sub').textContent = mode.desc + ' • Completely separate progress!';
      }
      var grid = $('mode-level-grid');
      if (!grid) return;
      grid.innerHTML = '';
      var self = this;
      for (var i = 1; i <= mp.total; i++) {
        (function (stageNum) {
          var entry = mp.completed[String(stageNum)];
          var unlocked = stageNum <= mp.unlocked || !!entry;
          var cell = document.createElement('button');
          cell.className = 'lvl-cell ' + (entry ? 'completed' : (unlocked ? 'unlocked' : 'locked'));
          var innerSub = entry
            ? ('<span class="st">' + '★'.repeat(entry.stars) + '☆'.repeat(3 - entry.stars) + '</span>')
            : (unlocked
              ? '<span class="st" style="color:#fef08a">GO</span>'
              : '<svg class="ico-svg sm" style="width:12px;height:12px;opacity:.7"><use href="#ic-lock"/></svg>');
          cell.innerHTML = '<span class="num">' + stageNum + '</span>' + innerSub;
          cell.addEventListener('click', function () {
            AudioManager.unlock();
            if (!unlocked) {
              AudioManager.play('bump');
              showToast('Clear ' + mode.name + ' #' + (stageNum - 1) + ' first!');
              return;
            }
            self.startMode(modeId, stageNum);
          });
          grid.appendChild(cell);
        })(i);
      }
    },

    spawnPopup: function (text, pt, cls) {
      var layer = $('fx-popups-layer');
      if (!layer || !text) return;
      var el = document.createElement('div');
      el.className = 'fx-pop ' + (cls || '');
      el.textContent = text;
      if (pt && Number.isFinite(pt.x) && Number.isFinite(pt.y)) {
        el.style.left = Math.max(60, Math.min(window.innerWidth - 60, pt.x)) + 'px';
        el.style.top = Math.max(95, Math.min(window.innerHeight - 120, pt.y)) + 'px';
      } else {
        el.style.left = '50%';
        el.style.top = '44%';
      }
      layer.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1100);
    },

    updateComboBadge: function (combo) {
      var b = $('hud-combo-badge');
      var fov = $('fever-overlay');
      if (fov) fov.classList.toggle('active', combo >= 4);
      if (!b) return;
      if (combo >= 2) {
        b.textContent = (combo >= 4 ? '2X x' : 'x') + combo;
        b.classList.remove('hidden');
        b.classList.toggle('hot', combo >= 3);
        b.style.animation = 'none';
        void b.offsetWidth;
        b.style.animation = '';
      } else {
        b.classList.add('hidden');
      }
    },

    getRankInfo: function () {
      var ranks = GameConfig.PLAYER_RANKS || [{ level: 1, title: 'Street Rookie', minXp: 0, bonus: 0 }];
      var xp = SaveManager.data.xp || 0;
      var cur = ranks[0], next = null;
      for (var i = 0; i < ranks.length; i++) {
        if (xp >= ranks[i].minXp) cur = ranks[i];
        else { next = ranks[i]; break; }
      }
      var pct = next ? Math.max(4, Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100))) : 100;
      return { cur: cur, next: next, xp: xp, pct: pct, needed: next ? Math.max(0, next.minXp - xp) : 0 };
    },

    awardXpAndCheckChest: function (xpGain) {
      var ranks = GameConfig.PLAYER_RANKS || [];
      var prevLevel = SaveManager.data.rankLevel || 1;
      SaveManager.data.xp = (SaveManager.data.xp || 0) + xpGain;
      var info = this.getRankInfo();
      var rankedUp = null;
      if (info.cur.level > prevLevel) {
        SaveManager.data.rankLevel = info.cur.level;
        if (info.cur.bonus > 0) {
          SaveManager.data.coins += info.cur.bonus;
          SaveManager.data.stats.totalCoinsEarned += info.cur.bonus;
        }
        rankedUp = info.cur;
      }
      SaveManager.data.chestWins = (SaveManager.data.chestWins || 0) + 1;
      var chestReady = false;
      if (SaveManager.data.chestWins >= 5) {
        SaveManager.data.chestWins = 0;
        chestReady = true;
      }
      SaveManager.save();
      return { info: info, rankedUp: rankedUp, chestReady: chestReady, chestLeft: 5 - SaveManager.data.chestWins };
    },

    openMysteryChest: function () {
      var coinRoll = [180, 220, 260, 320][Math.floor(Math.random() * 4)];
      var puList = ['crane', 'freeze', 'green'];
      var puPick = puList[Math.floor(Math.random() * puList.length)];
      var puName = puPick === 'crane' ? 'Crane Lift' : (puPick === 'freeze' ? 'Time Freeze' : 'Free Green');
      SaveManager.data.coins += coinRoll;
      SaveManager.data.stats.totalCoinsEarned += coinRoll;
      if (!SaveManager.data.powerups) SaveManager.data.powerups = { crane: 2, freeze: 2, green: 2 };
      SaveManager.data.powerups[puPick] = Math.min(99, (SaveManager.data.powerups[puPick] || 0) + 1);
      SaveManager.save();
      if (AudioManager.playChestOpen) AudioManager.playChestOpen();
      if ($('modal-chest')) $('modal-chest').classList.remove('active');
      showToast('Chest Unlocked: +' + coinRoll + ' ₹ + 1 ' + puName, 3600);
      this.refreshAllCounters();
    },

    flashTurboOverlay: function () {
      var ov = $('turbo-overlay');
      if (!ov) return;
      ov.classList.remove('active');
      void ov.offsetWidth;
      ov.classList.add('active');
      setTimeout(function () { ov.classList.remove('active'); }, 900);
    },

    updateTimerDisplay: function (sec) {
      var el = $('hud-timer');
      var urg = $('urgency-vignette');
      if (!el) return;
      if (!GameManager.activeMode || !GameManager.activeMode.timeSec) {
        el.classList.add('hidden');
        if (urg) urg.classList.remove('active');
        return;
      }
      el.classList.remove('hidden');
      var s = Math.max(0, Math.ceil(sec));
      el.textContent = s + 's';
      var urgent = s <= 10 && GameManager.state === 'playing';
      el.classList.toggle('urgent', urgent);
      if (urg) urg.classList.toggle('active', urgent);
    },

    startLevel: function (levelId) {
      var res = GameManager.loadLevelById(levelId);
      if (!res.ok) { showToast('Could not load level: ' + res.error); return; }
      if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
      Scene3D.loadBoard(res.level, GameManager.vehicles, getSelectedSkinObj());
      this.showScreen('gameplay');
      this.renderHUD();
      AudioManager.play('click');
    },

    startDailyChallenge: function () {
      var today = SaveManager.getTodayStr();
      var res = GameManager.loadDailyLevel(today);
      if (!res.ok) { showToast('Could not load Daily Challenge.'); return; }
      if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
      Scene3D.loadBoard(res.level, GameManager.vehicles, getSelectedSkinObj());
      this.showScreen('gameplay');
      this.renderHUD();
      AudioManager.play('click');
    },

    refreshAllCounters: function () {
      var coins = SaveManager.data.coins;
      var stars = SaveManager.getTotalStars();
      var maxStars = LevelData.getCount() * 3;
      ['menu-coins-val', 'play-coins-val', 'hud-coins-val', 'daily-coins-val', 'skins-coins-val', 'shop-coins-val'].forEach(function (id) {
        if ($(id)) $(id).textContent = coins;
      });
      if ($('menu-stars-val')) $('menu-stars-val').textContent = stars + '/' + maxStars;
      if ($('levels-stars-val')) $('levels-stars-val').textContent = stars + '/' + maxStars;
      if ($('menu-next-lvl-tag')) {
        $('menu-next-lvl-tag').textContent = (GameConfig.GAME_MODES ? GameConfig.GAME_MODES.length : 5) + ' MODES';
      }
      if ($('lbl-menu-play') && window.I18n) {
        $('lbl-menu-play').textContent = I18n.t('play', 'Play Modes');
      }

      var claimAch = AchievementManager.getClaimableCount(SaveManager);
      if ($('dot-ach')) {
        $('dot-ach').classList.toggle('hidden', claimAch === 0);
        $('dot-ach').textContent = claimAch;
      }
      var daily = RewardManager.getDailyRewardState(SaveManager);
      if ($('menu-daily-badge')) {
        $('menu-daily-badge').classList.toggle('hidden', !daily.canClaim);
      }
      // v5.6.0 Live Menu Rank XP Pill & Smart Excitement Hook Chip!
      var ri = this.getRankInfo();
      if ($('menu-rank-title')) $('menu-rank-title').textContent = ri.cur.title;
      if ($('menu-rank-fill')) $('menu-rank-fill').style.width = ri.pct + '%';
      if ($('menu-rank-xp')) $('menu-rank-xp').textContent = ri.xp + ' XP';
      if ($('menu-hook-chip')) {
        var canSpinNow = SaveManager.data.dailySpinDate !== SaveManager.getTodayStr();
        var chestLeft = Math.max(1, 5 - (SaveManager.data.chestWins || 0));
        $('menu-hook-chip').innerHTML = canSpinNow
          ? '<svg class="ico-svg xs" style="color:var(--gold-bright)"><use href="#ic-wheel"/></svg><span>Daily Free Spin Ready</span>'
          : '<svg class="ico-svg xs" style="color:var(--gold-bright)"><use href="#ic-chest"/></svg><span>Chest in ' + chestLeft + ' win' + (chestLeft === 1 ? '' : 's') + '</span>';
      }
    },

    renderPlay: function () {
      var grid = $('modes-grid');
      if (!grid) return;
      grid.innerHTML = '';
      var self = this;
      var modes = GameConfig.GAME_MODES || [];
      var filtered = this.modeFilter === 'All' ? modes : modes.filter(function (m) { return m.cat === self.modeFilter; });
      var modesWon = SaveManager.data.modesWon || {};

      document.querySelectorAll('.mode-tab').forEach(function (tab) {
        tab.classList.toggle('active', tab.dataset.cat === self.modeFilter);
      });

      var modeIcons = {
        classic: 'ic-car',
        extreme: 'ic-flame',
        time_attack: 'ic-clock',
        emergency: 'ic-rescue',
        monsoon_night: 'ic-cloud-rain'
      };
      filtered.forEach(function (m) {
        var mp = GameManager.getModeProgress(m.id);
        var cleared = Object.keys(mp.completed || {}).length;
        var pct = mp.total > 0 ? Math.min(100, Math.round((cleared / mp.total) * 100)) : 0;
        var icoId = modeIcons[m.id] || 'ic-car';
        var btn = document.createElement('button');
        btn.className = 'mode-tile';
        btn.style.setProperty('--mode-accent', m.color || '#ea6f1f');
        btn.innerHTML =
          '<div class="mode-tile-row">' +
            '<div class="mode-tile-ico" style="color:' + (m.color || '#f3d284') + '"><svg class="ico-svg lg"><use href="#' + icoId + '"/></svg></div>' +
            '<div class="mode-tile-meta">' +
              '<div class="mode-tile-top">' +
                '<span class="mode-tile-badge">' + m.badge + '</span>' +
                '<span class="mode-tile-won">' + cleared + '/' + mp.total + '</span>' +
              '</div>' +
              '<div class="mode-tile-title">' + m.name + '</div>' +
              '<div class="mode-tile-desc">' + m.desc + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="mode-tile-prog"><span style="width:' + pct + '%"></span></div>';
        btn.addEventListener('click', function () {
          AudioManager.unlock();
          self.openModeSection(m.id);
        });
        grid.appendChild(btn);
      });
    },

    renderLevels: function () {
      var grid = $('level-grid');
      grid.innerHTML = '';
      var all = LevelData.getAll();
      var self = this;
      var filtered = this.levelFilter === 'all' ? all : all.filter(function (l) { return l.environment === self.levelFilter; });

      document.querySelectorAll('.env-tab').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.env === self.levelFilter);
      });

      filtered.forEach(function (lv) {
        var entry = SaveManager.data.completedLevels[String(lv.id)];
        var unlocked = lv.id <= SaveManager.data.unlockedLevel || !!entry;
        var cell = document.createElement('button');
        cell.className = 'lvl-cell ' + (entry ? 'completed' : (unlocked ? 'unlocked' : 'locked'));
        var innerSub = entry
          ? ('<span class="st">' + '★'.repeat(entry.stars) + '☆'.repeat(3 - entry.stars) + '</span>')
          : (unlocked
            ? '<span class="st" style="color:#fef08a">GO</span>'
            : '<svg class="ico-svg sm" style="width:12px;height:12px;opacity:.7"><use href="#ic-lock"/></svg>');
        cell.innerHTML = '<span class="num">' + lv.id + '</span>' + innerSub;
        cell.addEventListener('click', function () {
          AudioManager.unlock();
          if (!unlocked) {
            AudioManager.play('bump');
            showToast('Clear Level ' + (lv.id - 1) + ' to unlock!');
            return;
          }
          self.startLevel(lv.id);
        });
        grid.appendChild(cell);
      });
    },

    renderHUD: function () {
      var snap = GameManager.getSnapshot();
      var lv = snap.level;
      if (!lv) return;
      var env = GameConfig.ENVIRONMENTS[lv.environment] || GameConfig.ENVIRONMENTS.indian_city;
      var modeTag = (snap.mode && snap.mode.id !== 'classic' && !lv.isDaily) ? (snap.mode.name + ' #' + lv.id) : '';
      var chainTag = snap.chainProgress ? ('[' + snap.chainProgress + '] ') : '';
      $('hud-level-name').textContent = chainTag + (lv.isDaily ? 'Daily' : (modeTag || ('Level ' + lv.id)));
      var mLimit = lv.effectiveMoveLimit || lv.moveLimit;
      $('hud-moves').textContent = mLimit >= 999 ? (snap.moves + '/∞') : (snap.moves + '/' + mLimit);
      var displayPar = Math.max(1, lv.optimalMoves - 1);
      $('hud-par').textContent = 'Par ' + displayPar;
      $('hud-env').textContent = (lv.difficulty || env.name);
      this.updateTimerDisplay(snap.timeRemaining);
      var isRainingNow = (lv.environment === 'rainy_city' || lv.weather === 'heavy_rain' || lv.weather === 'light_rain');
      var rainEl = $('rain-overlay');
      if (rainEl) {
        rainEl.classList.toggle('active', isRainingNow && !(SaveManager.data.settings && SaveManager.data.settings.reduceMotion));
      }
      if (window.AudioManager && AudioManager.setRainAmbience) {
        AudioManager.setRainAmbience(isRainingNow);
      }
      if (window.AudioManager && AudioManager.setCityAmbience) {
        AudioManager.setCityAmbience(!isRainingNow && lv.environment !== 'indian_village');
      }
      if (window.AudioManager && AudioManager.setEnvironmentTrack) {
        AudioManager.setEnvironmentTrack(lv.environment);
      }

      // Live projected 3-star indicator
      var projStars = GameManager.computeStars(snap.moves, lv);
      if ($('hud-live-stars')) {
        $('hud-live-stars').textContent = '★'.repeat(projStars) + '☆'.repeat(3 - projStars);
      }

      $('btn-hud-undo').disabled = !snap.canUndo;
      var undoSpan = $('btn-hud-undo').querySelector('span');
      if (undoSpan) {
        var undoLbl = window.I18n ? I18n.t('undo', 'Undo') : 'Undo';
        undoSpan.textContent = snap.undosLeft >= 0 ? (undoLbl + ' (' + snap.undosLeft + ')') : undoLbl;
      }
      var hintsLocked = snap.mode && snap.mode.hints === false;
      $('btn-hud-hint').disabled = !!hintsLocked;
      var freeH = SaveManager.data.freeHints;
      var hintLbl = window.I18n ? I18n.t('hint', 'Hint') : 'Hint';
      $('hud-hint-label').textContent = hintsLocked ? 'No Hint' : (freeH > 0 ? (hintLbl + ' (' + freeH + ')') : (GameConfig.HINT_COST + ' ₹'));

      // Traffic Signal HUD button & 3D signal light sync
      var sigBtn = $('btn-hud-signal');
      var sigLbl = $('hud-signal-lbl');
      if (sigBtn) {
        sigBtn.classList.toggle('hidden', !snap.hasSignal);
        if (snap.hasSignal) {
          sigBtn.style.background = snap.signalOpen
            ? 'linear-gradient(180deg,#22c55e,#15803d)'
            : 'linear-gradient(180deg,#ef4444,#b91c1c)';
          sigBtn.style.borderColor = snap.signalOpen ? '#86efac' : '#fca5a5';
          if (sigLbl) sigLbl.textContent = window.I18n
            ? I18n.t(snap.signalOpen ? 'signalGreen' : 'signalRed', snap.signalOpen ? 'GREEN' : 'RED')
            : (snap.signalOpen ? 'GREEN' : 'RED');
        }
      }
      if (window.Scene3D && Scene3D.setSignalState) {
        Scene3D.setSignalState(snap.signalOpen !== false);
      }
      if (window.Scene3D && Scene3D.setLockState) {
        Scene3D.setLockState(lv.lockedVehicleId || null, snap.lockMovesLeft || 0);
      }
      if (window.Scene3D && Scene3D.setPhatakState) {
        Scene3D.setPhatakState(!!snap.hasPhatak, snap.phatakOpen !== false);
      }
      if (window.Scene3D && Scene3D.setCraneArmed) {
        Scene3D.setCraneArmed(!!snap.craneArmed);
      }
      // Power-Up Tray & Phatak Railway Gate HUD sync
      var pus = snap.powerups || {};
      if ($('pu-crane-qty')) $('pu-crane-qty').textContent = pus.crane || 0;
      if ($('btn-pu-crane')) $('btn-pu-crane').classList.toggle('armed', !!snap.craneArmed);
      if ($('btn-pu-freeze')) {
        $('btn-pu-freeze').classList.toggle('hidden', !(snap.mode && snap.mode.timeSec > 0));
        if ($('pu-freeze-qty')) $('pu-freeze-qty').textContent = pus.freeze || 0;
      }
      if ($('btn-pu-green')) {
        $('btn-pu-green').classList.toggle('hidden', !snap.hasSignal);
        if ($('pu-green-qty')) $('pu-green-qty').textContent = pus.green || 0;
      }
      if ($('hud-phatak-badge')) {
        $('hud-phatak-badge').classList.toggle('hidden', !snap.hasPhatak);
        if (snap.hasPhatak) {
          var pTxt = $('hud-phatak-txt');
          if (pTxt) pTxt.textContent = window.I18n
            ? I18n.t(snap.phatakOpen ? 'gateOpen' : 'gateClosed', snap.phatakOpen ? 'Gate Open' : 'Gate Closed')
            : (snap.phatakOpen ? 'Gate Open' : 'Gate Closed');
          $('hud-phatak-badge').classList.toggle('open', !!snap.phatakOpen);
        }
      }
      if ($('freeze-overlay')) {
        $('freeze-overlay').classList.toggle('active', (snap.freezeTimeLeft || 0) > 0);
      }

      if ($('hud-tip')) {
        if (lv.hasSignal && !snap.signalOpen) {
          $('hud-tip').textContent = 'Signal RED — tap SIGNAL button to clear the exit.';
          $('hud-tip').style.display = 'inline-block';
        } else if (snap.lockMovesLeft > 0 && lv.lockedVehicleId) {
          $('hud-tip').textContent = 'Vehicle locked — slide ' + snap.lockMovesLeft + ' other vehicle(s) to unlock.';
          $('hud-tip').style.display = 'inline-block';
        } else if (lv.id === 1 && snap.moves === 0) {
          $('hud-tip').textContent = 'Slide blocking vehicles clear, then drive your car to EXIT.';
          $('hud-tip').style.display = 'inline-block';
        } else if (lv.id === 2 && snap.moves === 0) {
          $('hud-tip').textContent = 'Clear vertical blockers to open the exit lane.';
          $('hud-tip').style.display = 'inline-block';
        } else {
          $('hud-tip').style.display = 'none';
        }
      }
      this.refreshAllCounters();
    },

    renderWin: function (res) {
      if (window.LocalTelemetry) LocalTelemetry.recordWin(res.moves <= Math.max(1, res.optimalMoves - 1));
      $('win-title').textContent = res.isDaily ? 'Daily Cleared!' : (res.stars === 3 ? 'Flawless Escape!' : 'Road Cleared!');
      $('win-subtitle').textContent = res.isDaily ? res.levelName : ('Level ' + res.levelId + ' • ' + res.levelName);
      $('win-moves-val').textContent = res.moves;
      var winPar = Math.max(1, res.optimalMoves - 1);
      $('win-opt-val').textContent = winPar;
      if ($('win-delta')) {
        var delta = res.moves - winPar;
        $('win-delta').textContent = delta <= 0 ? 'Optimal Solution!' : ('+' + delta + ' move(s) over optimal');
        $('win-delta').style.color = delta <= 0 ? '#4ade80' : '#fde047';
      }
      $('win-reward-txt').textContent = '+' + res.coins + ' Coins Earned' + (res.isFirstClear ? '!' : ' (Replay)');
      // v5.5.0 Bonus Mini-Challenges (Coins, Zero-Bump, Combo x3+)
      var chalBox = $('win-challenges');
      if (chalBox) {
        var rs = this.lastRunStats || { coins: 0, bumps: 0, maxCombo: 1 };
        var bonusTot = 0;
        var cAll = rs.coins >= 3; if (cAll) bonusTot += 45;
        var cClean = rs.bumps === 0; if (cClean) bonusTot += 35;
        var cCombo = rs.maxCombo >= 3; if (cCombo) bonusTot += 40;
        if (bonusTot > 0) {
          SaveManager.data.coins += bonusTot;
          SaveManager.data.stats.totalCoinsEarned += bonusTot;
          SaveManager.save();
          $('win-reward-txt').textContent = '+' + (res.coins + bonusTot) + ' Coins (incl. +' + bonusTot + ' Bonus!)';
        }
        chalBox.innerHTML =
          '<div class="win-chal-badge ' + (cAll ? 'done' : '') + '"><svg class="ico-svg xs"><use href="#ic-coin"/></svg><span>' + Math.min(3, rs.coins) + '/3 Coins</span><span>' + (cAll ? '+45 ₹' : 'Goal') + '</span></div>' +
          '<div class="win-chal-badge ' + (cClean ? 'done' : '') + '"><svg class="ico-svg xs"><use href="#ic-shield"/></svg><span>Clean Drive</span><span>' + (cClean ? '+35 ₹' : rs.bumps + ' bump') + '</span></div>' +
          '<div class="win-chal-badge ' + (cCombo ? 'done' : '') + '"><svg class="ico-svg xs"><use href="#ic-flame"/></svg><span>Combo x3+</span><span>' + (cCombo ? '+40 ₹' : 'x' + rs.maxCombo) + '</span></div>';
      }
      if (this._starTimers && this._starTimers.length) {
        this._starTimers.forEach(function (t) { clearTimeout(t); });
        this._starTimers = [];
      }
      var stars = $('win-stars').querySelectorAll('.star-icon');
      var self = this;
      stars.forEach(function (el, idx) {
        el.classList.remove('lit');
        if (idx < res.stars) {
          var tid = setTimeout(function () {
            el.classList.add('lit');
            AudioManager.play('star');
          }, 180 + idx * 170);
          self._starTimers.push(tid);
        }
      });
      if ($('win-hype-bar')) {
        var xpGain = 55 + res.stars * 20;
        var prog = this.awardXpAndCheckChest(xpGain);
        if (prog.rankedUp) {
          if (AudioManager.playRankUp) AudioManager.playRankUp();
          $('win-hype-bar').textContent = 'RANK UP: ' + prog.rankedUp.title + ' (+' + prog.rankedUp.bonus + ' ₹ Bonus)';
          showToast('Rank Up: ' + prog.rankedUp.title, 3200);
        } else if (prog.chestReady) {
          $('win-hype-bar').textContent = 'Mystery Chest Unlocked — Open Now';
          setTimeout(function () {
            if ($('modal-chest')) $('modal-chest').classList.add('active');
          }, 850);
        } else {
          var nextTxt = prog.info.next ? (' • ' + prog.info.needed + ' XP to ' + prog.info.next.title) : ' • Max Rank';
          $('win-hype-bar').textContent = '+' + xpGain + ' XP • Chest in ' + prog.chestLeft + ' win' + (prog.chestLeft === 1 ? '' : 's') + nextTxt;
        }
      }
      $('btn-win-next').style.display = res.hasNext ? 'inline-flex' : 'none';
      this.showScreen('win');
      MonetizationAdapter.maybeShowInterstitial(SaveManager.data.monetization.adsRemoved);
    },

    renderFail: function () {
      var lv = GameManager.currentLevel;
      if (GameManager.failReason === 'time') {
        $('fail-subtitle').textContent = 'Time ran out! Tap Retry to beat the clock.';
      } else {
        var mLim = lv ? (lv.effectiveMoveLimit || lv.moveLimit) : 0;
        $('fail-subtitle').textContent = lv
          ? ('Reached move limit (' + mLim + ') on ' + lv.name + '. Undo a move or retry!')
          : 'Out of moves! Retry to solve the puzzle.';
      }
      this.showScreen('fail');
    },

    renderSettings: function () {
      var s = SaveManager.data.settings;
      $('tog-music').classList.toggle('on', s.musicEnabled);
      $('rng-music').value = Math.round(s.musicVolume * 100);
      $('tog-sfx').classList.toggle('on', s.sfxEnabled);
      $('rng-sfx').value = Math.round(s.sfxVolume * 100);
      $('tog-haptics').classList.toggle('on', s.hapticsEnabled);
      if ($('tog-reduce-motion')) $('tog-reduce-motion').classList.toggle('on', !!s.reduceMotion);
      if ($('tog-battery')) $('tog-battery').classList.toggle('on', !!s.batterySaver);
      document.querySelectorAll('.seg-btn[data-quality]').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.quality === s.quality);
      });
      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.lang === (s.language || 'en'));
      });
      if ($('upd-last-check') && window.AndroidBridge && typeof window.AndroidBridge.getLastUpdateCheckMs === 'function') {
        var ms = window.AndroidBridge.getLastUpdateCheckMs();
        $('upd-last-check').textContent = ms > 0
          ? ('Last checked: ' + new Date(ms).toLocaleString())
          : 'Last checked: Not checked yet';
      }
    },

    renderDaily: function () {
      var state = RewardManager.getDailyRewardState(SaveManager);
      var grid = $('daily-grid');
      grid.innerHTML = '';
      state.days.forEach(function (d) {
        var card = document.createElement('div');
        card.className = 'day-card ' + d.status + (d.day === 7 ? ' day7' : '');
        card.innerHTML = '<div>' + d.label + '</div><div class="dc-amt">+' + d.coins + '</div><div>' +
          (d.status === 'claimed' ? 'Claimed' : (d.status === 'claimable' ? 'READY!' : 'Locked')) + '</div>';
        grid.appendChild(card);
      });
      var btn = $('btn-claim-daily');
      btn.disabled = !state.canClaim;
      btn.textContent = state.canClaim ? ('Claim Day ' + state.activeDay + ' (+' + state.rewardToday.coins + ')') : 'Come Back Tomorrow';
      var doneToday = !!SaveManager.data.dailyChallenges[SaveManager.getTodayStr()];
      $('daily-chal-desc').textContent = doneToday ? 'Completed today! Replay anytime.' : "Today's puzzle • +120 bonus coins!";
      this.drawSpinWheel(this._spinAngle || 0);
      var sBtn = $('btn-spin-wheel');
      if (sBtn) {
        var canSpin = SaveManager.data.dailySpinDate !== SaveManager.getTodayStr();
        sBtn.disabled = !canSpin;
        sBtn.textContent = canSpin ? 'SPIN FREE!' : 'Spun Today ✓';
      }
    },

    drawSpinWheel: function (angle) {
      var canvas = $('spin-wheel-canvas');
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      var W = canvas.width, H = canvas.height, R = W / 2 - 10;
      var prizes = GameConfig.SPIN_PRIZES || [];
      if (!prizes.length) return;
      var step = (Math.PI * 2) / prizes.length;
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W / 2, H / 2);
      // Outer metallic-gold bezel ring
      ctx.beginPath();
      ctx.arc(0, 0, R + 7, 0, Math.PI * 2);
      var bezel = ctx.createLinearGradient(-R, -R, R, R);
      bezel.addColorStop(0, '#fae8b8');
      bezel.addColorStop(0.5, '#b8842a');
      bezel.addColorStop(1, '#f3d284');
      ctx.fillStyle = bezel;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, R + 2, 0, Math.PI * 2);
      ctx.fillStyle = '#070b14';
      ctx.fill();
      ctx.rotate(angle || 0);
      for (var i = 0; i < prizes.length; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, R, i * step, (i + 1) * step);
        ctx.closePath();
        ctx.fillStyle = prizes[i].color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(243,210,132,0.55)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.rotate(i * step + step / 2);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 16px system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(prizes[i].label, R - 12, 0);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#0b1120';
      ctx.fill();
      ctx.strokeStyle = '#f3d284';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#d9a547';
      ctx.fill();
      ctx.restore();
    },

    spinLuckyWheel: function () {
      var today = SaveManager.getTodayStr();
      if (SaveManager.data.dailySpinDate === today || this._spinning) return;
      var prizes = GameConfig.SPIN_PRIZES || [];
      if (!prizes.length) return;
      var winIdx = Math.floor(Math.random() * prizes.length);
      var step = (Math.PI * 2) / prizes.length;
      // Align winning slice cleanly under top pointer (-PI/2)
      var targetAngle = Math.PI * 10 - (winIdx * step + step / 2) - Math.PI / 2;
      var startAngle = this._spinAngle || 0;
      var t0 = performance.now();
      var dur = 3200;
      this._spinning = true;
      var btn = $('btn-spin-wheel');
      if (btn) btn.disabled = true;
      var self = this;

      function anim(now) {
        var p = Math.min(1, (now - t0) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        self._spinAngle = startAngle + (targetAngle - startAngle) * ease;
        self.drawSpinWheel(self._spinAngle);
        if (p < 1) { requestAnimationFrame(anim); return; }
        self._spinning = false;
        var prize = prizes[winIdx];
        SaveManager.data.dailySpinDate = today;
        if (prize.kind === 'powerup') {
          if (!SaveManager.data.powerups) SaveManager.data.powerups = { crane: 2, freeze: 2, green: 2 };
          SaveManager.data.powerups[prize.pu] = Math.min(99, (SaveManager.data.powerups[prize.pu] || 0) + prize.amount);
        } else {
          SaveManager.data.coins += prize.amount;
          SaveManager.data.stats.totalCoinsEarned += prize.amount;
        }
        SaveManager.save();
        AudioManager.play('win');
        showToast('Won ' + prize.label + '!', 3200);
        self.refreshAllCounters();
        self.renderDaily();
      }
      requestAnimationFrame(anim);
    },

    shareVictoryCard: function () {
      var lr = GameManager.lastResult;
      if (!lr) { showToast('Play a level to share your victory card!'); return; }
      var c = document.createElement('canvas');
      c.width = 720; c.height = 900;
      var ctx = c.getContext('2d');
      var bg = ctx.createLinearGradient(0, 0, 0, 900);
      bg.addColorStop(0, '#0f172a'); bg.addColorStop(0.55, '#1e3a8a'); bg.addColorStop(1, '#ea580c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 720, 900);
      // Tricolor top ribbon
      ctx.fillStyle = '#f97316'; ctx.fillRect(0, 0, 240, 18);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(240, 0, 240, 18);
      ctx.fillStyle = '#16a34a'; ctx.fillRect(480, 0, 240, 18);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef08a'; ctx.font = '900 44px system-ui, sans-serif';
      ctx.fillText('BHARAT TRAFFIC ESCAPE', 360, 110);
      ctx.fillStyle = '#e0f2fe'; ctx.font = '700 28px system-ui, sans-serif';
      ctx.fillText(lr.levelName, 360, 165);
      ctx.fillStyle = '#facc15'; ctx.font = '900 96px system-ui, sans-serif';
      ctx.fillText('★'.repeat(lr.stars) + '☆'.repeat(3 - lr.stars), 360, 310);
      ctx.fillStyle = 'rgba(15,23,42,0.72)'; ctx.fillRect(80, 370, 560, 240);
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4; ctx.strokeRect(80, 370, 560, 240);
      ctx.fillStyle = '#ffffff'; ctx.font = '900 54px system-ui, sans-serif';
      ctx.fillText('MOVES: ' + lr.moves + ' / ' + Math.max(1, lr.optimalMoves - 1), 360, 465);
      ctx.fillStyle = '#4ade80'; ctx.font = '800 32px system-ui, sans-serif';
      ctx.fillText('+' + lr.coins + ' COINS EARNED', 360, 540);
      ctx.fillStyle = '#fde68a'; ctx.font = '800 24px system-ui, sans-serif';
      ctx.fillText('Created by Sushant Pandey', 360, 825);
      try {
        c.toBlob(function (blob) {
          var txt = 'I cleared ' + lr.levelName + ' with ' + lr.stars + '★ in ' + lr.moves + ' moves on Bharat Traffic Escape!';
          if (blob && navigator.canShare && typeof File !== 'undefined') {
            var file = new File([blob], 'bharat-traffic-win.png', { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
              navigator.share({ title: 'Bharat Traffic Escape', text: txt, files: [file] }).catch(function () {});
              return;
            }
          }
          if (blob) {
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'bharat-traffic-win.png';
            a.click();
            showToast('Victory Card PNG saved!');
          }
        }, 'image/png');
      } catch (e) {
        showToast('Score: ' + lr.levelName + ' • ' + lr.stars + '★');
      }
    },

    updateFestivalBanner: function () {
      var el = $('menu-festival-banner');
      if (!el) return;
      var now = new Date();
      var m = now.getMonth() + 1, d = now.getDate();
      var fest = '';
      if (m === 1 && d >= 25 && d <= 27) fest = 'Republic Day Special';
      else if (m === 8 && d >= 14 && d <= 16) fest = 'Independence Day Special';
      else if (m === 3 && d >= 3 && d <= 16) fest = 'Holi Festival Special';
      else if ((m === 10 && d >= 18 && d <= 24) || (m === 11 && d >= 5 && d <= 12)) fest = 'Diwali Lights Special';
      el.classList.toggle('hidden', !fest);
      if (fest) el.textContent = fest;
    },

    renderAchievements: function () {
      var list = AchievementManager.getList(SaveManager);
      var doneCount = list.filter(function (a) { return a.completed; }).length;
      $('ach-count-val').textContent = doneCount + '/' + list.length;
      var box = $('ach-list');
      box.innerHTML = '';
      var self = this;

      list.forEach(function (a) {
        var pct = Math.min(100, Math.round((a.current / a.goal) * 100));
        var card = document.createElement('div');
        card.className = 'list-card';
        var btnHtml = a.claimed
          ? '<span class="mini-btn gray">Done</span>'
          : (a.claimable
            ? '<button class="mini-btn green">Claim +' + a.reward + '</button>'
            : '<span class="mini-btn gray">' + a.current + '/' + a.goal + '</span>');
        card.innerHTML =
          '<div class="lc-ico"><svg class="ico-svg" style="color:#facc15"><use href="#ic-trophy"/></svg></div>' +
          '<div class="lc-info"><div class="lc-title">' + a.title + '</div>' +
          '<div class="lc-desc">' + a.desc + ' • +' + a.reward + ' coins</div>' +
          '<div class="prog-bar"><div class="prog-fill" style="width:' + pct + '%"></div></div></div>' +
          btnHtml;
        var b = card.querySelector('button');
        if (b) {
          b.addEventListener('click', function () {
            var r = AchievementManager.claim(SaveManager, a.id);
            if (r.ok) {
              AudioManager.play('coin');
              showToast(r.title + '! +' + r.reward + ' coins');
              self.renderAchievements();
              self.refreshAllCounters();
            }
          });
        }
        box.appendChild(card);
      });
    },

    renderSkins: function () {
      var box = $('skins-list');
      box.innerHTML = '';
      var self = this;
      if ($('tab-garage-skins')) $('tab-garage-skins').classList.toggle('active', this.garageTab === 'skins');
      if ($('tab-garage-vehicles')) $('tab-garage-vehicles').classList.toggle('active', this.garageTab === 'vehicles');

      // Sync LIVE 3D Rotating Garage Showroom Turntable!
      var stage = $('garage-3d-stage');
      if (stage && window.Garage3D && Garage3D.show) {
        var curSkin = getSelectedSkinObj();
        var curVeh = (GameConfig.VEHICLE_CATALOG || []).find(function (v) { return v.id === SaveManager.data.selectedHeroVehicle; }) || { id: 'sedan', len: 2, color: curSkin.body };
        Garage3D.show(stage, this.garageTab === 'vehicles'
          ? { type: curVeh.id, len: curVeh.len, color: curVeh.color, accent: '#ffffff', trim: '#111827' }
          : { type: 'sedan', len: 2, color: curSkin.body, accent: curSkin.accent, trim: curSkin.trim });
      }

      if (this.garageTab === 'vehicles') {
        var owned = SaveManager.data.ownedVehicles || [];
        var catalog = GameConfig.VEHICLE_CATALOG || [];
        catalog.forEach(function (veh) {
          var isOwned = owned.indexOf(veh.id) !== -1 || veh.price === 0;
          var isSel = SaveManager.data.selectedHeroVehicle === veh.id;
          var card = document.createElement('div');
          card.className = 'list-card' + (isSel ? ' equipped' : '');
          card.innerHTML =
            '<div class="skin-preview">' + renderCarSvg({ body: veh.color, accent: '#ffffff', trim: '#111827' }) + '</div>' +
            '<div class="lc-info"><div class="lc-title">' + veh.name + ' <span style="font-size:10px;color:#fde68a">[' + veh.cat + ']</span></div>' +
            '<div class="lc-desc">' + veh.desc + '</div></div>' +
            '<button class="mini-btn ' + (isSel ? 'gray' : (isOwned ? 'green' : 'primary')) + '">' +
              (isSel ? 'Selected' : (isOwned ? 'Owned' : (veh.price + ' ₹'))) +
            '</button>';
          card.querySelector('button').addEventListener('click', function () {
            if (!isOwned) {
              if (SaveManager.data.coins < veh.price) { AudioManager.play('bump'); showToast('Need ' + (veh.price - SaveManager.data.coins) + ' more coins!'); return; }
              SaveManager.data.coins -= veh.price;
              if (!SaveManager.data.ownedVehicles) SaveManager.data.ownedVehicles = [];
              SaveManager.data.ownedVehicles.push(veh.id);
              AudioManager.play('coin');
              showToast('Unlocked ' + veh.name + '!');
            }
            SaveManager.data.selectedHeroVehicle = veh.id;
            SaveManager.save();
            self.renderSkins();
            self.refreshAllCounters();
          });
          box.appendChild(card);
        });
        return;
      }

      var unlocked = SaveManager.data.unlockedSkins;
      var selected = SaveManager.data.selectedSkin;

      GameConfig.SKINS.forEach(function (skin) {
        var isUnlocked = unlocked.indexOf(skin.id) !== -1;
        var isSelected = selected === skin.id;
        var card = document.createElement('div');
        card.className = 'list-card' + (isSelected ? ' equipped' : '');
        var btnCls = isSelected ? 'gray' : (isUnlocked ? 'green' : 'primary');
        var btnTxt = isSelected ? 'Active' : (isUnlocked ? 'Equip' : (skin.price + ' ₹'));
        card.innerHTML =
          '<div class="skin-preview">' + renderCarSvg(skin) + '</div>' +
          '<div class="lc-info"><div class="lc-title">' + skin.name + '</div><div class="lc-desc">' + skin.desc + '</div></div>' +
          '<button class="mini-btn ' + btnCls + '">' + btnTxt + '</button>';
        var btn = card.querySelector('button');
        btn.addEventListener('click', function () {
          if (isSelected) return;
          var r = RewardManager.unlockSkin(SaveManager, skin.id);
          if (r.ok) {
            AudioManager.play(r.purchased ? 'coin' : 'click');
            if (window.Scene3D && Scene3D._initialized) Scene3D.refreshHeroSkin(skin);
            showToast(r.purchased ? ('Unlocked ' + skin.name + '!') : ('Equipped ' + skin.name));
            self.renderSkins();
            self.refreshAllCounters();
          } else {
            AudioManager.play('bump');
            showToast(r.reason);
          }
        });
        box.appendChild(card);
      });
    },

    renderShop: function () {
      var status = MonetizationAdapter.refreshStatus();
      $('shop-status-box').textContent = status.billingEnabled
        ? (status.serverVerification
          ? 'Google Play Billing 7.1.1 active with HTTPS server verification.'
          : 'Google Play Billing 7.1.1 linked. Awaiting server verification backend (BILLING_VERIFY_URL) before unlocking entitlements.')
        : 'Direct APK Build: Play Billing is isolated to the Google Play Store build. Play 100% free and earn coins from Levels, Daily Rewards, and Goals!';
      if (MonetizationAdapter.refreshCatalog) MonetizationAdapter.refreshCatalog();
      // Power-Up Coin Shop cards (100% free — buy with earned ₹ coins!)
      var puList = $('shop-powerups-list');
      if (puList) {
        puList.innerHTML = '';
        var selfShop = this;
        var inv = SaveManager.data.powerups || {};
        (GameConfig.POWERUPS || []).forEach(function (pu) {
          var qty = inv[pu.id] || 0;
          var iconId = pu.id === 'crane' ? 'ic-crane' : (pu.id === 'freeze' ? 'ic-snow' : 'ic-signal');
          var icoCls = pu.id === 'crane' ? 'gold' : (pu.id === 'freeze' ? 'sky' : 'emerald');
          var card = document.createElement('div');
          card.className = 'list-card';
          card.innerHTML =
            '<div class="lc-ico ' + icoCls + '"><svg class="ico-svg lg"><use href="#' + iconId + '"/></svg></div>' +
            '<div class="lc-info"><div class="lc-title">' + pu.name + ' <span style="font-size:10.5px;color:var(--emerald-bright)">• Owned: ' + qty + '</span></div>' +
            '<div class="lc-desc">' + pu.desc + '</div></div>' +
            '<button class="mini-btn primary">' + pu.price + ' ₹</button>';
          card.querySelector('button').addEventListener('click', function () {
            var res = GameManager.buyPowerup(pu.id);
            if (res.ok) {
              AudioManager.play('coin');
              showToast('Bought ' + pu.name + '! (' + res.qty + ' owned)');
              selfShop.renderShop();
              selfShop.refreshAllCounters();
            } else {
              AudioManager.play('bump');
              showToast(res.reason);
            }
          });
          puList.appendChild(card);
        });
      }
      var list = $('shop-packs-list');
      list.innerHTML = '';
      list.style.display = 'flex';
      list.style.flexDirection = 'column';
      list.style.gap = '10px';
      GameConfig.SHOP_PACKS.forEach(function (pack) {
        var owned = MonetizationAdapter.isEntitled(pack.id);
        var livePrice = (MonetizationAdapter.livePrices && MonetizationAdapter.livePrices[pack.id]) || pack.priceLabel;
        var card = document.createElement('div');
        card.className = 'list-card';
        card.innerHTML =
          '<div class="lc-ico"><svg class="ico-svg"><use href="#ic-coin"/></svg></div>' +
          '<div class="lc-info"><div class="lc-title">' + pack.title + (pack.amount ? ' (' + pack.amount + ')' : '') + '</div>' +
          '<div class="lc-desc">' + pack.desc + '</div></div>' +
          '<button class="mini-btn ' + (owned ? 'green' : (status.billingEnabled ? 'primary' : 'gray')) + '">' + (owned ? 'Owned' : livePrice) + '</button>';
        card.querySelector('button').addEventListener('click', function () {
          if (owned) { showToast('Already owned & verified!'); return; }
          MonetizationAdapter.purchaseProduct(pack.id).then(function (res) {
            showToast(res.reason || 'Billing unavailable.', 3000);
          });
        });
        list.appendChild(card);
      });
    },

    renderStats: function () {
      var s = SaveManager.data.stats;
      var completed = SaveManager.getCompletedCount();
      var stars = SaveManager.getTotalStars();
      var items = [
        ['Levels Cleared', completed + '/' + LevelData.getCount()],
        ['Total Stars', stars + '/' + (LevelData.getCount() * 3)],
        ['3-Star Clears', SaveManager.getThreeStarCount()],
        ['Total Moves', s.totalMoves],
        ['Coins Earned', s.totalCoinsEarned],
        ['Cars Cleared', s.totalCarsCleared],
        ['Hints Used', s.totalHints],
        ['Undos Used', s.totalUndos],
        ['Best Streak', s.bestWinStreak],
        ['Modes Won', SaveManager.getModesWonCount ? SaveManager.getModesWonCount() : 0],
        ['Daily Cleared', SaveManager.getDailyCompletedCount()]
      ];
      if (window.LocalTelemetry) {
        LocalTelemetry.flushPlaytime();
        var ts = LocalTelemetry.getSummary();
        items.push(['Sessions', ts.sessions]);
        items.push(['Play Time', ts.totalPlayMin + ' min']);
        items.push(['Optimal Rate', ts.optimalRatePct + '%']);
      }
      var grid = $('stats-grid');
      grid.innerHTML = '';
      items.forEach(function (it) {
        var box = document.createElement('div');
        box.className = 'stat-box';
        box.innerHTML = '<div class="val">' + it[1] + '</div><div class="lbl">' + it[0] + '</div>';
        grid.appendChild(box);
      });
      var rank = completed >= 100 ? 'Bharat Traffic Legend'
        : completed >= 50 ? 'Expressway Master'
        : completed >= 25 ? 'Metro Navigator'
        : completed >= 10 ? 'City Driver'
        : 'Street Rookie';
      $('stats-rank-box').textContent = 'Current Rank: ' + rank;

      // Weekly Missions
      var wBox = $('weekly-list');
      if (wBox && Array.isArray(GameConfig.WEEKLY_MISSIONS)) {
        wBox.innerHTML = '';
        var metrics = AchievementManager.getMetrics(SaveManager);
        var claimedW = SaveManager.data.claimedWeekly || {};
        GameConfig.WEEKLY_MISSIONS.forEach(function (wm) {
          var cur = Math.min(wm.goal, metrics[wm.metric] || 0);
          var done = cur >= wm.goal;
          var isCl = !!claimedW[wm.id];
          var el = document.createElement('div');
          el.className = 'list-card';
          el.innerHTML =
            '<div class="lc-info"><div class="lc-title">' + wm.title + '</div>' +
            '<div class="lc-desc">' + wm.desc + ' • +' + wm.reward + ' coins (' + cur + '/' + wm.goal + ')</div></div>' +
            (isCl ? '<span class="mini-btn gray">Done</span>' : (done ? '<button class="mini-btn green">Claim</button>' : '<span class="mini-btn gray">' + cur + '/' + wm.goal + '</span>'));
          var b = el.querySelector('button');
          if (b) {
            b.addEventListener('click', function () {
              if (!SaveManager.data.claimedWeekly) SaveManager.data.claimedWeekly = {};
              SaveManager.data.claimedWeekly[wm.id] = true;
              SaveManager.data.coins += wm.reward;
              SaveManager.data.stats.totalCoinsEarned += wm.reward;
              SaveManager.save();
              AudioManager.play('coin');
              showToast(wm.title + ' claimed! +' + wm.reward + ' coins');
              UIManager.renderStats();
              UIManager.refreshAllCounters();
            });
          }
          wBox.appendChild(el);
        });
      }

      // Honest Device-Local Best Scores
      var lbBox = $('local-board-list');
      if (lbBox) {
        lbBox.innerHTML = '';
        var scores = SaveManager.data.localScores || [];
        if (!scores.length) {
          lbBox.innerHTML = '<div class="lc-desc">Complete levels to record your local best scores on this device.</div>';
        } else {
          scores.slice(0, 6).forEach(function (sc, idx) {
            var row = document.createElement('div');
            row.className = 'list-card';
            row.style.padding = '8px 12px';
            row.innerHTML = '<div style="font-weight:900;color:#fde047;width:24px">#' + (idx + 1) + '</div>' +
              '<div class="lc-info"><div class="lc-title" style="font-size:12px">' + sc.label + '</div><div class="lc-desc">' + sc.date + '</div></div>' +
              '<div style="font-weight:900;color:#4ade80">' + sc.score + '</div>';
            lbBox.appendChild(row);
          });
        }
      }
    },

    _bindGlobalNav: function () {
      var self = this;
      document.querySelectorAll('[data-nav]').forEach(function (el) {
        el.addEventListener('click', function () {
          AudioManager.unlock();
          AudioManager.play('click');
          self.showScreen(el.dataset.nav);
        });
      });
    },

    _bindControls: function () {
      var self = this;

      // Quick Sound Mute Toggle on Main Menu
      if ($('btn-quick-sound')) {
        $('btn-quick-sound').addEventListener('click', function () {
          AudioManager.unlock();
          var s = SaveManager.data.settings;
          var nextOn = !(s.musicEnabled || s.sfxEnabled);
          s.musicEnabled = nextOn;
          s.sfxEnabled = nextOn;
          SaveManager.save();
          AudioManager.applySettings(s);
          if (nextOn) AudioManager.play('click');
          self._updateQuickSoundIcon();
          showToast(nextOn ? 'Sound ON' : 'Sound MUTED');
        });
      }

      // Mode category filter tabs
      document.querySelectorAll('.mode-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          AudioManager.play('click');
          self.modeFilter = tab.dataset.cat;
          self.renderPlay();
        });
      });

      // Environment tabs
      document.querySelectorAll('.env-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          AudioManager.play('click');
          self.levelFilter = tab.dataset.env;
          self.renderLevels();
        });
      });

      // Gameplay HUD buttons
      $('btn-hud-pause').addEventListener('click', function () {
        AudioManager.play('click');
        GameManager.pause();
        self.showScreen('pause');
      });
      $('btn-hud-undo').addEventListener('click', function () {
        var r = GameManager.undo();
        if (r.ok) {
          AudioManager.play('undo');
          Scene3D.clearHint();
          Scene3D.syncVehicles(GameManager.vehicles);
          self.renderHUD();
        } else if (r.reason && GameManager.history.length > 0) {
          AudioManager.play('bump');
          showToast(r.reason, 2200);
        }
      });
      $('btn-hud-restart').addEventListener('click', function () {
        AudioManager.play('click');
        if (GameManager.moves > 0 && $('confirm-restart')) {
          $('confirm-restart').classList.add('active');
          return;
        }
        GameManager.restart();
        if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
        Scene3D.loadBoard(GameManager.currentLevel, GameManager.vehicles, getSelectedSkinObj());
        self.renderHUD();
      });
      if ($('btn-restart-cancel')) {
        $('btn-restart-cancel').addEventListener('click', function () {
          $('confirm-restart').classList.remove('active');
        });
      }
      if ($('btn-restart-yes')) {
        $('btn-restart-yes').addEventListener('click', function () {
          $('confirm-restart').classList.remove('active');
          AudioManager.play('click');
          GameManager.restart();
          if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
          Scene3D.loadBoard(GameManager.currentLevel, GameManager.vehicles, getSelectedSkinObj());
          self.renderHUD();
        });
      }
      $('btn-hud-horn').addEventListener('click', function () {
        AudioManager.unlock();
        var hType = (GameManager.currentLevel && GameManager.currentLevel.heroVehicle) || 'sedan';
        if (AudioManager.playHornFor) AudioManager.playHornFor(hType);
        else AudioManager.play('horn');
        if (window.Scene3D && Scene3D.honkHeroBounce) Scene3D.honkHeroBounce();
      });
      if ($('btn-hud-signal')) {
        $('btn-hud-signal').addEventListener('click', function () {
          AudioManager.unlock();
          var sr = GameManager.toggleSignal();
          if (!sr.ok) return;
          AudioManager.play('click');
          if (window.Scene3D && Scene3D.setSignalState) Scene3D.setSignalState(sr.signalOpen);
          showToast(sr.signalOpen ? 'Signal GREEN! Clear to exit!' : 'Signal RED!', 1400);
          self.renderHUD();
          // If the exit path is already unobstructed and player switched GREEN, celebrate exit (respecting Phatak!)
          if (sr.signalOpen && PuzzleSolver.canTargetExit(GameManager.vehicles, GameManager.currentLevel.gridSize, GameManager.currentLevel.exitRow)) {
            if (GameManager.completeSignalExit()) {
              AudioManager.play('exit');
              self.flashTurboOverlay();
              if (window.BTE_FINALIZE_EXIT_RUN) window.BTE_FINALIZE_EXIT_RUN();
              Scene3D.triggerExitSequence(function () {
                var winData = GameManager.finalizeWin();
                AudioManager.play('win');
                UIManager.renderWin(winData);
              });
            } else if (GameManager.hasPhatak && !GameManager.phatakOpen) {
              showToast('Signal GREEN! Wait for Railway Phatak to open.', 2200);
            }
          }
        });
      }
      if ($('tab-garage-skins')) $('tab-garage-skins').addEventListener('click', function () { self.garageTab = 'skins'; self.renderSkins(); });
      if ($('tab-garage-vehicles')) $('tab-garage-vehicles').addEventListener('click', function () { self.garageTab = 'vehicles'; self.renderSkins(); });
      if ($('btn-pu-crane')) {
        $('btn-pu-crane').addEventListener('click', function () {
          AudioManager.unlock();
          var inv = SaveManager.data.powerups || {};
          if ((inv.crane || 0) <= 0) { AudioManager.play('bump'); showToast('No Crane Lift left! Buy in Shop (120 ₹)'); return; }
          GameManager.craneArmed = !GameManager.craneArmed;
          if (Scene3D.setCraneArmed) Scene3D.setCraneArmed(GameManager.craneArmed);
          AudioManager.play('click');
          showToast(GameManager.craneArmed ? 'Tap any blocking vehicle to lift it off the road.' : 'Crane cancelled.', 2200);
          self.renderHUD();
        });
      }
      if ($('btn-pu-freeze')) {
        $('btn-pu-freeze').addEventListener('click', function () {
          AudioManager.unlock();
          var fr = GameManager.useTimeFreeze();
          if (fr.ok) {
            if (AudioManager.playFreezeChime) AudioManager.playFreezeChime();
            self.spawnPopup('TIME FROZEN +10s', { x: window.innerWidth / 2, y: 180 }, 'turbo');
            self.renderHUD();
          } else { AudioManager.play('bump'); showToast(fr.reason); }
        });
      }
      if ($('btn-pu-green')) {
        $('btn-pu-green').addEventListener('click', function () {
          AudioManager.unlock();
          var gr = GameManager.useSignalSkip();
          if (gr.ok) {
            AudioManager.play('unlock');
            if (Scene3D.setSignalState) Scene3D.setSignalState(true);
            if (gr.openedPhatak && Scene3D.setPhatakState) Scene3D.setPhatakState(true, true);
            self.spawnPopup(gr.openedPhatak ? 'GREEN + GATE OPEN' : 'FREE GREEN', { x: window.innerWidth / 2, y: 200 }, 'turbo');
            self.renderHUD();
            if (PuzzleSolver.canTargetExit(GameManager.vehicles, GameManager.currentLevel.gridSize, GameManager.currentLevel.exitRow)) {
              if (GameManager.completeSignalExit()) {
                AudioManager.play('exit');
                self.flashTurboOverlay();
                if (window.BTE_FINALIZE_EXIT_RUN) window.BTE_FINALIZE_EXIT_RUN();
                Scene3D.triggerExitSequence(function () {
                  var winData = GameManager.finalizeWin();
                  AudioManager.play('win');
                  UIManager.renderWin(winData);
                });
              }
            }
          } else { AudioManager.play('bump'); showToast(gr.reason); }
        });
      }
      if ($('btn-win-share')) {
        $('btn-win-share').addEventListener('click', function () {
          self.shareVictoryCard();
        });
      }
      if ($('btn-spin-wheel')) {
        $('btn-spin-wheel').addEventListener('click', function () {
          AudioManager.unlock();
          self.spinLuckyWheel();
        });
      }
      if ($('btn-chest-open')) {
        $('btn-chest-open').addEventListener('click', function () {
          AudioManager.unlock();
          self.openMysteryChest();
        });
      }
      $('btn-hud-hint').addEventListener('click', function () {
        AudioManager.unlock();
        var r = GameManager.requestHint(true);
        if (r.ok) {
          AudioManager.play('hint');
          Scene3D.showHint(r.hint);
          showToast('Follow the green glowing arrow!', 2400);
          self.renderHUD();
        } else {
          AudioManager.play('bump');
          showToast(r.reason || 'Hint unavailable.');
        }
      });

      // Pause Menu
      $('btn-pause-resume').addEventListener('click', function () {
        AudioManager.play('click'); GameManager.resume(); self.showScreen('gameplay');
      });
      $('btn-pause-restart').addEventListener('click', function () {
        AudioManager.play('click'); GameManager.restart();
        Scene3D.loadBoard(GameManager.currentLevel, GameManager.vehicles, getSelectedSkinObj());
        self.showScreen('gameplay');
      });
      $('btn-pause-settings').addEventListener('click', function () {
        AudioManager.play('click'); self.showScreen('settings');
      });
      $('btn-pause-levels').addEventListener('click', function () {
        AudioManager.play('click'); self.showScreen('levels');
      });
      $('btn-pause-menu').addEventListener('click', function () {
        AudioManager.play('click'); self.showScreen('menu');
      });

      // Win Screen (supports chained modes & career progression!)
      $('btn-win-next').addEventListener('click', function () {
        var lr = GameManager.lastResult;
        if (lr && lr.hasNext) {
          var nextRes = GameManager.advanceChainOrNext();
          if (nextRes && nextRes.ok) {
            if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
            Scene3D.loadBoard(nextRes.level, GameManager.vehicles, getSelectedSkinObj());
            self.showScreen('gameplay');
            self.renderHUD();
            return;
          }
        }
        self.showScreen('play');
      });
      $('btn-win-replay').addEventListener('click', function () {
        var lv = GameManager.currentLevel;
        if (lv && lv.isDaily) self.startDailyChallenge();
        else if (lv) {
          var rr = GameManager.loadLevelById(lv.id, GameManager.activeMode);
          if (rr.ok) {
            if (window.BTE_RESET_RUN) window.BTE_RESET_RUN();
            Scene3D.loadBoard(rr.level, GameManager.vehicles, getSelectedSkinObj());
            self.showScreen('gameplay');
            self.renderHUD();
          }
        }
      });
      $('btn-win-menu').addEventListener('click', function () {
        AudioManager.play('click'); self.showScreen('menu');
      });

      // Fail Screen
      $('btn-fail-undo').addEventListener('click', function () {
        var r = GameManager.undo();
        if (r.ok) { AudioManager.play('undo'); Scene3D.syncVehicles(GameManager.vehicles); self.showScreen('gameplay'); }
      });
      $('btn-fail-retry').addEventListener('click', function () {
        AudioManager.play('click'); GameManager.restart();
        Scene3D.loadBoard(GameManager.currentLevel, GameManager.vehicles, getSelectedSkinObj());
        self.showScreen('gameplay');
      });
      $('btn-fail-hint').addEventListener('click', function () {
        if (GameManager.history.length === 0) { showToast('No move to undo. Tap Retry.'); return; }
        var undoRes = GameManager.undo();
        if (!undoRes.ok) { showToast('Tap Retry Level.'); return; }
        Scene3D.syncVehicles(GameManager.vehicles);
        var r = GameManager.requestHint(true);
        if (r.ok) {
          AudioManager.play('hint'); Scene3D.showHint(r.hint);
          self.showScreen('gameplay');
          showToast('Undid last move! Follow the green arrow.');
        } else {
          self.showScreen('gameplay');
          showToast(r.reason || 'Tap Retry Level.');
        }
      });
      $('btn-fail-levels').addEventListener('click', function () {
        AudioManager.play('click'); self.showScreen('levels');
      });

      // Settings & Stats Back
      $('btn-settings-back').addEventListener('click', function () { AudioManager.play('click'); self.handleBack(); });
      if ($('btn-stats-back')) $('btn-stats-back').addEventListener('click', function () { AudioManager.play('click'); self.handleBack(); });

      $('tog-music').addEventListener('click', function () {
        var s = SaveManager.data.settings; s.musicEnabled = !s.musicEnabled;
        SaveManager.save(); AudioManager.applySettings(s); AudioManager.play('click');
        self.renderSettings(); self._updateQuickSoundIcon();
      });
      $('rng-music').addEventListener('input', function (e) {
        var s = SaveManager.data.settings; s.musicVolume = Number(e.target.value) / 100;
        SaveManager.save(); AudioManager.applySettings(s);
      });
      $('tog-sfx').addEventListener('click', function () {
        var s = SaveManager.data.settings; s.sfxEnabled = !s.sfxEnabled;
        SaveManager.save(); AudioManager.applySettings(s);
        self.renderSettings(); self._updateQuickSoundIcon();
      });
      $('rng-sfx').addEventListener('input', function (e) {
        var s = SaveManager.data.settings; s.sfxVolume = Number(e.target.value) / 100;
        SaveManager.save(); AudioManager.applySettings(s);
      });
      $('tog-haptics').addEventListener('click', function () {
        var s = SaveManager.data.settings; s.hapticsEnabled = !s.hapticsEnabled;
        SaveManager.save(); AudioManager.applySettings(s); AudioManager.play('click');
        self.renderSettings();
      });
      document.querySelectorAll('.seg-btn[data-quality]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = SaveManager.data.settings; s.quality = btn.dataset.quality;
          SaveManager.save(); if (window.Scene3D) Scene3D.setQuality(s.quality);
          AudioManager.play('click'); self.renderSettings();
          showToast('Graphics: ' + GameConfig.GRAPHICS_PRESETS[s.quality].label);
        });
      });
      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var s = SaveManager.data.settings; s.language = btn.dataset.lang;
          SaveManager.save();
          if (window.I18n) I18n.setLang(s.language);
          AudioManager.play('click'); self.applyLanguage(); self.renderSettings(); self.refreshAllCounters();
          showToast(s.language === 'hi' ? 'भाषा: हिन्दी' : 'Language: English');
        });
      });
      if ($('tog-reduce-motion')) {
        $('tog-reduce-motion').addEventListener('click', function () {
          var s = SaveManager.data.settings; s.reduceMotion = !s.reduceMotion;
          SaveManager.save(); if (window.Scene3D) Scene3D.setMotionPrefs(s.reduceMotion, s.batterySaver);
          AudioManager.play('click'); self.renderSettings();
        });
      }
      if ($('tog-battery')) {
        $('tog-battery').addEventListener('click', function () {
          var s = SaveManager.data.settings; s.batterySaver = !s.batterySaver;
          SaveManager.save(); if (window.Scene3D) Scene3D.setMotionPrefs(s.reduceMotion, s.batterySaver);
          AudioManager.play('click'); self.renderSettings();
        });
      }

      // Reset Confirmation
      $('btn-reset-save').addEventListener('click', function () {
        AudioManager.play('click'); $('confirm-reset').classList.add('active');
      });
      $('btn-confirm-cancel').addEventListener('click', function () {
        $('confirm-reset').classList.remove('active');
      if ($('confirm-restart')) $('confirm-restart').classList.remove('active');
      });
      $('btn-confirm-yes').addEventListener('click', function () {
        SaveManager.resetAll(); AudioManager.applySettings(SaveManager.data.settings);
        if (window.Scene3D) { Scene3D.setQuality(SaveManager.data.settings.quality); Scene3D.refreshHeroSkin(GameConfig.SKINS[0]); }
        $('confirm-reset').classList.remove('active');
      if ($('confirm-restart')) $('confirm-restart').classList.remove('active'); self.refreshAllCounters();
        showToast('Progress reset.'); self.showScreen('menu');
      });

      // Daily Rewards
      $('btn-claim-daily').addEventListener('click', function () {
        var r = RewardManager.claimDailyReward(SaveManager);
        if (r.ok) {
          AudioManager.play('coin'); showToast('Day ' + r.day + ' claimed! +' + r.coins + ' coins');
          self.renderDaily(); self.refreshAllCounters();
        }
      });
      $('btn-play-daily-card').addEventListener('click', function () { self.startDailyChallenge(); });

      // Shop Ad status & Restore Purchases
      $('btn-shop-ad').addEventListener('click', function () {
        MonetizationAdapter.showRewardedAd('shop_bonus').then(function (res) {
          showToast(res.reason || 'Ads disabled offline.', 3200);
        });
      });
      if ($('btn-shop-restore')) {
        $('btn-shop-restore').addEventListener('click', function () {
          MonetizationAdapter.restorePurchases().then(function (res) {
            showToast(res.reason || 'Restore unavailable.', 3000);
          });
        });
      }
      if (window.MonetizationAdapter) {
        MonetizationAdapter.onBillingEvent = function (evt) {
          if (!evt) return;
          if (evt.event === 'catalog' && UIManager.currentScreen === 'shop') UIManager.renderShop();
          else if ((evt.event === 'purchased' || evt.event === 'restored') && evt.verified) {
            AudioManager.play('coin');
            showToast('Verified & unlocked!', 2800);
            if (UIManager.currentScreen === 'shop') UIManager.renderShop();
          } else if (evt.message) {
            showToast(evt.message, 3200);
          }
        };
      }

      // OTA Update Controls (Settings, About, Modal)
      function triggerUpdateCheck(manual) {
        if (!window.UpdateClient) return;
        showToast('Checking for updates...', 1800);
        UpdateClient.checkForUpdates(manual);
      }
      if ($('btn-check-updates')) $('btn-check-updates').addEventListener('click', function () { triggerUpdateCheck(true); });
      if ($('btn-about-updates')) $('btn-about-updates').addEventListener('click', function () { triggerUpdateCheck(true); });
      if ($('btn-upd-check')) $('btn-upd-check').addEventListener('click', function () { triggerUpdateCheck(true); });
      if ($('btn-upd-later')) {
        $('btn-upd-later').addEventListener('click', function () {
          if (window.UpdateClient && UpdateClient.latestManifest && UpdateClient.latestManifest.mandatory) {
            showToast('This update is mandatory to continue.');
            return;
          }
          $('modal-update').classList.remove('active');
        });
      }
      if ($('btn-upd-download')) {
        $('btn-upd-download').addEventListener('click', function () {
          if (window.UpdateClient && UpdateClient.latestManifest) {
            $('upd-progress-wrap').classList.remove('hidden');
            $('btn-upd-cancel').classList.remove('hidden');
            $('btn-upd-download').disabled = true;
            $('upd-status').textContent = 'Starting secure HTTPS download...';
            UpdateClient.downloadUpdate(UpdateClient.latestManifest);
          }
        });
      }
      if ($('btn-upd-cancel')) {
        $('btn-upd-cancel').addEventListener('click', function () {
          if (window.UpdateClient) UpdateClient.cancelDownload();
        });
      }
      if ($('btn-upd-install')) {
        $('btn-upd-install').addEventListener('click', function () {
          if (window.UpdateClient) UpdateClient.installUpdate();
        });
      }

      if (window.UpdateClient) {
        UpdateClient.onEvent = function (evt) {
          if (!evt) return;
          if (evt.event === 'update_available') {
            $('upd-heading').textContent = evt.mandatory ? 'Mandatory Update' : 'Update Available';
            $('upd-badge').textContent = evt.mandatory ? 'REQUIRED' : 'OPTIONAL';
            $('upd-badge').style.background = evt.mandatory ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.2)';
            $('upd-badge').style.color = evt.mandatory ? '#fca5a5' : '#34d399';
            $('upd-badge').style.borderColor = evt.mandatory ? 'rgba(248,113,113,0.45)' : 'rgba(52,211,153,0.45)';
            $('upd-title').textContent = evt.title || 'New Version Ready';
            $('upd-cur-ver').textContent = 'v' + (evt.installedVersionName || UpdateClient.getInstalledVersion());
            $('upd-new-ver').textContent = 'v' + evt.versionName;
            $('upd-size-row').textContent = 'APK Size: ' + UpdateClient.formatBytes(evt.apkSize);

            var notesHtml = '';
            if (evt.releaseNotes) notesHtml += '<div>' + evt.releaseNotes.replace(/</g, '&lt;') + '</div>';
            if (Array.isArray(evt.newFeatures) && evt.newFeatures.length) {
              notesHtml += '<div style="margin-top:6px;color:#4ade80;font-weight:800">New Features:</div><ul style="margin:3px 0 0 16px;padding:0">' +
                evt.newFeatures.map(function (x) { return '<li>' + String(x).replace(/</g, '&lt;') + '</li>'; }).join('') + '</ul>';
            }
            if (Array.isArray(evt.bugFixes) && evt.bugFixes.length) {
              notesHtml += '<div style="margin-top:6px;color:#fde047;font-weight:800">Bug Fixes:</div><ul style="margin:3px 0 0 16px;padding:0">' +
                evt.bugFixes.map(function (x) { return '<li>' + String(x).replace(/</g, '&lt;') + '</li>'; }).join('') + '</ul>';
            }
            $('upd-notes-box').innerHTML = notesHtml || 'Performance improvements and bug fixes.';
            $('upd-progress-wrap').classList.add('hidden');
            $('btn-upd-install').classList.add('hidden');
            $('btn-upd-cancel').classList.add('hidden');
            $('btn-upd-download').classList.remove('hidden');
            $('btn-upd-download').disabled = false;
            $('btn-upd-later').classList.toggle('hidden', !!evt.mandatory);
            $('upd-status').textContent = 'SHA-256 & signing certificate will be verified automatically.';
            $('modal-update').classList.add('active');
          } else if (evt.event === 'up_to_date') {
            if (evt.code !== 'throttled') showToast('You are on the latest version (v' + UpdateClient.getInstalledVersion() + ')!');
          } else if (evt.event === 'progress') {
            $('upd-progress-wrap').classList.remove('hidden');
            $('upd-prog-fill').style.width = (evt.percent || 0) + '%';
            $('upd-prog-pct').textContent = (evt.percent || 0) + '%';
            $('upd-prog-speed').textContent = (evt.speedKbps || 0) + ' KB/s';
            $('upd-status').textContent = 'Downloading ' + UpdateClient.formatBytes(evt.downloaded) + ' / ' + UpdateClient.formatBytes(evt.total);
          } else if (evt.event === 'ready') {
            $('upd-prog-fill').style.width = '100%';
            $('upd-prog-pct').textContent = '100%';
            $('btn-upd-download').classList.add('hidden');
            $('btn-upd-cancel').classList.add('hidden');
            $('btn-upd-install').classList.remove('hidden');
            $('upd-status').textContent = evt.message || 'Verified! Ready to install.';
            showToast('Update verified! Tap Install Update.');
          } else if (evt.event === 'cancelled') {
            $('btn-upd-cancel').classList.add('hidden');
            $('btn-upd-download').disabled = false;
            $('upd-status').textContent = 'Download cancelled. You can retry anytime.';
          } else if (evt.event === 'permission_required' || evt.event === 'installer_launched') {
            $('upd-status').textContent = evt.message || '';
            showToast(evt.message || '', 3600);
          } else if (evt.event === 'error') {
            if (evt.code !== 'throttled' && evt.code !== 'disabled') {
              $('btn-upd-cancel').classList.add('hidden');
              $('btn-upd-download').disabled = false;
              $('upd-status').textContent = evt.message || 'Update failed.';
              showToast(evt.message || 'Could not check updates.', 3200);
            }
          }
        };
      }
    }
  };

  root.UIManager = UIManager;
})(typeof window !== 'undefined' ? window : globalThis);
