import '@/global.css';

import { NotoSansSinhala_400Regular } from '@expo-google-fonts/noto-sans-sinhala/400Regular';
import { NotoSansSinhala_600SemiBold } from '@expo-google-fonts/noto-sans-sinhala/600SemiBold';
import { NotoSansSinhala_800ExtraBold } from '@expo-google-fonts/noto-sans-sinhala/800ExtraBold';
import { NotoSerifSinhala_700Bold } from '@expo-google-fonts/noto-serif-sinhala/700Bold';
import { useFonts } from 'expo-font';
import { useLastNotificationResponse } from 'expo-notifications';
import { router, Stack, usePathname } from 'expo-router';
import { ThemeProvider } from 'expo-router/react-navigation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { LogBox, useColorScheme } from 'react-native';

import { AnimatedSplash } from '@/components/animated-splash';
import { AppHeader } from '@/components/app-header';
import { reportError, trackScreen } from '@/lib/firebase';
import { extendPoyaReminders } from '@/lib/reminders';
import { NAV_THEME } from '@/lib/theme';

// NativeWind 4 touches this deprecated component; the app does not use it. Remove after upgrading.
LogBox.ignoreLogs(['ImageBackground is deprecated']);

// Keeps home underneath any page opened from a link, so Back always leads there.
export const unstable_settings = { anchor: '(drawer)' };

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [loaded, fontError] = useFonts({
    NotoSansSinhala_400Regular,
    NotoSansSinhala_600SemiBold,
    NotoSansSinhala_800ExtraBold,
    NotoSerifSinhala_700Bold,
  });
  // If fonts fail, carry on with the phone's own Sinhala font.
  const ready = loaded || fontError !== null;

  useEffect(() => {
    if (fontError) reportError(fontError);
    if (ready) SplashScreen.hide();
  }, [ready, fontError]);

  if (!ready) return null;

  return (
    <ThemeProvider value={NAV_THEME[scheme]}>
      <Stack
        screenOptions={{
          // The one place that sets page transitions for the whole app.
          animation: 'ios_from_right',
          header: ({ navigation, options }) => (
            <AppHeader title={options.title ?? ''} action="back" onPress={navigation.goBack} />
          ),
        }}>
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="gatha" options={{ title: 'අද දවසේ ගාථාව' }} />
        <Stack.Screen name="player" options={{ title: 'හඬ වාදකය' }} />
        <Stack.Screen name="places" options={{ title: 'පූජනීය ස්ථාන' }} />
        <Stack.Screen name="wallpapers" options={{ title: 'බිතුපත්' }} />
        <Stack.Screen name="settings" options={{ title: 'සැකසුම්' }} />
      </Stack>
      <NavigationEffects />
      <AnimatedSplash />
    </ThemeProvider>
  );
}

/** Records screen views, and opens the right page when a notification is tapped. */
function NavigationEffects() {
  const pathname = usePathname();
  const response = useLastNotificationResponse();

  useEffect(() => trackScreen(pathname), [pathname]);

  useEffect(() => {
    extendPoyaReminders().catch(reportError);
  }, []);

  useEffect(() => {
    const url = response?.notification.request.content.data?.url;
    if (url === '/gatha' || url === '/poya') router.navigate(url);
  }, [response]);

  // Home has a coloured header, so its status bar icons are always light.
  return <StatusBar style={pathname === '/' ? 'light' : 'auto'} />;
}
