import { existsSync } from 'node:fs';

import type { ExpoConfig } from 'expo/config';

// Firebase switches on once its config files are in the project root (see README).
const hasFirebaseAndroid = existsSync('./google-services.json');
const hasFirebaseIos = existsSync('./GoogleService-Info.plist');

const config: ExpoConfig = {
  name: 'බෝ සෙවන',
  slug: 'bo-sewana',
  scheme: 'bosewana',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: 'com.infiax.bosewana',
    ...(hasFirebaseIos && { googleServicesFile: './GoogleService-Info.plist' }),
  },
  android: {
    package: 'com.infiax.bosewana',
    adaptiveIcon: {
      backgroundColor: '#1F4A33',
      foregroundImage: './assets/images/adaptive-foreground.png',
      monochromeImage: './assets/images/adaptive-monochrome.png',
    },
    ...(hasFirebaseAndroid && { googleServicesFile: './google-services.json' }),
  },
  plugins: [
    './plugins/with-short-object-paths',
    'expo-router',
    [
      'expo-splash-screen',
      { backgroundColor: '#1F4A33', image: './assets/images/splash.png', imageWidth: 160 },
    ],
    ['expo-notifications', { icon: './assets/images/notification.png', color: '#1F4A33' }],
    [
      'expo-audio',
      {
        enableBackgroundPlayback: true,
        // The app only plays audio, so it must not ask for the microphone.
        recordAudioAndroid: false,
        microphonePermission: false,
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
