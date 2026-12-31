#!/usr/bin/env python3
"""
Injects the hardened native BteUpdater GodotPlugin + FileProvider + REQUEST_INSTALL_PACKAGES
into Godot 3.6.3's unzipped android_source.zip custom Gradle build template.
Run in GitHub Actions CI before `godot --export "Android"`.
"""
import os
import re
import shutil
import sys
import zipfile

TEMPLATE_ZIP = os.path.expanduser("~/.local/share/godot/templates/3.6.3.stable/android_source.zip")
GODOT_APP = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.abspath("godot_app")
BUILD_DIR = os.path.join(GODOT_APP, "android", "build")
NATIVE_DIR = os.path.join(GODOT_APP, "native_updater")

def main():
    if not os.path.isfile(TEMPLATE_ZIP):
        raise SystemExit(f"Missing Godot android_source.zip: {TEMPLATE_ZIP}")

    # 1. Unzip fresh android_source.zip into godot_app/android/build
    if os.path.isdir(BUILD_DIR):
        shutil.rmtree(BUILD_DIR)
    os.makedirs(BUILD_DIR, exist_ok=True)
    with zipfile.ZipFile(TEMPLATE_ZIP, "r") as zf:
        zf.extractall(BUILD_DIR)

    # Mark template version so Godot 3.6.3 recognizes custom build cleanly
    ver_file = os.path.join(GODOT_APP, "android", ".build_version")
    with open(ver_file, "w", encoding="utf-8") as f:
        f.write("3.6.3.stable\n")

    # CRITICAL: .gdignore stops Godot 3.6 editor from creating .png.import inside res/drawable-*/!
    with open(os.path.join(BUILD_DIR, ".gdignore"), "w", encoding="utf-8") as f:
        f.write("")

    # 2. Copy BteUpdater.java & BteFileProvider.java into src/com/bharattrafficescape/game/
    java_dst_dir = os.path.join(BUILD_DIR, "src", "com", "bharattrafficescape", "game")
    os.makedirs(java_dst_dir, exist_ok=True)
    shutil.copy2(os.path.join(NATIVE_DIR, "BteUpdater.java"), os.path.join(java_dst_dir, "BteUpdater.java"))
    shutil.copy2(os.path.join(NATIVE_DIR, "BteFileProvider.java"), os.path.join(java_dst_dir, "BteFileProvider.java"))

    # 3. Copy strictly-scoped bte_file_paths.xml into res/xml/
    xml_dir = os.path.join(BUILD_DIR, "res", "xml")
    os.makedirs(xml_dir, exist_ok=True)
    shutil.copy2(os.path.join(NATIVE_DIR, "bte_file_paths.xml"), os.path.join(xml_dir, "bte_file_paths.xml"))

    # 4. Ensure build.gradle includes androidx.core:core & sees src/ for java.srcDirs
    bg_path = os.path.join(BUILD_DIR, "build.gradle")
    with open(bg_path, "r", encoding="utf-8") as f:
        bg = f.read()

    if "androidx.core:core:" not in bg:
        # Insert ONLY inside top-level app dependencies { ... } (NOT buildscript { dependencies { ... } }!)
        bg, n = re.subn(
            r"(?m)^dependencies\s*\{",
            "dependencies {\n    implementation 'androidx.core:core:1.12.0'\n    implementation 'androidx.annotation:annotation:1.7.1'",
            bg,
            count=1,
        )
        if n == 0:
            raise SystemExit("Could not find top-level dependencies { block in build.gradle")
        print("Added androidx.core:core:1.12.0 & annotation:1.7.1 to top-level dependencies {}")

    if "main.java.srcDirs" in bg:
        print("Confirmed main.java.srcDirs present in build.gradle")
    else:
        print("NOTE: Check java sourceSet layout in build.gradle")
        for line in bg.splitlines():
            if "srcDirs" in line or "sourceSets" in line:
                print("  BG:", line)

    if "useLegacyPackaging" not in bg:
        # Compress native .so libs inside APK to cut size roughly in half (~71 MB -> ~34 MB)!
        bg, pn = re.subn(
            r"(?m)^android\s*\{",
            "android {\n    packagingOptions {\n        jniLibs {\n            useLegacyPackaging = true\n        }\n    }",
            bg,
            count=1,
        )
        if pn:
            print("Enabled jniLibs.useLegacyPackaging = true in android {} for slim APK!")

    with open(bg_path, "w", encoding="utf-8") as f:
        f.write(bg)

    # 5. Patch AndroidManifest.xml with REQUEST_INSTALL_PACKAGES, FileProvider & BteUpdater plugin meta-data
    mf_path = os.path.join(BUILD_DIR, "AndroidManifest.xml")
    with open(mf_path, "r", encoding="utf-8") as f:
        mf = f.read()

    if "REQUEST_INSTALL_PACKAGES" not in mf:
        mf = mf.replace(
            "<application",
            '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n\n    <application',
            1,
        )

    plugin_block = """
        <meta-data
            android:name="org.godotengine.plugin.v1.BteUpdater"
            android:value="com.bharattrafficescape.game.BteUpdater" />
        <provider
            android:name="com.bharattrafficescape.game.BteFileProvider"
            android:authorities="${applicationId}.btefileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/bte_file_paths" />
        </provider>
    </application>"""

    if "org.godotengine.plugin.v1.BteUpdater" not in mf:
        if "</application>" not in mf:
            raise SystemExit("Missing </application> in AndroidManifest.xml")
        mf = mf.replace("</application>", plugin_block, 1)

    with open(mf_path, "w", encoding="utf-8") as f:
        f.write(mf)

    # Ensure gradlew is executable
    gradlew = os.path.join(BUILD_DIR, "gradlew")
    if os.path.isfile(gradlew):
        os.chmod(gradlew, 0o755)

    # Print manifest snippet for CI audit log
    print("=== INJECTED BteUpdater INTO ANDROID CUSTOM BUILD ===")
    print("  java:", os.path.join(java_dst_dir, "BteUpdater.java"))
    print("  xml: ", os.path.join(xml_dir, "bte_file_paths.xml"))
    print("  manifest patched OK (REQUEST_INSTALL_PACKAGES + FileProvider + BteUpdater meta-data)")

    # Print sourceSets block so we catch any Godot 3.6 quirk immediately
    bg_lines = bg.splitlines()
    for i, ln in enumerate(bg_lines, 1):
        if any(k in ln for k in ("java.srcDirs", "compileSdk", "targetSdk", "minSdk", "androidx.core")):
            print(f"  build.gradle:{i}: {ln.strip()}")
            if "java.srcDirs" in ln:
                for extra in bg_lines[i:i+5]:
                    print(f"    {extra.strip()}")

if __name__ == "__main__":
    main()
