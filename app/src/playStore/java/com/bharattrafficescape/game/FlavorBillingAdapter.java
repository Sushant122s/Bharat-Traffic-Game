package com.bharattrafficescape.game;

import android.app.Activity;
import android.content.Context;
import androidx.annotation.NonNull;
import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Genuine Google Play Billing Library 7.1.1 adapter (playStore flavor ONLY).
 * Security guarantees:
 * - Queries live localized prices directly from Google Play Console
 * - Handles OK, PENDING, USER_CANCELED, ITEM_ALREADY_OWNED & restorePurchases()
 * - NEVER grants entitlements client-side without HTTPS server verification
 *   of purchaseToken via BuildConfig.BILLING_VERIFY_URL.
 * - Zero hardcoded secrets or service-account credentials.
 */
public class FlavorBillingAdapter implements PurchasesUpdatedListener {
    public interface Callback {
        void onEvent(String jsonEvent);
    }

    private static final List<String> PRODUCT_IDS = Arrays.asList(
            "premium_upgrade", "remove_ads", "vehicle_pack",
            "skin_pack", "extra_levels", "supporter_edition"
    );

    private final Activity activity;
    private final Context appContext;
    private final Callback callback;
    private final BillingClient billingClient;
    private final Map<String, ProductDetails> productMap = new ConcurrentHashMap<>();
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private volatile boolean connected = false;

    public FlavorBillingAdapter(Activity activity, Callback callback) {
        this.activity = activity;
        this.appContext = activity.getApplicationContext();
        this.callback = callback;
        this.billingClient = BillingClient.newBuilder(this.appContext)
                .setListener(this)
                .enablePendingPurchases(
                        PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()
                )
                .build();
    }

    public boolean isBillingEnabled() {
        return true;
    }

    public String getProviderName() {
        return "google_play_billing_7";
    }

    public boolean hasServerVerification() {
        String u = BuildConfig.BILLING_VERIFY_URL;
        return u != null && u.startsWith("https://");
    }

