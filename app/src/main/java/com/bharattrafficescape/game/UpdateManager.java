package com.bharattrafficescape.game;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.os.StatFs;
import android.provider.Settings;
import android.util.Log;
import androidx.core.content.FileProvider;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Hardened in-game OTA Update Manager for direct APK distribution.
 * Security guarantees:
 * - Pinned official GitHub repository only
 * - HTTPS-only + strict domain allowlist + validated redirect hops (no SSL bypass)
 * - No embedded access tokens
 * - StatFs free storage check
 * - Streaming SHA-256 verification before atomic file promotion
 * - PackageManager check for exact package name, higher versionCode, AND matching signing certificate
 * - Official Android Package Installer via FileProvider (preserves all player data)
 */
public class UpdateManager {
    private static final String TAG = "BTE_OTA";
    public static final String GITHUB_OWNER = "Sushant122s";
    public static final String GITHUB_REPO = "Bharat-Traffic-Game";
    public static final String EXPECTED_PACKAGE = "com.bharattrafficescape.game";
    private static final String MANIFEST_URL =
            "https://raw.githubusercontent.com/" + GITHUB_OWNER + "/" + GITHUB_REPO + "/main/releases/latest.json";
    private static final String PREFS = "bte_ota_prefs";
    private static final String KEY_LAST_CHECK = "last_check_ms";
    private static final long CHECK_INTERVAL_MS = 12L * 60L * 60L * 1000L; // 12 hours
    private static final int MAX_REDIRECTS = 4;
    private static final long MIN_STORAGE_BUFFER = 20L * 1024L * 1024L;

    private static final Set<String> ALLOWED_HOSTS = new HashSet<>(Arrays.asList(
            "github.com",
            "api.github.com",
            "raw.githubusercontent.com",
            "objects.githubusercontent.com",
            "release-assets.githubusercontent.com"
    ));

    public interface Callback {
        void onEvent(String jsonEvent);
    }

    private final Context context;
    private final SharedPreferences prefs;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final AtomicBoolean cancelRequested = new AtomicBoolean(false);
    private final AtomicBoolean downloading = new AtomicBoolean(false);
    private File verifiedApkFile = null;

    public UpdateManager(Context context) {
        this.context = context.getApplicationContext();
        this.prefs = this.context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    public boolean isOtaEnabled() {
        return BuildConfig.OTA_ENABLED;
    }

    public long getInstalledVersionCode() {
        try {
            PackageInfo pi = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) return pi.getLongVersionCode();
            return getLegacyVersionCode(pi);
        } catch (Exception e) {
            return BuildConfig.VERSION_CODE;
        }
    }

    @SuppressWarnings("deprecation")
    private long getLegacyVersionCode(PackageInfo pi) {
        return pi.versionCode;
    }

    public String getInstalledVersionName() {
        try {
            PackageInfo pi = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
            return pi.versionName != null ? pi.versionName : BuildConfig.VERSION_NAME;
        } catch (Exception e) {
            return BuildConfig.VERSION_NAME;
        }
    }

    private boolean isAllowedHttpsUrl(String rawUrl) {
        try {
            URL u = new URL(rawUrl);
            if (!"https".equalsIgnoreCase(u.getProtocol())) return false;
            String host = u.getHost() != null ? u.getHost().toLowerCase() : "";
            return ALLOWED_HOSTS.contains(host);
        } catch (Exception e) {
            return false;
        }
    }

    private HttpURLConnection openSafeConnection(String initialUrl, int timeoutMs) throws Exception {
        String current = initialUrl;
        for (int hop = 0; hop <= MAX_REDIRECTS; hop++) {
            if (!isAllowedHttpsUrl(current)) {
                throw new SecurityException("Blocked untrusted URL or non-HTTPS protocol.");
            }
            HttpURLConnection conn = (HttpURLConnection) new URL(current).openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(timeoutMs);
            conn.setReadTimeout(timeoutMs);
            conn.setRequestProperty("User-Agent", "BharatTrafficEscape/" + getInstalledVersionName());
            int code = conn.getResponseCode();
            if (code == HttpURLConnection.HTTP_MOVED_PERM || code == HttpURLConnection.HTTP_MOVED_TEMP
                    || code == HttpURLConnection.HTTP_SEE_OTHER || code == 307 || code == 308) {
                String loc = conn.getHeaderField("Location");
                conn.disconnect();
                if (loc == null || loc.isEmpty()) throw new Exception("Empty redirect location.");
                current = new URL(new URL(current), loc).toString();
                continue;
            }
            return conn;
        }
        throw new Exception("Too many redirects.");
    }

