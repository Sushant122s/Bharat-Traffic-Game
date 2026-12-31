package com.bharattrafficescape.game;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.core.content.FileProvider;

import org.godotengine.godot.Godot;
import org.godotengine.godot.plugin.GodotPlugin;
import org.godotengine.godot.plugin.SignalInfo;
import org.godotengine.godot.plugin.UsedByGodot;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.security.MessageDigest;
import java.util.HashSet;
import java.util.Set;

/**
 * Native Godot 3.6.3 LTS in-app Android APK installer plugin.
 * Security guarantees (ported from original Bharat Traffic Escape UpdateManager.java):
 * - Verifies exact package identity (com.bharattrafficescape.game)
 * - Verifies APK versionCode > currently installed versionCode
 * - Verifies APK signing certificate SHA-256 matches installed app certificate
 * - Copies verified APK into strictly scoped files/updates/ FileProvider path
 * - Prompts for Android 8+ "Install unknown apps" permission when needed
 * - Launches official Android Package Installer directly over the game (zero browser!)
 */
public class BteUpdater extends GodotPlugin {
    private static final String TAG = "BTE_UPDATER";
    private static final String EXPECTED_PACKAGE = "com.bharattrafficescape.game";

    public BteUpdater(Godot godot) {
        super(godot);
    }

    @NonNull
    @Override
    public String getPluginName() {
        return "BteUpdater";
    }

    @NonNull
    @Override
    public Set<SignalInfo> getPluginSignals() {
        Set<SignalInfo> signals = new HashSet<>();
        signals.add(new SignalInfo("status_changed", String.class));
        signals.add(new SignalInfo("permission_required", String.class));
        signals.add(new SignalInfo("install_error", String.class));
        return signals;
    }

    @UsedByGodot
    public int getInstalledVersionCode() {
        Activity act = getActivity();
        if (act == null) return 0;
        try {
            PackageInfo pi = act.getPackageManager().getPackageInfo(act.getPackageName(), 0);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                return (int) pi.getLongVersionCode();
            }
            return getLegacyVersionCode(pi);
        } catch (Exception e) {
            return 0;
        }
    }

    @SuppressWarnings("deprecation")
    private int getLegacyVersionCode(PackageInfo pi) {
        return pi.versionCode;
    }

    @UsedByGodot
    public boolean canInstallPackages() {
        Activity act = getActivity();
        if (act == null) return false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            return act.getPackageManager().canRequestPackageInstalls();
        }
        return true;
    }

    @UsedByGodot
    public void installApk(final String absolutePath) {
        final Activity act = getActivity();
        if (act == null) {
            emitSignal("install_error", "App activity unavailable.");
            return;
        }
        final Context ctx = act.getApplicationContext();
        try {
            File src = new File(absolutePath);
            if (!src.exists() || src.length() < 100000L) {
                emitSignal("install_error", "Downloaded APK file missing or incomplete.");
                return;
            }

            // 1. Copy into strictly scoped files/updates/ directory for FileProvider
            File updatesDir = new File(ctx.getFilesDir(), "updates");
            if (!updatesDir.exists() && !updatesDir.mkdirs()) {
                emitSignal("install_error", "Could not prepare update folder.");
                return;
            }
            File dst = new File(updatesDir, "bharat-traffic-escape-update.apk");
            if (!src.getAbsolutePath().equals(dst.getAbsolutePath())) {
                copyFile(src, dst);
            }

            // 2. Hardened verification: package name, higher versionCode, matching signing cert
            String verifyErr = verifyApkArchive(ctx, dst);
            if (verifyErr != null) {
                dst.delete();
                src.delete();
                emitSignal("install_error", verifyErr);
                return;
            }

            // 3. Android 8+ "Install unknown apps" permission check
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    && !ctx.getPackageManager().canRequestPackageInstalls()) {
                Intent perm = new Intent(
                        Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + ctx.getPackageName())
                );
                perm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                act.startActivity(perm);
                emitSignal("permission_required", "Allow 'Install from this source', then tap Install Update.");
                return;
            }

            // 4. Launch official Android Package Installer directly over the game!
            Uri apkUri = BteFileProvider.getUriForFile(
                    ctx,
                    ctx.getPackageName() + ".btefileprovider",
                    dst
            );
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(apkUri, "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            act.startActivity(install);
            emitSignal("status_changed", "Installer opened! Tap Update to finish (your data stays safe).");
        } catch (Exception e) {
            Log.e(TAG, "installApk failed", e);
            emitSignal("install_error", "Installer error: " + e.getClass().getSimpleName());
        }
    }

    private void copyFile(File src, File dst) throws Exception {
        if (dst.exists()) dst.delete();
        try (FileInputStream in = new FileInputStream(src);
             FileOutputStream out = new FileOutputStream(dst)) {
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) != -1) {
                out.write(buf, 0, n);
            }
            out.getFD().sync();
        }
    }

    private String verifyApkArchive(Context ctx, File apkFile) {
        try {
            PackageManager pm = ctx.getPackageManager();
            int flags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? PackageManager.GET_SIGNING_CERTIFICATES
                    : getLegacySigFlag();

            PackageInfo archive = pm.getPackageArchiveInfo(apkFile.getAbsolutePath(), flags);
            if (archive == null) return "Corrupted APK archive.";
            if (!EXPECTED_PACKAGE.equals(archive.packageName)) return "Rejected: wrong package name.";

            long archiveCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? archive.getLongVersionCode()
                    : getLegacyVersionCode(archive);
            long installedCode = getInstalledVersionCode();
            if (archiveCode <= installedCode) return "Rejected: APK is not newer than installed build.";

            PackageInfo installed = pm.getPackageInfo(ctx.getPackageName(), flags);
            String expectedCert = getFirstCertSha256(installed);
            String archiveCert = getFirstCertSha256(archive);
            if (expectedCert == null || archiveCert == null || !expectedCert.equalsIgnoreCase(archiveCert)) {
                return "Rejected: signing certificate mismatch.";
            }
            return null;
        } catch (Exception e) {
            Log.w(TAG, "verifyApkArchive error: " + e.getMessage());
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
            byte[] d = md.digest(sigs[0].toByteArray());
            StringBuilder sb = new StringBuilder(d.length * 2);
            for (byte b : d) sb.append(String.format("%02x", b & 0xff));
            return sb.toString();
        } catch (Exception e) {
            return null;
        }
    }

    @SuppressWarnings("deprecation")
    private Signature[] getLegacySignatures(PackageInfo pi) {
        return pi.signatures;
    }
}
