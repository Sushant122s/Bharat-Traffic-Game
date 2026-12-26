/* Bharat Traffic Escape V5.0.0 - Strictly Offline Local Session Analytics */
/* Zero external network requests, zero tracking — stored purely on the player's device. */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'bte_local_analytics_v1';

  function defaultData() {
    return { sessions: 0, totalPlaySec: 0, totalWins: 0, optimalWins: 0, modePlays: {}, lastActiveAt: Date.now() };
  }

  var LocalTelemetry = {
    data: defaultData(),
    _sessionStartMs: Date.now(),

    init: function () {
      try {
        if (typeof localStorage !== 'undefined') {
          var raw = localStorage.getItem(STORAGE_KEY);
          if (raw) this.data = Object.assign(defaultData(), JSON.parse(raw));
        }
      } catch (e) { this.data = defaultData(); }
      this.data.sessions = (this.data.sessions || 0) + 1;
      this.data.lastActiveAt = Date.now();
      this._sessionStartMs = Date.now();
      this.persist();
    },

    recordModeStart: function (modeId) {
      if (!modeId) return;
      this.data.modePlays[modeId] = (this.data.modePlays[modeId] || 0) + 1;
      this.persist();
    },

    recordWin: function (isOptimal) {
      this.data.totalWins = (this.data.totalWins || 0) + 1;
      if (isOptimal) this.data.optimalWins = (this.data.optimalWins || 0) + 1;
      this.persist();
    },

    flushPlaytime: function () {
      var now = Date.now();
      var deltaSec = Math.max(0, Math.min(3600, Math.round((now - this._sessionStartMs) / 1000)));
      this._sessionStartMs = now;
      this.data.totalPlaySec = (this.data.totalPlaySec || 0) + deltaSec;
      this.data.lastActiveAt = now;
      this.persist();
    },

    getSummary: function () {
      var plays = this.data.modePlays || {};
      var fav = 'classic';
      var maxP = 0;
      Object.keys(plays).forEach(function (k) {
        if (plays[k] > maxP) { maxP = plays[k]; fav = k; }
      });
      var optRate = this.data.totalWins > 0
        ? Math.round((this.data.optimalWins / this.data.totalWins) * 100)
        : 0;
      return {
        sessions: this.data.sessions || 1,
        totalPlayMin: Math.round((this.data.totalPlaySec || 0) / 60),
        optimalRatePct: optRate,
        favoriteMode: fav
      };
    },

    persist: function () {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
        }
      } catch (e) { /* ignore quota issues */ }
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LocalTelemetry;
  else root.LocalTelemetry = LocalTelemetry;
})(typeof window !== 'undefined' ? window : globalThis);
