import { Image } from 'expo-image';
import { router } from 'expo-router';
import Pause from 'lucide-react-native/icons/pause';
import Play from 'lucide-react-native/icons/play';
import { Pressable, View } from 'react-native';

import { ART } from '@/data/art';
import { formatTime } from '@/lib/format-time';
import { togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

import { Text } from './ui/text';

/** Shows what is playing, or what to carry on with. Renders nothing until a track is chosen. */
export function MiniPlayer() {
  const { track, playing, loading, position, duration } = usePlayer();
  const colors = useColors();
  if (!track) return null;

  const Icon = playing ? Pause : Play;
  return (
    <View className="border-t border-border bg-card">
      <View
        className="h-1 bg-accent"
        style={{ width: `${duration > 0 ? (position / duration) * 100 : 0}%` }}
      />
      <View className="flex-row items-center gap-3 px-4 py-2">
        <Pressable
          accessibilityRole="button"
          accessibilityHint="වාදකය විවෘත කරයි"
          onPress={() => router.navigate('/player')}
          className="min-h-14 flex-1 flex-row items-center gap-3">
          <Image source={ART[track.id].image} style={{ width: 52, height: 52, borderRadius: 10 }} />
          <View className="flex-1">
            <Text numberOfLines={1} className="font-sans-semibold">
              {track.title}
            </Text>
            <Text variant="label" numberOfLines={1} className="text-muted-foreground">
              {loading ? 'සූදානම් වෙමින්…' : `${formatTime(position)} / ${formatTime(duration)}`}
            </Text>
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={playing ? 'නවත්වන්න' : 'අසන්න'}
          onPress={togglePlay}
          className="h-14 w-14 items-center justify-center rounded-full bg-primary active:opacity-80">
          <Icon
            size={26}
            color={colors['primary-foreground']}
            fill={colors['primary-foreground']}
          />
        </Pressable>
      </View>
    </View>
  );
}
