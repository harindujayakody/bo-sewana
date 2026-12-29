import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/text';
import { WALLPAPERS } from '@/data/wallpapers';

export default function WallpapersScreen() {
  const { bottom } = useSafeAreaInsets();
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: bottom + 24 }}>
      <View className="flex-row flex-wrap px-2 pt-2">
        {WALLPAPERS.map(({ id, title, image }) => (
          <Pressable
            key={id}
            accessibilityRole="button"
            onPress={() => router.navigate({ pathname: '/wallpaper/[id]', params: { id } })}
            className="w-1/2 p-2 active:opacity-80">
            <Image
              source={image}
              contentFit="cover"
              style={{ aspectRatio: 0.62, borderRadius: 14 }}
            />
            <Text className="pt-2">{title}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
