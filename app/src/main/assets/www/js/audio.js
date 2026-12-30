/* Bharat Traffic Escape V5.0.0 - Studio Multi-Track AudioManager */
/* Streams real stereo OGG music, stereo rain ambience, & sampled SFX with Web Audio fallback. */
(function (root) {
  'use strict';

  var TRACKS = {
    city: 'audio/bgm_indian_lounge.ogg',
    highway: 'audio/bgm_highway_drive.ogg',
    night: 'audio/bgm_monsoon_night.ogg'
  };

  var SFX_FILES = {
    click: 'audio/sfx_click.ogg',
    bump: 'audio/sfx_bump.ogg',
    coin: 'audio/sfx_coin.ogg',
    win: 'audio/sfx_win.ogg',
    fail: 'audio/sfx_fail.ogg',
    unlock: 'audio/sfx_unlock.ogg',
    horn_car: 'audio/sfx_horn_car.ogg',
    horn_truck: 'audio/sfx_horn_truck.ogg',
    horn_auto: 'audio/sfx_horn_auto.ogg',
    siren: 'audio/sfx_siren.ogg'
  };

  var AudioManager = {
    ctx: null,
    musicAudio: null,
    currentTrackKey: 'city',
    rainAudio: null,
    cityAmbAudio: null,
    sfxPool: {},
    unlocked: false,
    pausedBySystem: false,
    musicEnabled: true,
    musicVolume: 0.45,
    sfxEnabled: true,
    sfxVolume: 0.85,
    hapticsEnabled: true,
    rainActive: false,
    cityAmbActive: false,

    init: function (settings) {
      if (settings) this.applySettings(settings);
      this._preloadSfx();
      this._createMusicEl(TRACKS.city);
      try {
        var r = new Audio('audio/amb_rain_stereo.ogg');
        r.loop = true;
        r.preload = 'metadata';
        r.volume = 0;
        this.rainAudio = r;
      } catch (e) { /* fallback */ }
      try {
        var ca = new Audio('audio/amb_city_traffic.ogg');
        ca.loop = true;
        ca.preload = 'metadata';
        ca.volume = 0;
        this.cityAmbAudio = ca;
      } catch (e) { /* fallback */ }
    },

    _preloadSfx: function () {
      var self = this;
      Object.keys(SFX_FILES).forEach(function (k) {
        try {
          var a = new Audio(SFX_FILES[k]);
          a.preload = 'auto';
          self.sfxPool[k] = a;
        } catch (e) { /* fallback */ }
      });
    },

    _createMusicEl: function (src) {
      try {
        var bg = new Audio(src);
        bg.loop = true;
        bg.preload = 'auto';
        bg.volume = this.musicEnabled ? this.musicVolume : 0;
        this.musicAudio = bg;
      } catch (e) { /* fallback */ }
    },

    setEnvironmentTrack: function (envId) {
      var key = 'city';
      if (envId === 'highway') key = 'highway';
      else if (envId === 'rainy_city' || envId === 'coastal_night' || envId === 'festival_city') key = 'night';
      if (key === this.currentTrackKey && this.musicAudio) return;
      this.currentTrackKey = key;
      try {
        if (this.musicAudio) this.musicAudio.pause();
        this._createMusicEl(TRACKS[key]);
        this._updateMusicState();
      } catch (e) { /* ignore */ }
    },

    applySettings: function (settings) {
      this.musicEnabled = settings.musicEnabled !== false;
      this.musicVolume = typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.45;
      this.sfxEnabled = settings.sfxEnabled !== false;
      this.sfxVolume = typeof settings.sfxVolume === 'number' ? settings.sfxVolume : 0.85;
      this.hapticsEnabled = settings.hapticsEnabled !== false;
      this._updateMusicState();
      this._updateRainState();
      this._updateCityAmbState();
    },

    unlock: function () {
      if (!this.unlocked) {
        try {
          var AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            if (!this.ctx) this.ctx = new AudioCtx();
            if (this.ctx.state === 'suspended') this.ctx.resume();
          }
          this.unlocked = true;
        } catch (e) { /* ignore */ }
      }
      this._updateMusicState();
      this._updateRainState();
      this._updateCityAmbState();
    },

    _updateMusicState: function () {
      if (!this.musicAudio) return;
      if (this.pausedBySystem || !this.musicEnabled || this.musicVolume <= 0.001) {
        this.musicAudio.pause();
        return;
      }
      this.musicAudio.volume = Math.max(0, Math.min(1, this.musicVolume));
      if (this.unlocked) {
        var p = this.musicAudio.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    },

    _updateRainState: function () {
      if (!this.rainAudio) return;
      if (!this.rainActive || this.pausedBySystem || !this.sfxEnabled || this.sfxVolume <= 0.001) {
        this.rainAudio.pause();
        return;
      }
      this.rainAudio.volume = Math.max(0, Math.min(1, this.sfxVolume * 0.45));
      if (this.unlocked) {
        var p = this.rainAudio.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    },

    setRainAmbience: function (active) {
      this.rainActive = !!active;
      this._updateRainState();
      this._updateCityAmbState();
    },

    _updateCityAmbState: function () {
      if (!this.cityAmbAudio) return;
      if (!this.cityAmbActive || this.rainActive || this.pausedBySystem || !this.sfxEnabled || this.sfxVolume <= 0.001) {
        this.cityAmbAudio.pause();
        return;
      }
      this.cityAmbAudio.volume = Math.max(0, Math.min(1, this.sfxVolume * 0.22));
      if (this.unlocked) {
        var p = this.cityAmbAudio.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    },

    setCityAmbience: function (active) {
      this.cityAmbActive = !!active;
      this._updateCityAmbState();
    },

    setSystemPaused: function (paused) {
      this.pausedBySystem = !!paused;
      this._updateMusicState();
      this._updateRainState();
      this._updateCityAmbState();
      if (this.ctx) {
        try {
          if (paused && this.ctx.state === 'running') this.ctx.suspend();
          else if (!paused && this.ctx.state === 'suspended') this.ctx.resume();
        } catch (e) { /* ignore */ }
      }
    },

    haptic: function (kind) {
      if (!this.hapticsEnabled) return;
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === 'function') {
          window.AndroidBridge.vibrate(kind || 'light');
        } else if (navigator && typeof navigator.vibrate === 'function') {
          var ms = kind === 'heavy' ? 40 : (kind === 'medium' ? 22 : 10);
          navigator.vibrate(ms);
        }
      } catch (e) { /* ignore */ }
    },

    _playSample: function (key) {
      var a = this.sfxPool[key];
      if (!a || !this.unlocked || !this.sfxEnabled || this.pausedBySystem) return false;
      try {
        a.currentTime = 0;
        a.volume = Math.max(0, Math.min(1, this.sfxVolume));
        var p = a.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
        return true;
      } catch (e) { return false; }
    },

    _ensureCtx: function () {
      if (!this.sfxEnabled || this.sfxVolume <= 0.001 || this.pausedBySystem) return null;
      try {
        if (!this.ctx) {
          var AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return null;
          this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return this.ctx;
      } catch (e) { return null; }
    },

    _tone: function (freq, endFreq, dur, type, gainScale, delay) {
      var ctx = this._ensureCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
      var vol = Math.max(0.001, (gainScale || 0.2) * this.sfxVolume);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.02);
    },

    playHornFor: function (vehicleType) {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      if (vehicleType === 'bus' || vehicleType === 'truck' || vehicleType === 'fire_engine') {
        if (!this._playSample('horn_truck')) this._tone(185, 180, 0.24, 'sawtooth', 0.08);
      } else if (vehicleType === 'ambulance' || vehicleType === 'police') {
        if (!this._playSample('siren')) this._tone(660, 920, 0.14, 'triangle', 0.09);
      } else if (vehicleType === 'auto' || vehicleType === 'e_rickshaw' || vehicleType === 'bike' || vehicleType === 'scooter') {
        if (!this._playSample('horn_auto')) this._tone(620, 620, 0.07, 'square', 0.05);
      } else {
        if (!this._playSample('horn_car')) this.play('horn');
      }
      this.haptic('light');
    },

    playComboChime: function (combo) {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      // Ascending pentatonic scale so fast chains sound wildly rewarding!
      var notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      var idx = Math.max(0, Math.min(notes.length - 1, (combo || 1) - 1));
      var f = notes[idx];
      this._tone(f, f * 1.04, 0.14, 'triangle', 0.14, 0);
      if (combo >= 3) this._tone(f * 1.5, f * 1.52, 0.16, 'sine', 0.08, 0.05);
    },

    playPhatakBell: function () {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      // Classic Indian railway crossing double clang-clang bell
      this._tone(1280, 1240, 0.22, 'triangle', 0.14, 0);
      this._tone(1920, 1880, 0.16, 'sine', 0.07, 0);
      this._tone(1280, 1240, 0.22, 'triangle', 0.14, 0.26);
      this.haptic('medium');
    },

    playCraneLift: function () {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      this._tone(220, 620, 0.28, 'sawtooth', 0.06, 0);
      this._tone(587, 988, 0.22, 'triangle', 0.13, 0.14);
      this.haptic('heavy');
    },

    playFreezeChime: function () {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      this._tone(1480, 2093, 0.18, 'sine', 0.12, 0);
      this._tone(1760, 2349, 0.22, 'sine', 0.10, 0.09);
      this.haptic('light');
    },

    playFeverStart: function () {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      this._tone(523, 784, 0.14, 'triangle', 0.15, 0);
      this._tone(659, 988, 0.16, 'triangle', 0.16, 0.08);
      this._tone(784, 1318, 0.24, 'sine', 0.16, 0.16);
      this.haptic('medium');
    },

    playRankUp: function () {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      this._tone(523, 523, 0.14, 'triangle', 0.16, 0);
      this._tone(659, 659, 0.14, 'triangle', 0.16, 0.12);
      this._tone(784, 784, 0.16, 'triangle', 0.17, 0.24);
      this._tone(1046, 1046, 0.34, 'sine', 0.20, 0.36);
      this.haptic('heavy');
    },

    playChestOpen: function () {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      this._tone(392, 587, 0.18, 'triangle', 0.15, 0);
      this._tone(784, 1175, 0.22, 'sine', 0.18, 0.15);
      this._tone(1046, 1568, 0.28, 'sine', 0.16, 0.28);
      this.haptic('heavy');
    },

    play: function (name) {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      switch (name) {
        case 'click':
          if (!this._playSample('click')) this._tone(540, 380, 0.06, 'triangle', 0.14);
          this.haptic('light'); break;
        case 'grab':
          this._tone(240, 320, 0.055, 'sine', 0.11); this.haptic('light'); break;
        case 'engine':
          this._tone(95, 145, 0.11, 'sawtooth', 0.045); break;
        case 'brake':
          this._tone(780, 260, 0.12, 'sawtooth', 0.05); this.haptic('light'); break;
        case 'slide':
          this._tone(190, 260, 0.08, 'triangle', 0.10); break;
        case 'snap':
          this._tone(320, 180, 0.065, 'sine', 0.14); this.haptic('light'); break;
        case 'bump':
          if (!this._playSample('bump')) this._tone(145, 70, 0.11, 'sawtooth', 0.12);
          this.haptic('medium'); break;
        case 'horn':
          if (!this._playSample('horn_car')) {
            this._tone(415, 415, 0.09, 'sawtooth', 0.07);
            this._tone(523, 523, 0.09, 'sawtooth', 0.06);
          }
          break;
        case 'undo':
          this._tone(440, 280, 0.09, 'triangle', 0.13); this.haptic('light'); break;
        case 'hint':
          this._tone(587, 880, 0.14, 'sine', 0.16);
          this._tone(880, 1175, 0.18, 'sine', 0.14, 0.09); this.haptic('light'); break;
        case 'exit':
          this._tone(220, 620, 0.28, 'triangle', 0.14);
          this._tone(330, 880, 0.32, 'sine', 0.12, 0.06); this.haptic('medium'); break;
        case 'win':
          if (!this._playSample('win')) {
            this._tone(523.25, 523.25, 0.22, 'triangle', 0.17, 0.0);
            this._tone(783.99, 783.99, 0.24, 'triangle', 0.18, 0.18);
          }
          this.haptic('heavy'); break;
        case 'fail':
          if (!this._playSample('fail')) this._tone(340, 260, 0.18, 'sawtooth', 0.11);
          this.haptic('medium'); break;
        case 'coin':
          if (!this._playSample('coin')) this._tone(988, 1318, 0.10, 'sine', 0.14);
          this.haptic('light'); break;
        case 'unlock':
          if (!this._playSample('unlock')) this._tone(440, 880, 0.18, 'triangle', 0.16);
          this.haptic('medium'); break;
        case 'star':
          this._tone(660, 990, 0.16, 'triangle', 0.16); break;
        default: break;
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = AudioManager;
  else root.AudioManager = AudioManager;
})(typeof window !== 'undefined' ? window : globalThis);
