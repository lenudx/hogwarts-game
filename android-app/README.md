# Arcanova Android

This directory contains the Android application shell for Arcanova. The original web game remains the source of truth; this project packages a local copy of its entry page and required JavaScript modules into a Capacitor Android WebView.

## App identity

- Display name: Arcanova
- Android application ID: `com.arcanova.wizardingworld`
- Distribution target: signed APK shared through the QQ group
- Initial build: debug APK for internal device testing only

## Build locally

Requirements: Node.js 24+, Android Studio with Android SDK, and a compatible JDK installed by Android Studio.

From this directory:

```bash
npm install
npm run prepare:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The debug APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Cloud build

The GitHub Actions workflow `.github/workflows/arcanova-android-debug.yml` creates a clean Capacitor Android project and uploads the debug APK as a workflow artifact. This is for internal testing, not public release.

## Important release requirements

1. Keep the Android application ID unchanged after publishing.
2. Generate and securely retain one release signing key. Never commit the keystore or passwords.
3. Release APKs must always use the same signing key to support in-place updates.
4. Test Neon Auth, the Render API CORS policy, local storage, import/export, music playback, keyboard resizing, and Android back navigation on real devices.
5. The app does not contain server credentials. AI provider keys remain user-configured and must not be embedded in the APK.

## Source synchronization

Run `npm run prepare:web` before each build. It copies the current root game page and its four local JavaScript modules into `www/`; generated web assets are not committed.
