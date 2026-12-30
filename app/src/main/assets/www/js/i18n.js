/* Bharat Traffic Escape v4.0 - English & Hindi (EN / हिन्दी) Localization */
(function (root) {
  'use strict';

  var STRINGS = {
    en: {
      play: 'Play Modes',
      continueLvl: 'Continue',
      levels: 'Levels',
      daily: 'Daily',
      garage: 'Garage',
      skins: 'Skins',
      goals: 'Goals',
      shop: 'Shop',
      settings: 'Settings',
      about: 'About',
      stats: 'Statistics',
      paused: 'Paused',
      resume: 'Resume',
      restart: 'Restart',
      undo: 'Undo',
      reset: 'Reset',
      horn: 'Horn',
      hint: 'Hint',
      signalRed: 'RED',
      signalGreen: 'GREEN',
      checkUpdates: 'Check for Updates',
      music: 'Music',
      sfx: 'Sound Effects',
      haptics: 'Vibration / Haptics',
      quality: 'Graphics Quality',
      language: 'Language',
      reduceMotion: 'Reduce Motion',
      batterySaver: 'Battery-Friendly Mode',
      resetProgress: 'Reset Progress',
      weeklyMissions: 'Weekly Missions',
      localBoard: 'Local Best Scores',
      shareWin: 'Share Result',
      roadCleared: 'Road Cleared!',
      nextLevel: 'Next Level →',
      replay: 'Replay',
      menu: 'Menu',
      craneLift: 'Crane Lift',
      timeFreeze: 'Time Freeze',
      freeGreen: 'Free Green',
      gateOpen: 'Gate Open',
      gateClosed: 'Gate Closed',
      luckySpin: 'Lucky Spin',
      claimReward: 'Claim Reward',
      restorePurchases: 'Restore Purchases',
      updateAvailable: 'Update Available',
      upToDate: 'Up to Date',
      garageVehicles: 'Vehicles',
      garageSkins: 'Skins',
      spinNow: 'Spin Now',
      cleanDrive: 'Clean Drive',
      allCoins: 'All 3 Coins',
      comboMaster: 'Combo x3+',
      openChest: 'Open Chest'
    },
    hi: {
      play: 'गेम मोड',
      continueLvl: 'जारी रखें',
      levels: 'लेवल',
      daily: 'डेली',
      garage: 'गैराज',
      skins: 'स्किन',
      goals: 'लक्ष्य',
      shop: 'शॉप',
      settings: 'सेटिंग्स',
      about: 'परिचय',
      stats: 'आँकड़े',
      paused: 'रुका हुआ',
      resume: 'जारी रखें',
      restart: 'फिर से शुरू',
      undo: 'पीछे जाएँ',
      reset: 'रीसेट',
      horn: 'हॉर्न',
      hint: 'मदद',
      signalRed: 'लाल',
      signalGreen: 'हरा',
      checkUpdates: 'अपडेट जाँचें',
      music: 'संगीत',
      sfx: 'ध्वनि प्रभाव',
      haptics: 'वाइब्रेशन',
      quality: 'ग्राफ़िक्स क्वालिटी',
      language: 'भाषा',
      reduceMotion: 'कम एनिमेशन',
      batterySaver: 'बैटरी सेवर मोड',
      resetProgress: 'प्रोग्रेस रीसेट करें',
      weeklyMissions: 'साप्ताहिक मिशन',
      localBoard: 'लोकल बेस्ट स्कोर',
      shareWin: 'रिज़ल्ट शेयर करें',
      roadCleared: 'रास्ता साफ़ हुआ!',
      nextLevel: 'अगला लेवल →',
      replay: 'फिर खेलें',
      menu: 'मेनू',
      craneLift: 'क्रेन लिफ्ट',
      timeFreeze: 'टाइम फ़्रीज़',
      freeGreen: 'फ़्री ग्रीन',
      gateOpen: 'फाटक खुला',
      gateClosed: 'फाटक बंद',
      luckySpin: 'लकी स्पिन',
      claimReward: 'इनाम लें',
      restorePurchases: 'खरीदारी वापस लाएँ',
      updateAvailable: 'नया अपडेट उपलब्ध',
      upToDate: 'अपडेटेड है',
      garageVehicles: 'गाड़ियाँ',
      garageSkins: 'स्किन',
      spinNow: 'अभी घुमाएँ',
      cleanDrive: 'क्लीन ड्राइव',
      allCoins: 'तीनों कॉइन',
      comboMaster: 'कॉम्बो x3+',
      openChest: 'चेस्ट खोलें'
    }
  };

  var I18n = {
    lang: 'en',
    setLang: function (code) {
      this.lang = STRINGS[code] ? code : 'en';
    },
    t: function (key, fallback) {
      var dict = STRINGS[this.lang] || STRINGS.en;
      return dict[key] || STRINGS.en[key] || fallback || key;
    },
    getAvailable: function () {
      return [
        { code: 'en', label: 'English' },
        { code: 'hi', label: 'हिन्दी' }
      ];
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = I18n;
  else root.I18n = I18n;
})(typeof window !== 'undefined' ? window : globalThis);
