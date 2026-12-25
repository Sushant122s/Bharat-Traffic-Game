/* Bharat Traffic Escape - AudioManager (Bundled OGG + Web Audio Synthesis Fallback) */
(function (root) {
  'use strict';

  var AudioManager = {
    ctx: null,
    musicAudio: null,
    sfxCache: {},
    unlocked: false,
    pausedBySystem: false,
    musicEnabled: true,
    musicVolume: 0.45,
    sfxEnabled: true,
    sfxVolume: 0.85,
    hapticsEnabled: true,
    rainNode: null,
    rainGain: null,
    rainActive: false,

    init: function (settings) {
      if (settings) this.applySettings(settings);
      // Pre-create lightweight HTML5 Audio loop for background music
      try {
        var bg = new Audio('audio/bgm_indian_lounge.ogg');
        bg.loop = true;
        bg.preload = 'auto';
        bg.volume = this.musicEnabled ? this.musicVolume : 0;
        this.musicAudio = bg;
      } catch (e) { /* web audio only fallback */ }
    },

    applySettings: function (settings) {
      this.musicEnabled = settings.musicEnabled !== false;
      this.musicVolume = typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.45;
      this.sfxEnabled = settings.sfxEnabled !== false;
      this.sfxVolume = typeof settings.sfxVolume === 'number' ? settings.sfxVolume : 0.85;
      this.hapticsEnabled = settings.hapticsEnabled !== false;
      this._updateMusicState();
      if (this.rainGain) {
        this.rainGain.gain.value = (this.rainActive && this.sfxEnabled && !this.pausedBySystem) ? (0.045 * this.sfxVolume) : 0;
      }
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

    setSystemPaused: function (paused) {
      this.pausedBySystem = !!paused;
      this._updateMusicState();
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
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
      }
      var vol = Math.max(0.001, (gainScale || 0.2) * this.sfxVolume);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },

    setRainAmbience: function (active) {
      this.rainActive = !!active;
      if (!active) {
        if (this.rainGain) this.rainGain.gain.value = 0;
        return;
      }
      var ctx = this._ensureCtx();
      if (!ctx) return;
      if (!this.rainNode) {
        try {
          var len = ctx.sampleRate * 2;
          var buf = ctx.createBuffer(1, len, ctx.sampleRate);
          var d = buf.getChannelData(0);
          for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
          var src = ctx.createBufferSource();
          src.buffer = buf; src.loop = true;
          var filt = ctx.createBiquadFilter();
          filt.type = 'bandpass'; filt.frequency.value = 950; filt.Q.value = 0.7;
          var g = ctx.createGain();
          g.gain.value = 0;
          src.connect(filt); filt.connect(g); g.connect(ctx.destination);
          src.start();
          this.rainNode = src; this.rainGain = g;
        } catch (e) { /* ignore */ }
      }
      if (this.rainGain) {
        this.rainGain.gain.value = (this.sfxEnabled && !this.pausedBySystem) ? (0.045 * this.sfxVolume) : 0;
      }
    },

    playHornFor: function (vehicleType) {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      if (vehicleType === 'bus' || vehicleType === 'truck' || vehicleType === 'fire_engine') {
        // Deep Indian diesel air horn
        this._tone(185, 180, 0.24, 'sawtooth', 0.08);
        this._tone(233, 228, 0.24, 'sawtooth', 0.07);
      } else if (vehicleType === 'ambulance' || vehicleType === 'police') {
        // Quick emergency siren chirp
        this._tone(660, 920, 0.14, 'triangle', 0.09);
        this._tone(920, 660, 0.14, 'triangle', 0.09, 0.14);
      } else if (vehicleType === 'auto' || vehicleType === 'e_rickshaw' || vehicleType === 'bike' || vehicleType === 'scooter') {
        // Nimble high double beep
        this._tone(620, 620, 0.07, 'square', 0.05);
        this._tone(620, 620, 0.07, 'square', 0.05, 0.1);
      } else {
        this.play('horn');
      }
      this.haptic('light');
    },

    play: function (name) {
      if (!this.sfxEnabled || this.pausedBySystem) return;
      switch (name) {
        case 'click':
          this._tone(540, 380, 0.06, 'triangle', 0.14);
          this.haptic('light');
          break;
        case 'grab':
          this._tone(240, 320, 0.055, 'sine', 0.11);
          this.haptic('light');
          break;
        case 'slide':
          this._tone(190, 260, 0.08, 'triangle', 0.10);
          break;
        case 'snap':
          this._tone(320, 180, 0.065, 'sine', 0.14);
          this.haptic('light');
          break;
        case 'brake':
          this._tone(780, 260, 0.12, 'sawtooth', 0.05);
          this.haptic('light');
          break;
        case 'engine':
          this._tone(95, 145, 0.11, 'sawtooth', 0.045);
          break;
        case 'bump':
          this._tone(145, 70, 0.11, 'sawtooth', 0.12);
          this._tone(90, 50, 0.09, 'square', 0.06, 0.02);
          this.haptic('medium');
          break;
        case 'horn':
          // Friendly Indian double-beep scooter/car horn
          this._tone(415, 415, 0.09, 'sawtooth', 0.07);
          this._tone(523, 523, 0.09, 'sawtooth', 0.06);
          this._tone(415, 415, 0.11, 'sawtooth', 0.07, 0.12);
          this._tone(523, 523, 0.11, 'sawtooth', 0.06, 0.12);
          break;
        case 'undo':
          this._tone(440, 280, 0.09, 'triangle', 0.13);
          this.haptic('light');
          break;
        case 'hint':
          this._tone(587, 880, 0.14, 'sine', 0.16);
          this._tone(880, 1175, 0.18, 'sine', 0.14, 0.09);
          this.haptic('light');
          break;
        case 'exit':
          this._tone(220, 620, 0.28, 'triangle', 0.14);
          this._tone(330, 880, 0.32, 'sine', 0.12, 0.06);
          this.haptic('medium');
          break;
        case 'win':
          // Bright celebratory major chord arpeggio
          this._tone(523.25, 523.25, 0.22, 'triangle', 0.17, 0.0);
          this._tone(659.25, 659.25, 0.22, 'triangle', 0.17, 0.09);
          this._tone(783.99, 783.99, 0.24, 'triangle', 0.18, 0.18);
          this._tone(1046.5, 1046.5, 0.48, 'sine', 0.20, 0.28);
          this.haptic('heavy');
          break;
        case 'fail':
          this._tone(340, 260, 0.18, 'sawtooth', 0.11, 0.0);
          this._tone(240, 150, 0.32, 'triangle', 0.13, 0.15);
          this.haptic('medium');
          break;
        case 'coin':
          this._tone(988, 1318, 0.10, 'sine', 0.14, 0.0);
          this._tone(1318, 1760, 0.18, 'sine', 0.14, 0.07);
          this.haptic('light');
          break;
        case 'star':
          this._tone(660, 990, 0.16, 'triangle', 0.16);
          break;
        default:
          break;
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = AudioManager;
  else root.AudioManager = AudioManager;
})(typeof window !== 'undefined' ? window : globalThis);
