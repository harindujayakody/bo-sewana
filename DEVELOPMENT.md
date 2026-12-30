# Working on Bo Sewana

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

Ads are off until the closed test is over. The switch is `ADS_ON` in `src/lib/ads-on.ts`.

Only Google's test IDs are used. Before release, replace the app IDs in `app.config.ts`
and `AD_UNITS` in `src/lib/ads.ts`, and set up a consent message in AdMob.
A banner stays above the bottom bar, with a labelled gap so nobody taps it by mistake. One ad card sits
among the කවි බණ and පිරිත් cards. A video in settings, played only when asked for, turns ads off for
3 hours. Settings and policy pages have no ads.

## Notifications

Two local reminders, turned on by the user: the daily gatha at 6.30 am, and 6 pm on the evening
before each Poya day. No server is needed.

## Poya days and widget

Dates are in `src/data/poya.ts` and run to December 2027. Add each new year from its gazette and
release an update before the list ends. The Android widget (`src/widgets/poya-widget.tsx`) redraws
every hour through `plugins/with-widget-refresh.js`. After changing the widget, rebuild the app.

## Map and wallpapers

Places are in `src/data/places.ts`. The map uses OpenStreetMap data from OpenFreeMap, which is free and
needs no key but comes with no uptime guarantee. Its look is set in `src/lib/map-style.ts`.
Wallpapers are 2160 × 3840 lossless WebP files in R2 (`wallpapers/<id>.webp`), made from the supplied
artwork with Upscayl (High Fidelity). The app ships small previews. `modules/wallpaper` is a small Android module
that sets them; iOS does not allow this.

## Sharing

Links look like `https://bosewana.web.app/listen/<id>`. `npm run pages` writes a page for each one,
and runs before every `firebase deploy --only hosting`. Android opens them straight in the app
because `docs/.well-known/assetlinks.json` lists the SHA-256 of all three Play signing keys (previous,
current and post-quantum). Never add the debug key: it is public.

## Design

Lit pictures on plain white screens. Colours are in `src/lib/palette.json` and the
shared card is `src/components/art-card.tsx`. Pictures for gathas, audio and books are in `assets/art`,
listed in `src/data/art.ts`. Front page and Poya pictures are in `assets/scenes`, compressed from
the supplied artwork (the Poya originals are in Git history, up to PR 44). Headings use Noto Serif Sinhala and the
rest Noto Sans Sinhala: other bold Sinhala fonts
we tried drop the mark in "ෝ", which misspells words.

## Policy pages

Texts are in `src/data/info-pages.ts` and shown in the app under සැකසුම්. `npm run pages` writes the
same texts to `docs/` as web pages, and `firebase deploy --only hosting --project bo-sewana` publishes
them to https://bosewana.web.app. Google Play's privacy link is https://bosewana.web.app/privacy.

## Signed builds

The upload key and its password are kept outside this project and must never be committed. After
`npx expo prebuild -p android`, run this in `android/` with your key's details:

```bash
./gradlew :app:bundleRelease :app:assembleRelease \
  -Pandroid.injected.signing.store.file=<upload.jks> -Pandroid.injected.signing.store.password=<password> \
  -Pandroid.injected.signing.key.alias=upload -Pandroid.injected.signing.key.password=<password>
```

The version code is 1 until `android.versionCode` is set in `app.config.ts`. Raise it for every upload
to Google Play. For a smaller .apk for
phones, add `-PreactNativeArchitectures=arm64-v8a,armeabi-v7a`. Finished files go in `release/`, which
Git ignores.

## Before release

- `src/data/gathas.ts` must be checked by a monk or Pali scholar. The Pali was compared with published
  chanting books and SuttaCentral; the Sinhala meanings are our own.
