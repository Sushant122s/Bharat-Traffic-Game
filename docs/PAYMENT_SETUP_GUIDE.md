# Payment & Monetization Setup Guide (V4.0)

**App:** Bharat Traffic Escape (`com.bharattrafficescape.game`)  
**Current State:** **SANDBOX / DISABLED** — zero live charges, zero fake purchases, zero hardcoded secrets.

## Distribution Policy Separation
| Build Flavor | Channel | Digital Purchase Mechanism |
|---|---|---|
| `playStore` | Google Play Store (AAB) | **Google Play Billing Library** (required for digital goods) |
| `direct` | GitHub Releases (APK) | Digital IAP intentionally disabled until an approved provider is configured |

## Configured Product Catalog (`js/monetization.js`)
| Product ID | Type | Description |
|---|---|---|
| `premium_upgrade` | `non_consumable` | Ad-free upgrade + bonus garage liveries |
| `remove_ads` | `non_consumable` | Permanently removes optional interstitial breaks |
| `vehicle_pack` | `non_consumable` | Cosmetic fleet bundle (zero pay-to-win) |
| `skin_pack` | `non_consumable` | All 8 tricolor & coastal paint liveries |
| `extra_levels` | `non_consumable` | Future curated expansion puzzles |
| `supporter_edition` | `non_consumable` | Support creator Sushant Pandey (cosmetic badge) |

## Manual Steps Required by Owner Before Enabling Live Billing
1. Register/verify your **Google Play Console** developer account and upload the `playStore` AAB to an Internal Testing track.
2. Create the 6 `non_consumable` one-time products in **Play Console → Monetize → Products → In-app products** with your chosen INR/global prices.
3. Add the Play Billing dependency to `app/build.gradle` inside `playStoreImplementation`:
   `playStoreImplementation 'com.android.billingclient:billing:7.x.x'`
4. Deploy a **lightweight backend verification endpoint** (e.g., Cloud Function / Worker) using the Google Play Developer API to validate `purchaseToken` server-side before granting entitlements. **Never trust client-only purchase flags.**
5. Handle `PENDING` purchases, `RESTORE`, and `VOIDED` / refund revocations.
6. Test with Play Console **License Testers** (sandbox cards) before releasing to production.
