/* Bharat Traffic Escape - RewardManager (Daily Login, Skins, Coins, Hints) */
(function (root) {
  'use strict';

  var Config = (typeof module !== 'undefined' && module.exports)
    ? require('./config.js')
    : root.GameConfig;

  function parseDateDiffDays(prevStr, todayStr) {
    if (!prevStr) return 999;
    var p = new Date(prevStr + 'T00:00:00');
    var t = new Date(todayStr + 'T00:00:00');
    return Math.round((t.getTime() - p.getTime()) / (1000 * 60 * 60 * 24));
  }

  var RewardManager = {
    getDailyRewardState: function (saveMgr, todayStr) {
      var today = todayStr || saveMgr.getTodayStr();
      var dr = saveMgr.data.dailyReward;
      var diff = parseDateDiffDays(dr.lastClaimDate, today);
      var canClaim = dr.lastClaimDate !== today;
      var nextDayIndex; // 1..7
      if (!canClaim) {
        nextDayIndex = dr.streak || 1;
      } else if (diff === 1) {
        nextDayIndex = dr.streak >= 7 ? 1 : dr.streak + 1;
      } else {
        nextDayIndex = 1;
      }
      return {
        canClaim: canClaim,
        claimedToday: !canClaim,
        currentStreak: dr.streak,
        activeDay: nextDayIndex,
        rewardToday: Config.DAILY_REWARDS[nextDayIndex - 1],
        days: Config.DAILY_REWARDS.map(function (r) {
          var status = 'locked';
          if (!canClaim) {
            if (r.day <= dr.streak) status = 'claimed';
          } else {
            if (r.day < nextDayIndex) status = 'claimed';
            else if (r.day === nextDayIndex) status = 'claimable';
          }
          return Object.assign({}, r, { status: status });
        })
      };
    },

    claimDailyReward: function (saveMgr, todayStr) {
      var today = todayStr || saveMgr.getTodayStr();
      var state = this.getDailyRewardState(saveMgr, today);
      if (!state.canClaim) return { ok: false, reason: 'Already claimed today.' };
      var coins = state.rewardToday.coins;
      saveMgr.data.dailyReward.lastClaimDate = today;
      saveMgr.data.dailyReward.streak = state.activeDay;
      saveMgr.data.coins += coins;
      saveMgr.data.stats.totalCoinsEarned += coins;
      saveMgr.save();
      return { ok: true, day: state.activeDay, coins: coins };
    },

    unlockSkin: function (saveMgr, skinId) {
      var skin = Config.SKINS.find(function (s) { return s.id === skinId; });
      if (!skin) return { ok: false, reason: 'Skin not found.' };
      if (saveMgr.data.unlockedSkins.indexOf(skinId) !== -1) {
        saveMgr.data.selectedSkin = skinId;
        saveMgr.save();
        return { ok: true, equipped: true, purchased: false, skin: skin };
      }
      if (saveMgr.data.coins < skin.price) {
        return { ok: false, reason: 'Need ' + (skin.price - saveMgr.data.coins) + ' more coins.' };
      }
      saveMgr.data.coins -= skin.price;
      saveMgr.data.unlockedSkins.push(skinId);
      saveMgr.data.selectedSkin = skinId;
      saveMgr.save();
      return { ok: true, equipped: true, purchased: true, skin: skin };
    },

    selectSkin: function (saveMgr, skinId) {
      if (saveMgr.data.unlockedSkins.indexOf(skinId) === -1) {
        return { ok: false, reason: 'Skin is locked.' };
      }
      saveMgr.data.selectedSkin = skinId;
      saveMgr.save();
      return { ok: true, skinId: skinId };
    },

    consumeHint: function (saveMgr) {
      if (saveMgr.data.freeHints > 0) {
        saveMgr.data.freeHints--;
        saveMgr.data.stats.totalHints++;
        saveMgr.save();
        return { ok: true, usedFree: true, cost: 0 };
      }
      if (saveMgr.data.coins >= Config.HINT_COST) {
        saveMgr.data.coins -= Config.HINT_COST;
        saveMgr.data.stats.totalHints++;
        saveMgr.save();
        return { ok: true, usedFree: false, cost: Config.HINT_COST };
      }
      return { ok: false, reason: 'Need ' + Config.HINT_COST + ' coins for a hint.' };
    },

    computeLevelReward: function (level, stars, isFirstClear, isDaily) {
      var base = level.rewardCoins || 60;
      var starBonus = stars === 3 ? 40 : (stars === 2 ? 20 : 5);
      if (isDaily) return base + starBonus;
      if (isFirstClear) return base + starBonus;
      // Replay reward is smaller but still rewarding
      return Math.max(15, Math.round((base * 0.25) + (stars * 5)));
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = RewardManager;
  else root.RewardManager = RewardManager;
})(typeof window !== 'undefined' ? window : globalThis);
