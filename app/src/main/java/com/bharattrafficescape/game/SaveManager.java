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
 * Atomic JSON local save manager with backup file (.bak) and safe corruption recovery.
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
            // Validate JSON before committing to disk
            new JSONObject(jsonPayload);

            // Preserve previous valid save as backup
            if (saveFile.exists() && readValidatedJson(saveFile) != null) {
                copyFile(saveFile, backupFile);
            }

            // Write to temporary file then atomically rename
            try (FileOutputStream fos = new FileOutputStream(tempFile)) {
                fos.write(jsonPayload.getBytes(StandardCharsets.UTF_8));
                fos.getFD().sync();
            }
            if (saveFile.exists()) {
                saveFile.delete();
            }
            return tempFile.renameTo(saveFile);
        } catch (Exception e) {
            return false;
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
        } catch (Exception ignored) {
        }
    }
}