    public void connect(Runnable onReady) {
        if (connected && billingClient.isReady()) {
            if (onReady != null) onReady.run();
            return;
        }
        billingClient.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(@NonNull BillingResult result) {
                connected = (result.getResponseCode() == BillingClient.BillingResponseCode.OK);
                if (connected) {
                    queryCatalog();
                    if (onReady != null) onReady.run();
                } else {
                    emitError("billing_unavailable", "Google Play Billing unavailable: " + result.getDebugMessage());
                }
            }

            @Override
            public void onBillingServiceDisconnected() {
                connected = false;
            }
        });
    }

    public void queryCatalog() {
        if (!billingClient.isReady()) {
            connect(null);
            return;
        }
        List<QueryProductDetailsParams.Product> products = new ArrayList<>();
        for (String id : PRODUCT_IDS) {
            products.add(QueryProductDetailsParams.Product.newBuilder()
                    .setProductId(id)
                    .setProductType(BillingClient.ProductType.INAPP)
                    .build());
        }
        QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(products)
                .build();
        billingClient.queryProductDetailsAsync(params, (result, list) -> {
            if (result.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                emitError("catalog_error", "Could not fetch Play Store prices.");
                return;
            }
            JSONArray arr = new JSONArray();
            for (ProductDetails pd : list) {
                productMap.put(pd.getProductId(), pd);
                try {
                    JSONObject o = new JSONObject();
                    o.put("productId", pd.getProductId());
                    o.put("title", pd.getTitle());
                    o.put("description", pd.getDescription());
                    ProductDetails.OneTimePurchaseOfferDetails offer = pd.getOneTimePurchaseOfferDetails();
                    o.put("formattedPrice", offer != null ? offer.getFormattedPrice() : "");
                    arr.put(o);
                } catch (Exception ignored) { }
            }
            try {
                JSONObject evt = new JSONObject();
                evt.put("event", "catalog");
                evt.put("serverVerificationConfigured", hasServerVerification());
                evt.put("products", arr);
                callback.onEvent(evt.toString());
            } catch (Exception ignored) { }
        });
    }

    public void purchase(String productId) {
        if (!PRODUCT_IDS.contains(productId)) {
            emitError("unknown_product", "Unknown product ID.");
            return;
        }
        if (!billingClient.isReady()) {
            connect(() -> purchase(productId));
            return;
        }
        ProductDetails pd = productMap.get(productId);
        if (pd == null) {
            emitError("product_not_found", "Product is not yet active in Google Play Console.");
            return;
        }
        BillingFlowParams.ProductDetailsParams pdParams = BillingFlowParams.ProductDetailsParams.newBuilder()
                .setProductDetails(pd)
                .build();
        BillingFlowParams flowParams = BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(pdParams))
                .build();
        activity.runOnUiThread(() -> {
            BillingResult r = billingClient.launchBillingFlow(activity, flowParams);
            if (r.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                emitError("launch_failed", "Could not open Google Play checkout.");
            }
        });
    }

    public void restorePurchases() {
        if (!billingClient.isReady()) {
            connect(this::restorePurchases);
            return;
        }
        QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP)
                .build();
        billingClient.queryPurchasesAsync(params, (result, purchases) -> {
            if (result.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                emitError("restore_failed", "Could not query existing purchases.");
                return;
            }
            for (Purchase p : purchases) handlePurchase(p, true);
        });
    }

    @Override
    public void onPurchasesUpdated(@NonNull BillingResult result, List<Purchase> purchases) {
        int code = result.getResponseCode();
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            for (Purchase p : purchases) handlePurchase(p, false);
        } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
            emitError("cancelled", "Purchase cancelled.");
        } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            restorePurchases();
        } else {
            emitError("billing_error", "Google Play error code " + code + ".");
        }
    }

    private void handlePurchase(Purchase purchase, boolean isRestore) {
        if (purchase.getPurchaseState() == Purchase.PurchaseState.PENDING) {
            emitStatus("pending", "Payment pending confirmation from Google Play.");
            return;
        }
        if (purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) {
            return;
        }
        String verifyUrl = BuildConfig.BILLING_VERIFY_URL;
        if (verifyUrl == null || !verifyUrl.startsWith("https://")) {
            // Security requirement: NEVER unlock paid entitlements without server-side verification!
            emitError("verification_required", "Purchase received, awaiting server-side verification backend (BILLING_VERIFY_URL).");
            return;
        }
        executor.execute(() -> {
            boolean verified = verifyTokenWithServer(verifyUrl, purchase);
            if (!verified) {
                emitError("verification_failed", "Server rejected or could not verify purchase token.");
                return;
            }
            if (!purchase.isAcknowledged()) {
                acknowledgeWithRetry(purchase.getPurchaseToken(), 1);
            }
            try {
                JSONObject evt = new JSONObject();
                evt.put("event", isRestore ? "restored" : "purchased");
                evt.put("verified", true);
                evt.put("products", new JSONArray(purchase.getProducts()));
                evt.put("orderId", purchase.getOrderId() != null ? purchase.getOrderId() : "");
                callback.onEvent(evt.toString());
            } catch (Exception ignored) { }
        });
    }

    private void acknowledgeWithRetry(String purchaseToken, int retriesLeft) {
        AcknowledgePurchaseParams ack = AcknowledgePurchaseParams.newBuilder()
                .setPurchaseToken(purchaseToken)
                .build();
        billingClient.acknowledgePurchase(ack, br -> {
            if (br.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                return;
            }
            if (retriesLeft > 0) {
                acknowledgeWithRetry(purchaseToken, retriesLeft - 1);
            } else {
                emitStatus("ack_pending", "Purchase verified; acknowledgement will retry on next launch (code " + br.getResponseCode() + ").");
            }
        });
    }

    private boolean verifyTokenWithServer(String urlStr, Purchase purchase) {
        HttpURLConnection conn = null;
        try {
            URL url = new URL(urlStr);
            if (!"https".equalsIgnoreCase(url.getProtocol())) return false;
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("POST");
            conn.setConnectTimeout(10000);
            conn.setReadTimeout(10000);
            conn.setDoOutput(true);
            conn.setRequestProperty("Content-Type", "application/json; charset=UTF-8");
            JSONObject body = new JSONObject();
            body.put("packageName", appContext.getPackageName());
            body.put("products", new JSONArray(purchase.getProducts()));
            body.put("purchaseToken", purchase.getPurchaseToken());
            body.put("orderId", purchase.getOrderId() != null ? purchase.getOrderId() : "");
            try (OutputStream os = conn.getOutputStream()) {
                os.write(body.toString().getBytes(StandardCharsets.UTF_8));
            }
            if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) return false;
            StringBuilder sb = new StringBuilder();
            try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                String line;
                while ((line = br.readLine()) != null) sb.append(line);
            }
            JSONObject resp = new JSONObject(sb.toString());
            return resp.optBoolean("valid", false);
        } catch (Exception e) {
            return false;
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    public void destroy() {
        try { billingClient.endConnection(); } catch (Exception ignored) { }
        executor.shutdownNow();
    }

    private void emitStatus(String code, String msg) {
        try {
            JSONObject o = new JSONObject();
            o.put("event", "status");
            o.put("code", code);
            o.put("message", msg);
            callback.onEvent(o.toString());
        } catch (Exception ignored) { }
    }

    private void emitError(String code, String msg) {
        try {
            JSONObject o = new JSONObject();
            o.put("event", "error");
            o.put("code", code);
            o.put("message", msg);
            callback.onEvent(o.toString());
        } catch (Exception ignored) { }
    }
}
