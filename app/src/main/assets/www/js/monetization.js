/* Bharat Traffic Escape - Clean Monetization Adapter (Safe Disabled Mode) */
/* Never shows fake ads, never interrupts gameplay, ready for AdMob + Play Billing. */
(function (root) {
  'use strict';

  function getNativeMonetization() {
    if (typeof window !== 'undefined' && window.AndroidBridge &&
        typeof window.AndroidBridge.getMonetizationStatus === 'function') {
      try {
        return JSON.parse(window.AndroidBridge.getMonetizationStatus());
      } catch (e) { /* fall back */ }
    }
    return {
      provider: 'disabled',
      adsEnabled: false,
      billingEnabled: false,
      testMode: true,
      note: 'Offline build: AdMob and Google Play Billing SDKs are not linked yet.'
    };
  }

  var MonetizationAdapter = {
    status: getNativeMonetization(),

    refreshStatus: function () {
      this.status = getNativeMonetization();
      return this.status;
    },

    isAdsEnabled: function () {
      return !!(this.status && this.status.adsEnabled);
    },

    isBillingEnabled: function () {
      return !!(this.status && this.status.billingEnabled);
    },

    isRewardedAdAvailable: function () {
      return this.isAdsEnabled();
    },

    /**
     * Request a rewarded ad for an optional hint or bonus coins.
     * In safe disabled mode, returns rewarded:false with an honest message.
     */
    showRewardedAd: function (placement) {
      if (!this.isAdsEnabled()) {
        return Promise.resolve({
          shown: false,
          rewarded: false,
          placement: placement,
          reason: 'Ads are not connected in this offline build. Earn free coins by completing levels, Daily Rewards, and Achievements.'
        });
      }
      if (typeof window !== 'undefined' && window.AndroidBridge &&
          typeof window.AndroidBridge.showRewardedAd === 'function') {
        return new Promise(function (resolve) {
          var cbName = '_bteRewardCb_' + Date.now();
          window[cbName] = function (resJson) {
            delete window[cbName];
            try { resolve(JSON.parse(resJson)); }
            catch (e) { resolve({ shown: false, rewarded: false, reason: 'Invalid callback payload' }); }
          };
          window.AndroidBridge.showRewardedAd(placement, cbName);
        });
      }
      return Promise.resolve({ shown: false, rewarded: false, reason: 'Native ad bridge unavailable.' });
    },

    /**
     * Interstitial ad hook placed strictly at natural level-end breaks.
     * Respects Remove Ads flag and never fires during active gameplay.
     */
    maybeShowInterstitial: function (adsRemoved) {
      if (adsRemoved || !this.isAdsEnabled()) {
        return Promise.resolve({ shown: false, reason: adsRemoved ? 'ads_removed' : 'disabled' });
      }
      return Promise.resolve({ shown: false, reason: 'no_adapter' });
    },

    /**
     * Purchase hook for Google Play Billing products.
     */
    purchaseProduct: function (productId) {
      if (!this.isBillingEnabled()) {
        return Promise.resolve({
          success: false,
          productId: productId,
          reason: 'Google Play Billing is not configured in this offline build. See MONETIZATION_SETUP.md to enable live billing.'
        });
      }
      return Promise.resolve({ success: false, productId: productId, reason: 'Billing adapter not bound.' });
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MonetizationAdapter;
  else root.MonetizationAdapter = MonetizationAdapter;
})(typeof window !== 'undefined' ? window : globalThis);
