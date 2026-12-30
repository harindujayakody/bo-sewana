import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { WALLPAPERS } from '@/data/wallpapers';

export default function WallpapersScreen() {
  return (
    <FlatList
      data={WALLPAPERS}
      numColumns={2}
      keyExtractor={({ id }) => id}
      contentContainerClassName="px-2.5 pb-6 pt-1"
      renderItem={({ item: { id, title, preview } }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate({ pathname: '/wallpaper/[id]', params: { id } })}
          className="w-1/2 p-1.5 active:opacity-70">
          <Image source={preview} style={{ aspectRatio: 9 / 16, borderRadius: 16 }} />
          <View className="flex-row items-center gap-2 px-1 pb-3 pt-2">
            <Text variant="card" className="flex-1">
              {title}
            </Text>
            <Badge4K />
          </View>
        </Pressable>
      )}
    />
  );
}

function Badge4K() {
  return (
    <View className="rounded-md bg-secondary px-2">
      <Text variant="label" className="font-sans-semibold text-muted-foreground">
        4K
      </Text>
    </View>
  );
}
