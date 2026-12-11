# Arcanova Android App Plan

## Decision

- Product name: Arcanova
- Platform: Android only
- Distribution: APK shared directly in the QQ group
- Approach: Capacitor native Android container with locally bundled web assets
- Existing game backend, Neon account system, lifetime license flow, and game logic remain in place.

## Repository implementation

The Android project lives in `android-app/` on the isolated branch `app/arcanova-android`. The main game page and its four local JavaScript modules are copied into the Capacitor web bundle at build time. The production web page and backend are not modified by this scaffold.

## Build stages

1. Produce a debug APK with GitHub Actions.
2. Install on a physical Android phone and test login, license status/redeem, AI API calls, saves, import/export, music QR flow, and app lifecycle.
3. Resolve CORS/origin and WebView compatibility issues without exposing secrets.
4. Add branded launcher/adaptive icons and a polished splash screen.
5. Create a release keystore outside the repository, store it in GitHub Actions secrets, and produce a signed release APK.
6. Publish versioned APKs and checksums to the QQ group.

## Known integration checks

- Capacitor Android's local origin is normally `https://localhost`; Render's `ALLOWED_ORIGINS` and Neon Auth's allowed-origin/CORS configuration must be checked before the app can authenticate and call the API.
- Browser localStorage in the Android WebView is app-local and does not automatically synchronize with Chrome. Existing cloud-backed account/license data remains server-side; local game saves require explicit export/import or a later cloud-save feature.
- Music session state is currently held in the Render process memory. This is a backend limitation, not solved by packaging the client.
- A debug APK is not a public release artifact. A stable release signing key is required for future in-place updates.
