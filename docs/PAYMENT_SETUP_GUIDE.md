# Payment & Google Play Billing Setup Guide (V4.2.0)

**App:** Bharat Traffic Escape (`com.bharattrafficescape.game`)

## Flavor Separation (Implemented in V4.2.0)
| Build Flavor | Channel | Billing Implementation |
|---|---|---|
| `playStore` | Google Play Store (AAB) | **Real `com.android.billingclient:billing:7.1.1`** (`app/src/playStore/.../FlavorBillingAdapter.java`) |
| `direct` | GitHub Releases (APK) | Clean disabled stub (`app/src/direct/.../FlavorBillingAdapter.java`) — zero Billing SDK |

## Configured Non-Consumable Product IDs
- `premium_upgrade`
- `remove_ads`
- `vehicle_pack`
- `skin_pack`
- `extra_levels`
- `supporter_edition`

## Security Guarantee
**Entitlements are NEVER granted purely client-side.**  
`FlavorBillingAdapter.java` checks `BuildConfig.BILLING_VERIFY_URL`:
- If empty, purchases report honest `verification_required` status and stay locked.
- When configured via `-PBILLING_VERIFY_URL=https://your-verifier.example.com/verify`, the app POSTs `{ packageName, products, purchaseToken, orderId }` over HTTPS and only acknowledges & unlocks when the backend returns `{ "valid": true }`.

## Manual Owner Steps to Activate Live Billing on Google Play
1. Upload `bharat-traffic-escape-v4.2.0-playstore.aab` to a Google Play Console Internal Testing track.
2. Create the 6 `non_consumable` one-time products in **Play Console → Monetize → Products → In-app products**.
3. Deploy a lightweight HTTPS verification backend (Cloud Function / Worker) calling the **Google Play Developer API** with a Play Console service account.
4. Build the Play Store AAB with:
   ```bash
   gradle bundlePlayStoreRelease -PBILLING_VERIFY_URL=https://your-verifier.example.com/verify
   ```
5. Test purchases, `PENDING`, `CANCEL`, and **Restore Purchases** with Play Console **License Testers** before public launch.
