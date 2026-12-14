# ડાંગર હિસાબ

Gujarati rice-farming ledger for plot expenses, income, partner settlements, crop-stage reminders, voice notes, and offline JSON backup.

The app is a single-page HTML application. Its data is kept locally in each browser or device using `localStorage`; use the built-in JSON backup to move data between installations.

## Install as a web app

Open [the live app](https://jayeshparmar0457-ui.github.io/maari-kheti/) in a supported browser and choose **Install app** or **Add to Home Screen**. The PWA caches its app shell for offline use.

## Android app

The Android wrapper uses Capacitor and bundles the same local app files, so it works without a network connection.

```sh
npm ci
npm run android:build
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. GitHub Actions also builds an APK on every push to `main`; download it from the **Build Android APK** workflow run's artifacts.

## Local web build

```sh
npm ci
npm run build:web
```

The static site output is written to `dist/`. GitHub Pages deploys this output from `main`.
