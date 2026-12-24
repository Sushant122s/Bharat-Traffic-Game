package com.bharattrafficescape.game;

import org.json.JSONObject;

/**
 * Clean monetization adapter prepared for future Google AdMob & Play Billing integration.
 * Safe disabled mode in v1.0.0 offline release:
 * - Zero fake ads
 * - Zero production ad IDs
 * - Zero unexpected gameplay interruptions
 *
 * Official Google AdMob test IDs (for future activation ONLY):
 *   App ID: ca-app-pub-3940256099942544~3347511713
 *   Rewarded: ca-app-pub-3940256099942544/5224354917
 *   Interstitial: ca-app-pub-3940256099942544/1033173712
 */
public class MonetizationAdapter {
    private static final boolean ADS_ENABLED = false;
    private static final boolean BILLING_ENABLED = false;

    public String getStatusJson() {
        try {
            JSONObject obj = new JSONObject();
            obj.put("provider", "disabled");
            obj.put("adsEnabled", ADS_ENABLED);
            obj.put("billingEnabled", BILLING_ENABLED);
            obj.put("testMode", true);
            obj.put("note", "Offline v1.0.0 build: AdMob and Play Billing SDKs are not linked yet.");
            return obj.toString();
        } catch (Exception e) {
            return "{\"provider\":\"disabled\",\"adsEnabled\":false,\"billingEnabled\":false,\"testMode\":true}";
        }
    }

    public String buildDisabledAdResult(String placement) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("shown", false);
            obj.put("rewarded", false);
            obj.put("placement", placement);
            obj.put("reason", "Ads are disabled in this offline build. Earn free coins from levels, Daily Rewards, and Achievements.");
            return obj.toString();
        } catch (Exception e) {
            return "{\"shown\":false,\"rewarded\":false}";
        }
    }
}
