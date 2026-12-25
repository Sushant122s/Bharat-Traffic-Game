package com.bharattrafficescape.game;

import org.json.JSONObject;

/**
 * Clean monetization adapter prepared for future Google AdMob & Google Play Billing integration.
 * V4.0 Sandbox / Disabled Mode:
 * - Zero fake ads or fake purchase success
 * - Zero hardcoded production ad IDs or secret keys
 * - Channel-aware (playStore vs direct) to honor Google Play Billing policies
 */
public class MonetizationAdapter {
    private static final boolean ADS_ENABLED = false;
    private static final boolean BILLING_ENABLED = false;

    public String getStatusJson() {
        try {
            JSONObject obj = new JSONObject();
            obj.put("provider", "disabled");
            obj.put("channel", BuildConfig.DISTRIBUTION_CHANNEL);
            obj.put("adsEnabled", ADS_ENABLED);
            obj.put("billingEnabled", BILLING_ENABLED);
            obj.put("testMode", true);
            obj.put("note", "v4.0 sandbox architecture: Google Play Billing & AdMob remain disabled pending Play Console setup.");
            return obj.toString();
        } catch (Exception e) {
            return "{\"provider\":\"disabled\",\"channel\":\"offline\",\"adsEnabled\":false,\"billingEnabled\":false,\"testMode\":true}";
        }
    }

    public String buildDisabledAdResult(String placement) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("shown", false);
            obj.put("rewarded", false);
            obj.put("placement", placement);
            obj.put("reason", "Ads are disabled in this build. Earn free coins via levels, Daily Rewards & Goals.");
            return obj.toString();
        } catch (Exception e) {
            return "{\"shown\":false,\"rewarded\":false}";
        }
    }
}
