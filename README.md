# බෝ සෙවන (Bo Sewana)

A Sinhala Buddhist companion app, made easy to use for people aged 40 and over.
Android first, built with Expo and React Native so iOS can follow.

## Run it

Needs Node 22+, the Android SDK and a JDK. Set `ANDROID_HOME` and `JAVA_HOME`.
Expo Go will not work, because the app has its own native modules.

```sh
npm install
npm run android     # builds, installs and starts the app
npm start           # later runs, when only TypeScript changed
```

Checks: `npm run typecheck`, `npm run lint`, `npm test`.

## Firebase (Analytics and Crashlytics)

The app runs without Firebase until you add its config:

1. In the Firebase console, add an Android app with the package `com.infiax.bosewana`.
2. Put `google-services.json` in the project root. It is git-ignored because this repo is public.
3. Run `npx expo prebuild --clean`, then `npm run android`.

Crashlytics does not send reports from debug builds by default.

## AdMob

Only Google's test IDs are used. Before release, replace the app IDs in `app.config.ts`
and the banner unit in `src/components/ad-banner.tsx`, and set up a consent message in AdMob.
Ads stay off the reading screens.

## Notifications

One daily local reminder at 6.30, turned on by the user in සැකසුම්. No server is needed.

## Before release

- `src/data/gathas.ts` must be checked by a monk or Pali scholar. The Pali was compared with published
  chanting books and SuttaCentral; the Sinhala meanings are our own.
