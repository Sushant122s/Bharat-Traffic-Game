package com.bharattrafficescape.game;

import android.app.Activity;
import org.json.JSONObject;

/**
 * Direct-distribution stub (zero Play Billing SDK in GitHub direct APK builds).
 * Preserves strict Google Play vs Direct APK distribution separation.
 */
public class FlavorBillingAdapter {
    public interface Callback {
        void onEvent(String jsonEvent);
    }

    private final Callback callback;

    public FlavorBillingAdapter(Activity activity, Callback callback) {
        this.callback = callback;
    }

    public boolean isBillingEnabled() {
        return false;
    }

    public String getProviderName() {
        return "disabled_direct";
    }

    public boolean hasServerVerification() {
        return false;
    }

    public void connect(Runnable onReady) { }

    public void queryCatalog() {
        emitDisabled("Direct APK build: digital purchases are only enabled on the Google Play Store build.");
    }

    public void purchase(String productId) {
        emitDisabled("Google Play Billing is only active on the Play Store edition. Earn everything free in this APK!");
    }

    public void restorePurchases() {
        emitDisabled("Purchase restore requires the Google Play Store build.");
    }

    public void destroy() { }

    private void emitDisabled(String msg) {
        try {
            JSONObject o = new JSONObject();
            o.put("event", "error");
            o.put("code", "disabled_direct");
            o.put("message", msg);
            if (callback != null) callback.onEvent(o.toString());
        } catch (Exception ignored) { }
    }
}
