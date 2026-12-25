package com.bharattrafficescape.game;

import android.annotation.SuppressLint;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;
import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;

/**
 * Hardened MainActivity hosting the offline-bundled 3D game via WebViewAssetLoader.
 * Enforces exact scheme/host/path validation, blocks remote navigation/iframes,
 * isolates JavascriptInterface strictly to local trusted assets, and handles lifecycle cleanly.
 */
public class MainActivity extends AppCompatActivity {
    private static final String TRUSTED_SCHEME = "https";
    private static final String TRUSTED_HOST = "appassets.androidplatform.net";
    private static final String TRUSTED_PATH_PREFIX = "/assets/www/";
    private static final String ENTRY_URL = TRUSTED_SCHEME + "://" + TRUSTED_HOST + TRUSTED_PATH_PREFIX + "index.html";

    private WebView webView;
    private SaveManager saveManager;
    private FlavorBillingAdapter billingAdapter;
    private MonetizationAdapter monetizationAdapter;
    private UpdateManager updateManager;

    private boolean isTrustedAssetUri(Uri uri) {
        if (uri == null) return false;
        String scheme = uri.getScheme();
        String host = uri.getHost();
        String path = uri.getPath();
        return TRUSTED_SCHEME.equalsIgnoreCase(scheme)
                && TRUSTED_HOST.equalsIgnoreCase(host)
                && path != null
                && path.startsWith(TRUSTED_PATH_PREFIX)
                && !path.contains("..");
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideSystemBars();

        saveManager = new SaveManager(getApplicationContext());
        updateManager = new UpdateManager(getApplicationContext());
        webView = new WebView(this);
        billingAdapter = new FlavorBillingAdapter(this, jsonEvent -> {
            if (webView != null) {
                webView.post(() -> {
                    if (webView != null) {
                        webView.evaluateJavascript(
                                "if(window.BTE_BILLING_CALLBACK) window.BTE_BILLING_CALLBACK(" + org.json.JSONObject.quote(jsonEvent) + ");",
                                null
                        );
                    }
                });
            }
        });
        monetizationAdapter = new MonetizationAdapter(billingAdapter);
        billingAdapter.connect(null);
        webView.setBackgroundColor(Color.parseColor("#141a3a"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (!isTrustedAssetUri(uri)) {
                    // Block any unexpected external/untrusted subresource or frame request
                    return new WebResourceResponse(
                            "text/plain",
                            "UTF-8",
                            403,
                            "Forbidden",
                            null,
                            new ByteArrayInputStream("Blocked".getBytes(StandardCharsets.UTF_8))
                    );
                }
                return assetLoader.shouldInterceptRequest(uri);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // Strictly lock navigation inside trusted local asset origin & path
                return !isTrustedAssetUri(request.getUrl());
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                if (BuildConfig.DEBUG) {
                    Log.d("BTE_WEB", consoleMessage.messageLevel() + ": " + consoleMessage.message()
                            + " (" + consoleMessage.sourceId() + ":" + consoleMessage.lineNumber() + ")");
                }
                return true;
            }
        });

        webView.addJavascriptInterface(
                new GameBridge(getApplicationContext(), saveManager, monetizationAdapter, updateManager, webView),
                "AndroidBridge"
        );

        webView.loadUrl(ENTRY_URL);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView == null) {
                    finish();
                    return;
                }
                webView.evaluateJavascript(
                        "(function(){return window.BTE_LIFECYCLE ? window.BTE_LIFECYCLE.onBackPressed() : false;})();",
                        value -> {
                            if (!"true".equals(value)) {
                                finish();
                            }
                        }
                );
            }
        });
    }

    private void hideSystemBars() {
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            controller.hide(WindowInsetsCompat.Type.systemBars());
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            webView.evaluateJavascript("if(window.BTE_LIFECYCLE) window.BTE_LIFECYCLE.onPause();", null);
            webView.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
            webView.evaluateJavascript("if(window.BTE_LIFECYCLE) window.BTE_LIFECYCLE.onResume();", null);
        }
        hideSystemBars();
    }

    @Override
    protected void onSaveInstanceState(@NonNull Bundle outState) {
        super.onSaveInstanceState(outState);
    }

    @Override
    protected void onDestroy() {
        if (billingAdapter != null) {
            billingAdapter.destroy();
            billingAdapter = null;
        }
        if (webView != null) {
            webView.stopLoading();
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
