/* Bharat Traffic Escape - AchievementManager */
(function (root) {
  'use strict';

  var Config = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.GameConfig;

  var AchievementManager = {
    getMetrics: function (saveMgr) {
      var d = saveMgr.data;
      return {
        completedCount: saveMgr.getCompletedCount(),
        totalStars: saveMgr.getTotalStars(),
        threeStarCount: saveMgr.getThreeStarCount(),
        dailyCompleted: saveMgr.getDailyCompletedCount(),
        modesWonCount: typeof saveMgr.getModesWonCount === 'function' ? saveMgr.getModesWonCount() : Object.keys(d.modesWon || {}).length,
        totalCoinsEarned: d.stats.totalCoinsEarned || 0,
        unlockedSkinsCount: d.unlockedSkins.length,
        totalMoves: d.stats.totalMoves
      };
    },

    getList: function (saveMgr) {
      var metrics = this.getMetrics(saveMgr);
      var claimed = saveMgr.data.claimedAchievements;
      return Config.ACHIEVEMENTS.map(function (a) {
        var current = metrics[a.metric] || 0;
        var done = current >= a.goal;
        var isClaimed = !!claimed[a.id];
        return Object.assign({}, a, {
          current: Math.min(current, a.goal),
          rawCurrent: current,
          completed: done,
          claimed: isClaimed,
          claimable: done && !isClaimed
        });
      });
    },

    getClaimableCount: function (saveMgr) {
      return this.getList(saveMgr).filter(function (a) { return a.claimable; }).length;
    },

    claim: function (saveMgr, achievementId) {
      var item = this.getList(saveMgr).find(function (a) { return a.id === achievementId; });
      if (!item || !item.claimable) {
        return { ok: false, reason: 'Achievement not claimable.' };
      }
      saveMgr.data.claimedAchievements[achievementId] = true;
      saveMgr.data.coins += item.reward;
      saveMgr.data.stats.totalCoinsEarned += item.reward;
      saveMgr.save();
      return { ok: true, reward: item.reward, title: item.title };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = AchievementManager;
  else root.AchievementManager = AchievementManager;
})(typeof window !== 'undefined' ? window : globalThis);
