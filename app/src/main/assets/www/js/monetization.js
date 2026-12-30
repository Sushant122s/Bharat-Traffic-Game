/* Bharat Traffic Escape v4.0 - Clean Monetization & Billing Architecture (Sandbox Mode) */
/* Never shows fake ads, never fakes purchase success, never hardcodes secret keys.
   Play Store builds use Google Play Billing (server-verified entitlements).
   Direct APK builds keep digital IAP cleanly disabled unless an approved provider is configured. */
(function (root) {
  'use strict';

  var PRODUCT_CATALOG = [
    { id: 'premium_upgrade', title: 'Premium Upgrade', type: 'non_consumable', priceLabel: 'Sandbox Pending', desc: 'Unlocks full ad-free experience, bonus garage skins & supporter badge.' },
    { id: 'remove_ads', title: 'Remove Ads', type: 'non_consumable', priceLabel: 'Sandbox Pending', desc: 'Removes all optional interstitial breaks permanently.' },
    { id: 'vehicle_pack', title: 'Premium Vehicle Pack', type: 'non_consumable', priceLabel: 'Sandbox Pending', desc: 'Cosmetic fleet pack: Premium SUV, EV Car, Fire Engine & Tractor skins.' },
    { id: 'skin_pack', title: 'Royal Skin Pack', type: 'non_consumable', priceLabel: 'Sandbox Pending', desc: 'Unlocks all 8 premium tricolor & coastal paint liveries.' },
    { id: 'extra_levels', title: 'Festival & Highway Pack', type: 'non_consumable', priceLabel: 'Sandbox Pending', desc: 'Future curated bonus puzzle expansion pack.' },
    { id: 'supporter_edition', title: 'Supporter Edition', type: 'non_consumable', priceLabel: 'Sandbox Pending', desc: 'Support indie creator Sushant Pandey — cosmetic badge only, zero pay-to-win.' }
  ];

  function getNativeMonetization() {
    if (typeof window !== 'undefined' && window.AndroidBridge &&
        typeof window.AndroidBridge.getMonetizationStatus === 'function') {
      try {
        return JSON.parse(window.AndroidBridge.getMonetizationStatus());
      } catch (e) { /* fall back */ }
    }
    return {
      provider: 'disabled',
      channel: 'offline',
      adsEnabled: false,
      billingEnabled: false,
      testMode: true,
      note: 'Sandbox architecture ready. Live Google Play Billing & AdMob SDKs are disabled pending Play Console setup.'
    };
  }

  var _rewardCbCounter = 0;

  var MonetizationAdapter = {
    status: getNativeMonetization(),
    entitlements: {}, // Populated strictly by verified native billing responses
    livePrices: {}, // Populated by Google Play Billing queryProductDetailsAsync
    onBillingEvent: null,

    getCatalog: function () {
      return PRODUCT_CATALOG.slice();
    },

    getChannel: function () {
      return (this.status && this.status.channel) || 'offline';
    },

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

    isEntitled: function (productId) {
      return !!(this.entitlements && this.entitlements[productId] === true);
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
          reason: 'Ads are disabled in this build. Earn free coins via levels, Daily Rewards & Goals.'
        });
      }
      if (typeof window !== 'undefined' && window.AndroidBridge &&
          typeof window.AndroidBridge.showRewardedAd === 'function') {
        return new Promise(function (resolve) {
          var cbName = '_bteRewardCb_' + Date.now() + (++_rewardCbCounter);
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
     * Respects Remove Ads entitlement and never fires during active gameplay.
     */
    maybeShowInterstitial: function (adsRemoved) {
      if (adsRemoved || this.isEntitled('remove_ads') || this.isEntitled('premium_upgrade') || !this.isAdsEnabled()) {
        return Promise.resolve({ shown: false, reason: adsRemoved ? 'ads_removed' : 'disabled' });
      }
      return Promise.resolve({ shown: false, reason: 'no_adapter' });
    },

    /**
     * Purchase hook for Google Play Billing products.
     * NEVER returns success without real billing provider + server verification.
     */
    purchaseProduct: function (productId) {
      var exists = PRODUCT_CATALOG.some(function (p) { return p.id === productId; });
      if (!exists) {
        return Promise.resolve({ success: false, pending: false, productId: productId, reason: 'Unknown product ID.' });
      }
      if (!this.isBillingEnabled()) {
        return Promise.resolve({
          success: false,
          pending: false,
          productId: productId,
          reason: 'Billing is enabled on the Google Play Store build only. Earn everything free in this APK!'
        });
      }
      if (typeof window !== 'undefined' && window.AndroidBridge &&
          typeof window.AndroidBridge.launchBillingPurchase === 'function') {
        window.AndroidBridge.launchBillingPurchase(productId);
        return Promise.resolve({ success: false, pending: true, productId: productId, reason: 'Opening Google Play checkout...' });
      }
      return Promise.resolve({ success: false, pending: false, productId: productId, reason: 'Native billing bridge not bound.' });
    },

    /**
     * Restore previously verified purchases from the platform billing store.
     */
    restorePurchases: function () {
      if (!this.isBillingEnabled()) {
        return Promise.resolve({
          ok: false,
          restored: [],
          reason: 'Purchase restore requires the Google Play Store build.'
        });
      }
      if (typeof window !== 'undefined' && window.AndroidBridge &&
          typeof window.AndroidBridge.restoreBillingPurchases === 'function') {
        window.AndroidBridge.restoreBillingPurchases();
        return Promise.resolve({ ok: true, pending: true, restored: [], reason: 'Checking Google Play purchase history...' });
      }
      return Promise.resolve({ ok: false, restored: [], reason: 'Native billing bridge not bound.' });
    },

    refreshCatalog: function () {
      if (this.isBillingEnabled() && typeof window !== 'undefined' && window.AndroidBridge &&
          typeof window.AndroidBridge.queryBillingCatalog === 'function') {
        window.AndroidBridge.queryBillingCatalog();
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.BTE_BILLING_CALLBACK = function (rawJson) {
      try {
        var evt = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
        if (!evt) return;
        if (evt.event === 'catalog' && Array.isArray(evt.products)) {
          evt.products.forEach(function (p) {
            if (p && p.productId && p.formattedPrice) MonetizationAdapter.livePrices[p.productId] = p.formattedPrice;
          });
        } else if ((evt.event === 'purchased' || evt.event === 'restored') && evt.verified === true && Array.isArray(evt.products)) {
          evt.products.forEach(function (pid) { MonetizationAdapter.entitlements[pid] = true; });
        }
        if (typeof MonetizationAdapter.onBillingEvent === 'function') MonetizationAdapter.onBillingEvent(evt);
      } catch (e) { /* ignore malformed event */ }
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = MonetizationAdapter;
  else root.MonetizationAdapter = MonetizationAdapter;
})(typeof window !== 'undefined' ? window : globalThis);
