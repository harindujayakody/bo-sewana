import { existsSync } from 'node:fs';

import type { ExpoConfig } from 'expo/config';

// Firebase switches on once its config files are in the project root (see README).
const hasFirebaseAndroid = existsSync('./google-services.json');
const hasFirebaseIos = existsSync('./GoogleService-Info.plist');

const config: ExpoConfig = {
  name: 'බෝ සෙවණ',
  slug: 'bo-sewana',
  scheme: 'bosewana',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  userInterfaceStyle: 'light',
  ios: {
    bundleIdentifier: 'com.infiax.bosewana',
    ...(hasFirebaseIos && { googleServicesFile: './GoogleService-Info.plist' }),
  },
  android: {
    package: 'com.infiax.bosewana',
    // Shared links open the app once docs/.well-known/assetlinks.json holds the Play signing key.
    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: true,
        category: ['BROWSABLE', 'DEFAULT'],
        data: ['/listen', '/gatha', '/book', '/wallpaper'].map((pathPrefix) => ({
          scheme: 'https',
          host: 'bosewana.web.app',
          pathPrefix: `${pathPrefix}/`,
        })),
      },
    ],
    // The privacy policy promises that settings and downloads stay on the phone.
    allowBackup: false,
    // Added by libraries. This app never uses location or shared storage, or draws over other apps.
    blockedPermissions: [
      'android.permission.ACCESS_COARSE_LOCATION',
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.WRITE_EXTERNAL_STORAGE',
    ],
    adaptiveIcon: {
      backgroundColor: '#A8141C',
      foregroundImage: './assets/images/adaptive-foreground.png',
      monochromeImage: './assets/images/adaptive-foreground.png',
    },
    ...(hasFirebaseAndroid && { googleServicesFile: './google-services.json' }),
  },
  plugins: [
    './plugins/with-short-object-paths',
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#FFFFFF',
        image: './assets/images/splash.png',
        imageWidth: 267,
      },
    ],
    ['expo-notifications', { icon: './assets/images/notification.png', color: '#A8141C' }],
    [
      'expo-audio',
      {
        enableBackgroundPlayback: true,
        // The app only plays audio, so it must not ask for the microphone.
        recordAudioAndroid: false,
        microphonePermission: false,
      },
    ],
    '@maplibre/maplibre-react-native',
    './plugins/with-widget-pictures',
    './plugins/with-widget-refresh',
    [
      'expo-widgets',
      {
        enableAndroid: true,
        widgets: [
          {
            name: 'PoyaWidget',
            displayName: 'ඊළඟ පෝය දිනය',
            description: 'ඊළඟ පෝය දිනයට තව දින කීයද කියා පෙන්වයි',
            android: {
              targetCellWidth: 3,
              targetCellHeight: 2,
              // Any shorter and the large text would be cut off.
              resizeMode: 'horizontal',
              initialLayout: './src/widgets/poya-widget.tsx',
            },
          },
        ],
      },
    ],
    [
      'react-native-google-mobile-ads',
      {
        // Google's public sample app IDs. Replace before release.
        androidAppId: 'ca-app-pub-3940256099942544~3347511713',
        iosAppId: 'ca-app-pub-3940256099942544~1458002511',
      },
    ],
    ...(hasFirebaseAndroid || hasFirebaseIos
      ? ['@react-native-firebase/app', '@react-native-firebase/crashlytics']
      : []),
  ],
  experiments: { typedRoutes: true, reactCompiler: true },
};

export default config;
