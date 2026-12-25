package com.bharattrafficescape.game;

import org.json.JSONObject;

/**
 * Clean monetization adapter bridged to FlavorBillingAdapter:
 * - playStore flavor: genuine Google Play Billing 7.1.1 + HTTPS server verification hook
 * - direct flavor: safely disabled (zero fake ads, zero fake purchases)
 */
public class MonetizationAdapter {
    private static final boolean ADS_ENABLED = false;
    private final FlavorBillingAdapter billing;

    public MonetizationAdapter() {
        this(null);
    }

    public MonetizationAdapter(FlavorBillingAdapter billing) {
        this.billing = billing;
    }

    public String getStatusJson() {
        try {
            JSONObject obj = new JSONObject();
            boolean billingOn = billing != null && billing.isBillingEnabled();
            obj.put("provider", billing != null ? billing.getProviderName() : "disabled");
            obj.put("channel", BuildConfig.DISTRIBUTION_CHANNEL);
            obj.put("adsEnabled", ADS_ENABLED);
            obj.put("billingEnabled", billingOn);
            obj.put("serverVerification", billing != null && billing.hasServerVerification());
            obj.put("testMode", !billingOn || !(billing != null && billing.hasServerVerification()));
            obj.put("note", billingOn
                    ? "Google Play Billing 7.1.1 connected (entitlements strictly require server-side verification)."
                    : "Direct APK build: billing disabled. Earn everything free via gameplay, Daily Rewards & Goals.");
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

    public FlavorBillingAdapter getBilling() {
        return billing;
    }
}
