import { Asset } from 'expo-asset';
import { Image } from 'expo-image';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { WALLPAPERS } from '@/data/wallpapers';
import { reportError } from '@/lib/firebase';

import wallpaperModule from '../../../modules/wallpaper';

const MESSAGES = {
  home: 'මුල් තිරයට යෙදුවා.',
  lock: 'අගුළු තිරයට යෙදුවා.',
  busy: 'යොදමින්…',
  failed: 'යෙදිය නොහැකි විය. නැවත උත්සාහ කරන්න.',
};

export default function WallpaperScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bottom } = useSafeAreaInsets();
  const [message, setMessage] = useState<keyof typeof MESSAGES | null>(null);
  const wallpaper = WALLPAPERS.find((item) => item.id === id);
  if (!wallpaper) return <Redirect href="/wallpapers" />;

  async function apply(screen: 'home' | 'lock') {
    if (!wallpaper || !wallpaperModule) return;
    setMessage('busy');
    try {
      const { localUri } = await Asset.fromModule(wallpaper.image).downloadAsync();
      if (!localUri) throw new Error('Wallpaper file is missing');
      await wallpaperModule.set(localUri, screen);
      setMessage(screen);
    } catch (error) {
      reportError(error);
      setMessage('failed');
    }
  }

  return (
    <View className="flex-1">
      <Stack.Screen options={{ title: wallpaper.title }} />
      <Image source={wallpaper.image} contentFit="cover" style={{ flex: 1 }} />
      {wallpaperModule && (
        <View className="gap-3 bg-card px-6 pt-4" style={{ paddingBottom: bottom + 12 }}>
          <Text accessibilityLiveRegion="polite">
            {message ? MESSAGES[message] : 'පින්තූරය යොදන්නේ කොතැනටද?'}
          </Text>
          <View className="flex-row gap-3">
            <Button className="flex-1" disabled={message === 'busy'} onPress={() => apply('home')}>
              <Text>මුල් තිරයට</Text>
            </Button>
            <Button className="flex-1" disabled={message === 'busy'} onPress={() => apply('lock')}>
              <Text>අගුළු තිරයට</Text>
            </Button>
          </View>
        </View>
      )}
    </View>
  );
}
