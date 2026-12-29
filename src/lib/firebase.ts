import { getAnalytics, logEvent } from '@react-native-firebase/analytics';
import { getApps } from '@react-native-firebase/app';
import { getCrashlytics, recordError } from '@react-native-firebase/crashlytics';

// False until google-services.json is added, so the app still runs without Firebase.
const enabled = getApps().length > 0;

// Creating the instance installs Crashlytics' handler for uncaught JS errors.
if (enabled) getCrashlytics();

export function trackScreen(name: string) {
  if (enabled) logEvent(getAnalytics(), 'screen_view', { screen_name: name, screen_class: name });
}

export function reportError(error: unknown) {
  console.warn(error);
  if (enabled) {
    recordError(getCrashlytics(), error instanceof Error ? error : new Error(String(error)));
  }
}
