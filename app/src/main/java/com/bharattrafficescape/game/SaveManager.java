package com.bharattrafficescape.game;

import android.content.Context;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

/**
 * Crash-safe atomic JSON local save manager with validated backup (.bak) and rollback recovery.
 * Guarantees the last known valid save is NEVER erased before a verified replacement is stored.
 */
public class SaveManager {
    private static final String SAVE_FILE = "bte_save_v1.json";
    private static final String BACKUP_FILE = "bte_save_v1.json.bak";
    private static final String TEMP_FILE = "bte_save_v1.json.tmp";

    private final File saveFile;
    private final File backupFile;
    private final File tempFile;

    public SaveManager(Context context) {
        File dir = context.getFilesDir();
        this.saveFile = new File(dir, SAVE_FILE);
        this.backupFile = new File(dir, BACKUP_FILE);
        this.tempFile = new File(dir, TEMP_FILE);
    }

    public synchronized String loadSave() {
        String primary = readValidatedJson(saveFile);
        if (primary != null) return primary;
        String bak = readValidatedJson(backupFile);
        if (bak != null) {
            writeSave(bak);
            return bak;
        }
        return "";
    }

    public synchronized boolean writeSave(String jsonPayload) {
        if (jsonPayload == null || jsonPayload.isEmpty()) return false;
        try {
            // 1. Validate incoming payload BEFORE touching disk
            new JSONObject(jsonPayload);

            // 2. Write & fsync temporary file first
            try (FileOutputStream fos = new FileOutputStream(tempFile)) {
                fos.write(jsonPayload.getBytes(StandardCharsets.UTF_8));
                fos.getFD().sync();
            }

            // 3. Verify the written temp file reads back as valid JSON
            if (readValidatedJson(tempFile) == null) {
                tempFile.delete();
                return false;
            }

            // 4. Preserve current valid primary as .bak BEFORE replacing primary
            String prevValid = readValidatedJson(saveFile);
            if (prevValid != null) {
                writeBackupVerified(prevValid);
            }

            // 5. Atomic replace (fallback copy with rollback protection if rename fails on legacy FS)
            if (tempFile.renameTo(saveFile)) {
                return true;
            }
            if (saveFile.exists() && !saveFile.delete()) {
                tempFile.delete();
                return false;
            }
            if (tempFile.renameTo(saveFile)) {
                return true;
            }
            // Rollback from backup if primary is missing after interrupted move
            String bak = readValidatedJson(backupFile);
            if (bak != null) {
                copyFile(backupFile, saveFile);
            }
            return false;
        } catch (Exception e) {
            if (tempFile.exists()) tempFile.delete();
            return false;
        }
    }

    private void writeBackupVerified(String content) {
        File bakTmp = new File(backupFile.getParentFile(), BACKUP_FILE + ".tmp");
        try (FileOutputStream fos = new FileOutputStream(bakTmp)) {
            fos.write(content.getBytes(StandardCharsets.UTF_8));
            fos.getFD().sync();
        } catch (Exception e) {
            bakTmp.delete();
            return;
        }
        if (readValidatedJson(bakTmp) != null) {
            bakTmp.renameTo(backupFile);
        } else {
            bakTmp.delete();
        }
    }

    private String readValidatedJson(File f) {
        if (!f.exists() || f.length() == 0) return null;
        try (FileInputStream fis = new FileInputStream(f);
             BufferedReader br = new BufferedReader(new InputStreamReader(fis, StandardCharsets.UTF_8))) {
            StringBuilder sb = new StringBuilder();
            String line;
            while ((line = br.readLine()) != null) {
                sb.append(line);
            }
            String content = sb.toString();
            new JSONObject(content);
            return content;
        } catch (Exception e) {
            return null;
        }
    }

    private void copyFile(File src, File dst) {
        try (FileInputStream in = new FileInputStream(src);
             FileOutputStream out = new FileOutputStream(dst)) {
            byte[] buf = new byte[4096];
            int len;
            while ((len = in.read(buf)) > 0) {
                out.write(buf, 0, len);
            }
            out.getFD().sync();
        } catch (Exception ignored) {
        }
    }
}
