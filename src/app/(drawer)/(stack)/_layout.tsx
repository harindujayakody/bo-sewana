import { Stack } from 'expo-router';
import { useDrawerProgress } from 'expo-router/drawer';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { AppHeader } from '@/components/app-header';
import { BottomBar } from '@/components/bottom-bar';

// Keeps home underneath any page opened from a link, so Back always leads there.
export const unstable_settings = { anchor: '(tabs)' };

/** Every page of the app. They move above the bottom bar, which stays where it is. */
export default function StackLayout() {
  const drawer = useDrawerProgress();
  // The page softens behind the open menu. Phones before Android 12 only get the dark backdrop.
  const behindMenu = useAnimatedStyle(() => ({
    filter: drawer.get() > 0 ? [{ blur: drawer.get() * 8 }] : [],
  }));

  return (
    <Animated.View style={[{ flex: 1 }, behindMenu]}>
      <View className="flex-1 overflow-hidden">
        <Stack
          screenOptions={{
            // The one place that sets page transitions for the whole app.
            animation: 'ios_from_right',
            header: ({ navigation, options }) => (
              <AppHeader
                title={options.title ?? ''}
                action="back"
                onPress={navigation.goBack}
                right={options.headerRight?.({})}
              />
            ),
          }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="gatha" options={{ title: 'අද දවසේ ගාථාව' }} />
          <Stack.Screen name="pirith" options={{ title: 'පිරිත්' }} />
          <Stack.Screen name="player" options={{ title: 'දැන් අසමින්' }} />
          <Stack.Screen name="poya" options={{ title: 'පෝය දින' }} />
          <Stack.Screen name="places" options={{ title: 'පූජනීය ස්ථාන' }} />
          <Stack.Screen name="wallpapers" options={{ title: 'පින්තූර' }} />
          <Stack.Screen name="settings" options={{ title: 'සැකසුම්' }} />
        </Stack>
      </View>
      <BottomBar />
    </Animated.View>
  );
}
