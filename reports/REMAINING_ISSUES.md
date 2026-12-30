# Remaining Issues & Honest Limitations (v6.0.0)

1. **Physical Device Gameplay & Frame-Time Profiling:** Verify v6.0.0 volumetric cones, puddle reflections, and 18-vehicle Garage turntable on target mid/low-end Android hardware via USB `adb`.
2. **Play Store Server-Side Billing Backend (`BILLING_VERIFY_URL`):** Google Play Billing `7.1.1` integration and ack retry are wired in the `playStore` flavor; live IAP unlocking remains intentionally gated until an HTTPS verification backend is configured.
3. **Google Play In-App Updates Library:** Not bundled yet while distribution uses GitHub direct OTA (`direct` flavor) and Play Store submission is pending.
4. **Deeper Long-Form Hindi Copy:** All primary navigation, HUD, power-ups, Phatak states, modals, and buttons switch dynamically between `EN` and `हिन्दी`; longer descriptive help paragraphs remain concise English strings.
5. **Repository Screenshot History:** `store_assets/screenshots/` retains historical release screenshots (`~20.4 MB` in Git only — excluded from APK/AAB bundles).
