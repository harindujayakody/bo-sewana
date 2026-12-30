import { Image } from 'expo-image';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, useWindowDimensions, View } from 'react-native';

import { ShareButton } from '@/components/share-button';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { WALLPAPERS, type Wallpaper } from '@/data/wallpapers';
import { reportError } from '@/lib/firebase';
import { useColors } from '@/lib/theme';
import { wallpaperFile } from '@/lib/wallpaper-file';

import wallpaperModule from '../../../../../modules/wallpaper';

const MESSAGES = {
  loading: '4K පින්තූරය ගෙනෙමින්…',
  offline: '4K පින්තූරය ගෙන ඒමට නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කරන්න.',
  ready: '4K පින්තූරය සූදානම්.',
  home: 'මුල් තිරයට යෙදුවා.',
  lock: 'අගුළු තිරයට යෙදුවා.',
  busy: 'යොදමින්…',
  failed: 'යෙදිය නොහැකි විය. නැවත උත්සාහ කරන්න.',
};

export default function WallpaperScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const wallpaper = WALLPAPERS.find((item) => item.id === id);
  return wallpaper ? <Viewer key={id} wallpaper={wallpaper} /> : <Redirect href="/wallpapers" />;
}

function Viewer({ wallpaper: { id, title, preview } }: { wallpaper: Wallpaper }) {
  const colors = useColors();
  const { height } = useWindowDimensions();
  const [file, setFile] = useState<string | null>(null);
  const [message, setMessage] = useState<keyof typeof MESSAGES>('loading');
  const waiting = message === 'loading' || message === 'busy';

  function fetchPicture() {
    wallpaperFile(id).then(
      (uri) => {
        setFile(uri);
        setMessage('ready');
      },
      (error) => {
        reportError(error);
        setMessage('offline');
      }
    );
  }
  // Runs once per picture: the page is keyed by its id.
  useEffect(fetchPicture, [id]);

  async function apply(screen: 'home' | 'lock') {
    if (!file || !wallpaperModule) return;
    setMessage('busy');
    try {
      await wallpaperModule.set(file, screen);
      setMessage(screen);
    } catch (error) {
      reportError(error);
      setMessage('failed');
    }
  }

  return (
    <View className="flex-1">
      <Stack.Screen
        options={{
          title,
          headerRight: () => (
            <ShareButton
              title={title}
              art={{ image: preview, color: colors.foreground }}
              shape={0.8}
              path={`wallpaper/${id}`}
            />
          ),
        }}
      />
      {/* The preview shows at once, and the full picture takes its place when it arrives. */}
      <Image
        source={file ?? preview}
        placeholder={preview}
        contentFit={height < 700 ? 'contain' : 'cover'}
        transition={200}
        style={{ flex: 1 }}
      />
      <View className="gap-3 bg-card px-6 py-4">
        <View className="flex-row items-center gap-3">
          <Text accessibilityLiveRegion="polite" className="flex-1">
            {MESSAGES[message]}
          </Text>
          {waiting && <ActivityIndicator color={colors.primary} />}
        </View>
        {message === 'offline' ? (
          <Button
            onPress={() => {
              setMessage('loading');
              fetchPicture();
            }}>
            <Text>නැවත උත්සාහ කරන්න</Text>
          </Button>
        ) : (
          wallpaperModule && (
            <View className="flex-row gap-3">
              <Button
                className="flex-1 px-3"
                disabled={!file || waiting}
                onPress={() => apply('home')}>
                <Text>මුල් තිරයට</Text>
              </Button>
              <Button
                className="flex-1 px-3"
                disabled={!file || waiting}
                onPress={() => apply('lock')}>
                <Text>අගුළු තිරයට</Text>
              </Button>
            </View>
          )
        )}
      </View>
    </View>
  );
}
