import { Image } from 'expo-image';
import { router } from 'expo-router';
import X from 'lucide-react-native/icons/x';
import { Pressable, View } from 'react-native';
import Animated, { FadeOutDown } from 'react-native-reanimated';

import { ART } from '@/data/art';
import { formatTime } from '@/lib/format-time';
import { closePlayer, togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

import { PlayPauseIcon } from './play-pause-icon';
import { Text } from './ui/text';

/** What is playing, or what to carry on with. `playable` adds a play button, for pages whose bottom bar has none. */
export function MiniPlayer({ playable }: { playable: boolean }) {
  const { track, playing, loading, position, duration, closed } = usePlayer();
  const colors = useColors();
  if (!track || closed) return null;

  return (
    <Animated.View
      exiting={FadeOutDown.duration(160)}
      className="flex-row items-center overflow-hidden rounded-xl bg-secondary"
      style={{
        marginHorizontal: 8,
        marginBottom: 8,
        marginTop: 4,
        paddingLeft: 8,
        paddingVertical: 6,
      }}>
      <Pressable
        accessibilityRole="button"
        accessibilityHint="වාදකය විවෘත කරයි"
        onPress={() => router.navigate('/player')}
        className="min-h-14 flex-1 flex-row items-center gap-3">
        <Image
          source={ART[track.art ?? track.id].image}
          style={{ width: 48, height: 48, borderRadius: 10 }}
        />
        <View className="flex-1">
          <Text numberOfLines={1} className="font-sans-semibold">
            {track.title}
          </Text>
          <Text variant="label" numberOfLines={1} className="text-muted-foreground">
            {loading ? 'සූදානම් වෙමින්…' : `${formatTime(position)} / ${formatTime(duration)}`}
          </Text>
        </View>
      </Pressable>
      {playable && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={playing ? 'නවත්වන්න' : 'අසන්න'}
          accessibilityState={{ busy: loading }}
          onPress={togglePlay}
          className="h-12 w-12 items-center justify-center active:opacity-70">
          <PlayPauseIcon playing={playing} size={28} color={colors.primary} />
        </Pressable>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="වසන්න"
        onPress={closePlayer}
        className="h-12 w-12 items-center justify-center">
        <X size={22} color={colors['muted-foreground']} />
      </Pressable>
      <View
        className="bg-primary"
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 3,
          width: `${duration > 0 ? (position / duration) * 100 : 0}%`,
        }}
      />
    </Animated.View>
  );
}
