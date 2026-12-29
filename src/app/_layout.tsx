import '@/global.css';

import { NotoSansSinhala_400Regular } from '@expo-google-fonts/noto-sans-sinhala/400Regular';
import { NotoSansSinhala_600SemiBold } from '@expo-google-fonts/noto-sans-sinhala/600SemiBold';
import { NotoSerifSinhala_700Bold } from '@expo-google-fonts/noto-serif-sinhala/700Bold';
import { useFonts } from 'expo-font';
import { useLastNotificationResponse } from 'expo-notifications';
import { router, Slot, usePathname } from 'expo-router';
import { ThemeProvider } from 'expo-router/react-navigation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { LogBox, useColorScheme } from 'react-native';

import { AnimatedSplash } from '@/components/animated-splash';
import { reportError, trackScreen } from '@/lib/firebase';
import { extendPoyaReminders } from '@/lib/reminders';
import { NAV_THEME } from '@/lib/theme';

// NativeWind 4 touches this deprecated component; the app does not use it. Remove after upgrading.
LogBox.ignoreLogs(['ImageBackground is deprecated']);

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [loaded, fontError] = useFonts({
    NotoSansSinhala_400Regular,
    NotoSansSinhala_600SemiBold,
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
      <Slot />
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

  // The player is dark in both themes, so its clock and battery icons are always white.
  return <StatusBar style={pathname === '/player' ? 'light' : 'auto'} />;
}