    public void checkForUpdates(boolean manual, Callback cb) {
        if (!isOtaEnabled()) {
            emit(cb, "status", "play_store_managed", "Updates for this Play Store build are managed via Google Play.");
            return;
        }
        long now = System.currentTimeMillis();
        long last = prefs.getLong(KEY_LAST_CHECK, 0L);
        if (!manual && (now - last) < CHECK_INTERVAL_MS) {
            emit(cb, "status", "throttled", "Checked recently.");
            return;
        }
        executor.execute(() -> {
            HttpURLConnection conn = null;
            try {
                conn = openSafeConnection(MANIFEST_URL, 10000);
                int code = conn.getResponseCode();
                if (code == 403 || code == 429) {
                    emit(cb, "error", "rate_limit", "GitHub rate limit reached. Try again later.");
                    return;
                }
                if (code == 404) {
                    prefs.edit().putLong(KEY_LAST_CHECK, now).apply();
                    emit(cb, "up_to_date", "no_release", "No published update found yet.");
                    return;
                }
                if (code != HttpURLConnection.HTTP_OK) {
                    emit(cb, "error", "http_" + code, "Update server returned HTTP " + code + ".");
                    return;
                }
                StringBuilder sb = new StringBuilder();
                try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                    String line;
                    while ((line = br.readLine()) != null) sb.append(line);
                }
                JSONObject m = new JSONObject(sb.toString());
                String validationErr = validateManifest(m);
                if (validationErr != null) {
                    emit(cb, "error", "invalid_manifest", validationErr);
                    return;
                }
                prefs.edit().putLong(KEY_LAST_CHECK, now).apply();

                long installedCode = getInstalledVersionCode();
                long remoteCode = m.getLong("versionCode");
                long minSupported = m.optLong("minSupportedVersionCode", 1L);
                boolean mandatory = m.optBoolean("mandatory", false) || installedCode < minSupported;

                JSONObject out = new JSONObject();
                out.put("event", remoteCode > installedCode ? "update_available" : "up_to_date");
                out.put("packageName", m.getString("packageName"));
                out.put("installedVersionCode", installedCode);
                out.put("installedVersionName", getInstalledVersionName());
                out.put("versionCode", remoteCode);
                out.put("versionName", m.getString("versionName"));
                out.put("title", m.getString("title"));
                out.put("releaseNotes", m.optString("releaseNotes", ""));
                out.put("newFeatures", m.optJSONArray("newFeatures") != null ? m.optJSONArray("newFeatures") : new JSONArray());
                out.put("bugFixes", m.optJSONArray("bugFixes") != null ? m.optJSONArray("bugFixes") : new JSONArray());
                out.put("apkUrl", m.getString("apkUrl"));
                out.put("apkSize", m.getLong("apkSize"));
                out.put("sha256", m.getString("sha256").toLowerCase());
                out.put("mandatory", mandatory);
                out.put("publishedAt", m.optString("publishedAt", ""));
                out.put("lastCheckedMs", now);
                emitJson(cb, out.toString());
            } catch (Exception e) {
                Log.w(TAG, "Update check failed: " + e.getClass().getSimpleName());
                emit(cb, "error", "network", "Could not check for updates. Check your internet connection.");
            } finally {
                if (conn != null) conn.disconnect();
            }
        });
    }

    private String validateManifest(JSONObject m) {
        if (!EXPECTED_PACKAGE.equals(m.optString("packageName", ""))) return "Package identity mismatch.";
        if (m.optLong("versionCode", -1) < 1) return "Invalid versionCode.";
        if (m.optString("versionName", "").trim().isEmpty()) return "Missing versionName.";
        String url = m.optString("apkUrl", "");
        if (!isAllowedHttpsUrl(url) || !url.toLowerCase().endsWith(".apk")) return "Untrusted APK download URL.";
        long size = m.optLong("apkSize", 0);
        if (size < 100_000L || size > 209_715_200L) return "Invalid APK size.";
        String sha = m.optString("sha256", "");
        if (!sha.matches("^[a-fA-F0-9]{64}$")) return "Invalid SHA-256 checksum format.";
        return null;
    }

    private File getUpdatesDir() {
        File ext = context.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
        File base = ext != null ? new File(ext, "updates") : new File(context.getCacheDir(), "updates");
        if (!base.exists()) base.mkdirs();
        return base;
    }

    public void downloadUpdate(String apkUrl, long expectedSize, String expectedSha256, long expectedVersionCode, Callback cb) {
        if (!isOtaEnabled()) {
            emit(cb, "error", "disabled", "OTA disabled in this build.");
            return;
        }
        if (downloading.get()) {
            emit(cb, "error", "busy", "Download already in progress.");
            return;
        }
        if (!isAllowedHttpsUrl(apkUrl) || !apkUrl.toLowerCase().endsWith(".apk")) {
            emit(cb, "error", "untrusted_url", "Blocked untrusted download URL.");
            return;
        }
        if (expectedSha256 == null || !expectedSha256.matches("^[a-fA-F0-9]{64}$")) {
            emit(cb, "error", "invalid_hash", "Invalid checksum metadata.");
            return;
        }

        downloading.set(true);
        cancelRequested.set(false);
        verifiedApkFile = null;

        executor.execute(() -> {
            File dir = getUpdatesDir();
            File partFile = new File(dir, "update.apk.part");
            File finalFile = new File(dir, "bharat-traffic-escape-update.apk");
            HttpURLConnection conn = null;
            try {
                // Storage space check
                StatFs stat = new StatFs(dir.getAbsolutePath());
                long avail = stat.getAvailableBytes();
                long needed = (long) (expectedSize * 1.25) + MIN_STORAGE_BUFFER;
                if (avail < needed) {
                    emit(cb, "error", "no_space", "Not enough storage space to download update.");
                    return;
                }

                if (partFile.exists()) partFile.delete();
                conn = openSafeConnection(apkUrl, 20000);
                int code = conn.getResponseCode();
                if (code != HttpURLConnection.HTTP_OK) {
                    emit(cb, "error", "http_" + code, "Download failed (HTTP " + code + ").");
                    return;
                }

                long total = conn.getContentLengthLong() > 0 ? conn.getContentLengthLong() : expectedSize;
                MessageDigest md = MessageDigest.getInstance("SHA-256");
                long downloaded = 0;
                long tStart = System.currentTimeMillis();
                long lastEmit = 0;
                byte[] buf = new byte[16384];

                try (InputStream in = conn.getInputStream();
                     FileOutputStream out = new FileOutputStream(partFile)) {
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        if (cancelRequested.get()) {
                            partFile.delete();
                            emit(cb, "cancelled", "cancelled", "Download cancelled.");
                            return;
                        }
                        out.write(buf, 0, n);
                        md.update(buf, 0, n);
                        downloaded += n;
                        long now = System.currentTimeMillis();
                        if (now - lastEmit >= 180 || downloaded == total) {
                            lastEmit = now;
                            int pct = total > 0 ? (int) Math.min(100, (downloaded * 100L) / total) : 0;
                            double elapsedSec = Math.max(0.1, (now - tStart) / 1000.0);
                            double kbps = (downloaded / 1024.0) / elapsedSec;
                            JSONObject p = new JSONObject();
                            p.put("event", "progress");
                            p.put("percent", pct);
                            p.put("downloaded", downloaded);
                            p.put("total", total);
                            p.put("speedKbps", Math.round(kbps));
                            emitJson(cb, p.toString());
                        }
                    }
                    out.getFD().sync();
                }

                // 1. Verify SHA-256 integrity
                String actualSha = bytesToHex(md.digest());
                if (!actualSha.equalsIgnoreCase(expectedSha256)) {
                    partFile.delete();
                    emit(cb, "error", "checksum_mismatch", "Integrity check failed (SHA-256 mismatch). Update deleted.");
                    return;
                }

                // 2. Verify APK archive package identity, versionCode & signing certificate!
                String verifyErr = verifyApkArchive(partFile, expectedVersionCode);
                if (verifyErr != null) {
                    partFile.delete();
                    emit(cb, "error", "apk_invalid", verifyErr);
                    return;
                }

                // 3. Atomic move to final APK file
                if (finalFile.exists()) finalFile.delete();
                if (!partFile.renameTo(finalFile)) {
                    partFile.delete();
                    emit(cb, "error", "io_error", "Could not finalize update file.");
                    return;
                }

                verifiedApkFile = finalFile;
                emit(cb, "ready", "verified", "Update verified and ready to install!");
            } catch (Exception e) {
                if (partFile.exists()) partFile.delete();
                Log.w(TAG, "Download failed: " + e.getClass().getSimpleName());
                emit(cb, "error", "download_failed", "Download interrupted. Check connection and retry.");
            } finally {
                if (conn != null) conn.disconnect();
                downloading.set(false);
            }
        });
    }

    public void cancelDownload() {
        cancelRequested.set(true);
    }

    public void installVerifiedUpdate(Callback cb) {
        if (!isOtaEnabled()) {
            emit(cb, "error", "disabled", "OTA disabled.");
            return;
        }
        File apk = verifiedApkFile;
        if (apk == null || !apk.exists()) {
            emit(cb, "error", "missing_file", "No verified update file ready.");
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !context.getPackageManager().canRequestPackageInstalls()) {
            try {
                Intent perm = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + context.getPackageName()));
                perm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(perm);
                emit(cb, "permission_required", "unknown_sources", "Allow 'Install unknown apps', then tap Install Update again.");
            } catch (Exception e) {
                emit(cb, "error", "settings_failed", "Please allow 'Install unknown apps' in Android Settings.");
            }
            return;
        }
        try {
            Uri apkUri = FileProvider.getUriForFile(context, context.getPackageName() + ".fileprovider", apk);
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(apkUri, "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(install);
            emit(cb, "installer_launched", "launched", "Confirm update in Android installer. Your saved data will be preserved.");
        } catch (Exception e) {
            emit(cb, "error", "install_failed", "Could not launch Android Package Installer.");
        }
    }

    private String verifyApkArchive(File apkFile, long expectedVersionCode) {
        try {
            PackageManager pm = context.getPackageManager();
            int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? PackageManager.GET_SIGNING_CERTIFICATES
                    : getLegacySigFlag();
            PackageInfo archive = pm.getPackageArchiveInfo(apkFile.getAbsolutePath(), flags);
            if (archive == null) return "Corrupted APK archive.";
            if (!EXPECTED_PACKAGE.equals(archive.packageName)) return "Rejected: wrong package name.";

            long archiveCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? archive.getLongVersionCode()
                    : getLegacyVersionCode(archive);
            if (archiveCode <= getInstalledVersionCode()) return "Rejected: APK is not newer than installed version.";
            if (expectedVersionCode > 0 && archiveCode != expectedVersionCode) return "Rejected: versionCode does not match manifest.";

            PackageInfo installed = pm.getPackageInfo(context.getPackageName(), flags);
            String expectedCert = getFirstCertSha256(installed);
            String archiveCert = getFirstCertSha256(archive);
            if (expectedCert == null || archiveCert == null || !expectedCert.equalsIgnoreCase(archiveCert)) {
                return "Rejected: incompatible signing certificate.";
            }
            return null;
        } catch (Exception e) {
            return "APK verification failed.";
        }
    }

    @SuppressWarnings("deprecation")
    private int getLegacySigFlag() {
        return PackageManager.GET_SIGNATURES;
    }

    private String getFirstCertSha256(PackageInfo pi) {
        try {
            Signature[] sigs;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P && pi.signingInfo != null) {
                sigs = pi.signingInfo.hasMultipleSigners()
                        ? pi.signingInfo.getApkContentsSigners()
                        : pi.signingInfo.getSigningCertificateHistory();
            } else {
                sigs = getLegacySignatures(pi);
            }
            if (sigs == null || sigs.length == 0) return null;
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            return bytesToHex(md.digest(sigs[0].toByteArray()));
        } catch (Exception e) {
            return null;
        }
    }

    @SuppressWarnings("deprecation")
    private Signature[] getLegacySignatures(PackageInfo pi) {
        return pi.signatures;
    }

    private static String bytesToHex(byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) sb.append(String.format("%02x", b & 0xff));
        return sb.toString();
    }

    public long getLastCheckMs() {
        return prefs.getLong(KEY_LAST_CHECK, 0L);
    }

    public String getDistributionChannel() {
        return BuildConfig.DISTRIBUTION_CHANNEL;
    }

    private void emit(Callback cb, String event, String code, String message) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("event", event);
            obj.put("code", code);
            obj.put("message", message);
            obj.put("lastCheckedMs", prefs.getLong(KEY_LAST_CHECK, 0L));
            emitJson(cb, obj.toString());
        } catch (Exception ignored) {
        }
    }

    private void emitJson(Callback cb, String json) {
        if (cb == null) return;
        mainHandler.post(() -> cb.onEvent(json));
    }
}
