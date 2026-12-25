package com.bharattrafficescape.game;

import android.content.Context;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import org.json.JSONObject;

/**
 * Controlled JavaScript-to-Android bridge for persistence, haptics,
 * monetization status, and hardened OTA updates.
 */
public class GameBridge {
    private final Context context;
    private final SaveManager saveManager;
    private final MonetizationAdapter monetization;
    private final UpdateManager updateManager;
    private final WebView webView;

    public GameBridge(Context context, SaveManager saveManager, MonetizationAdapter monetization,
                      UpdateManager updateManager, WebView webView) {
        this.context = context;
        this.saveManager = saveManager;
        this.monetization = monetization;
        this.updateManager = updateManager;
        this.webView = webView;
    }

    @JavascriptInterface
    public String loadSave() {
        return saveManager.loadSave();
    }

    @JavascriptInterface
    public boolean writeSave(String jsonPayload) {
        return saveManager.writeSave(jsonPayload);
    }

    @JavascriptInterface
    public String getMonetizationStatus() {
        return monetization.getStatusJson();
    }

    @JavascriptInterface
    public void showRewardedAd(String placement, String callbackName) {
        final String safeJson = monetization.buildDisabledAdResult(placement);
        webView.post(() -> {
            if (callbackName != null && callbackName.matches("^_bteRewardCb_\\d+$")) {
                webView.evaluateJavascript(
                        "if(window." + callbackName + ") window." + callbackName + "(" + JSONObject.quote(safeJson) + ");",
                        null
                );
            }
        });
    }

    @JavascriptInterface
    public void vibrate(String kind) {
        try {
            Vibrator vib;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                VibratorManager vm = (VibratorManager) context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                vib = vm != null ? vm.getDefaultVibrator() : null;
            } else {
                vib = getLegacyVibrator();
            }
            if (vib == null || !vib.hasVibrator()) return;
            long ms = "heavy".equals(kind) ? 38L : ("medium".equals(kind) ? 20L : 10L);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vib.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
            } else {
                legacyVibrate(vib, ms);
            }
        } catch (Exception ignored) {
        }
    }

    @SuppressWarnings("deprecation")
    private Vibrator getLegacyVibrator() {
        return (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
    }

    @SuppressWarnings("deprecation")
    private void legacyVibrate(Vibrator vib, long ms) {
        vib.vibrate(ms);
    }

    @JavascriptInterface
    public String getAppVersion() {
        return updateManager.getInstalledVersionName();
    }

    @JavascriptInterface
    public long getAppVersionCode() {
        return updateManager.getInstalledVersionCode();
    }

    @JavascriptInterface
    public boolean isOtaEnabled() {
        return updateManager.isOtaEnabled();
    }

    @JavascriptInterface
    public long getLastUpdateCheckMs() {
        return updateManager.getLastCheckMs();
    }

    @JavascriptInterface
    public String getDistributionChannel() {
        return updateManager.getDistributionChannel();
    }

    private void emitOta(String jsonEvent) {
        webView.post(() -> webView.evaluateJavascript(
                "if(window.BTE_OTA_CALLBACK) window.BTE_OTA_CALLBACK(" + JSONObject.quote(jsonEvent) + ");",
                null
        ));
    }

    @JavascriptInterface
    public void checkForUpdates(boolean manual) {
        updateManager.checkForUpdates(manual, this::emitOta);
    }

    @JavascriptInterface
    public void downloadUpdate(String apkUrl, long apkSize, String sha256, long versionCode) {
        updateManager.downloadUpdate(apkUrl, apkSize, sha256, versionCode, this::emitOta);
    }

    @JavascriptInterface
    public void cancelUpdateDownload() {
        updateManager.cancelDownload();
    }

    @JavascriptInterface
    public void installUpdate() {
        updateManager.installVerifiedUpdate(this::emitOta);
    }

    @JavascriptInterface
    public void queryBillingCatalog() {
        if (monetization.getBilling() != null) monetization.getBilling().queryCatalog();
    }

    @JavascriptInterface
    public void launchBillingPurchase(String productId) {
        if (monetization.getBilling() != null) monetization.getBilling().purchase(productId);
    }

    @JavascriptInterface
    public void restoreBillingPurchases() {
        if (monetization.getBilling() != null) monetization.getBilling().restorePurchases();
    }
}
