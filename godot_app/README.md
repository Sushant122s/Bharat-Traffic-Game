# Bharat Traffic Escape — Native Godot 3.6.3 LTS Edition

3D Indian Traffic Escape Puzzle Game featuring **7 real Blender 5.3 sculpted `.glb` vehicles**, **150 BFS-verified levels**, **5 isolated modes**, **Railway Phatak & Traffic Signal mechanics**, **Crane Lift & Free Green power-ups**, **3D Garage Hero Skins**, **English / Hinglish UI toggle**, stereo OGG audio, and crash-safe atomic saves.

## Controls & Gameplay
- Slide vehicles horizontally or vertically along their lane to free the hero car through the **EXIT ->** gate.
- **Undo / Reset / Horn / Hint** (exact BFS solver) / **Crane Lift** (removes a blocking non-hero vehicle once) / **Free Green** (opens red signal & closed Phatak instantly).
- Customize hero car paint in the **Garage** modal and switch **English / Hinglish** in **Settings** (Godot 3.6 LTS does not ship HarfBuzz Indic shaping, so Hinglish keeps text crisp in Poppins).

## Local Run (Windows)
```powershell
& "C:\Users\susha\AppData\Local\Programs\godot-3.6.3\Godot_v3.6.3-stable_win64.exe" --path "c:\Users\susha\Desktop\game_godot"
```

## Headless Verification
```powershell
& "C:\Users\susha\AppData\Local\Programs\godot-3.6.3\Godot_v3.6.3-stable_win64.exe" --path "c:\Users\susha\Desktop\game_godot" --no-window --script res://scripts/TestCore.gd
```

## Android Cloud Build (Free GitHub Actions)
Push this repository to GitHub to run `.github/workflows/android-build.yml`, which imports all assets, executes `TestCore.gd`, exports `build/BharatTrafficEscape-debug.apk` (`minSdk 21`, `targetSdk 34`, `arm64-v8a` + `armeabi-v7a`, `*.json` included), and uploads the APK + SHA-256 checksum as a workflow artifact.

> **Security**: Never commit `*.keystore`, `*.jks`, `*.p12`, `*.pem`, or passwords.
