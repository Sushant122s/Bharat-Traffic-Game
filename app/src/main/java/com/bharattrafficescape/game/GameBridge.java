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
 * Controlled JavaScript-to-Android bridge for persistence, haptics, and monetization status.
 */
public class GameBridge {
    private final Context context;
    private final SaveManager saveManager;
    private final MonetizationAdapter monetization;
    private final WebView webView;

    public GameBridge(Context context, SaveManager saveManager, MonetizationAdapter monetization, WebView webView) {
        this.context = context;
        this.saveManager = saveManager;
        this.monetization = monetization;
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
        return "1.1.0";
    }
}
