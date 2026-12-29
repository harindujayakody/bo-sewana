import { router } from 'expo-router';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import Play from 'lucide-react-native/icons/play';
import Volume2 from 'lucide-react-native/icons/volume-2';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MiniPlayer } from '@/components/mini-player';
import { Text } from '@/components/ui/text';
import { TRACKS } from '@/data/kavi-bana';
import { useDownloads } from '@/lib/downloads';
import { formatTime } from '@/lib/format-time';
import { play, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

export default function KaviBanaScreen() {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const { track: current, playing } = usePlayer();
  const downloads = useDownloads();

  return (
    <View className="flex-1" style={{ paddingBottom: bottom }}>
      <ScrollView contentContainerClassName="px-4 pb-6 pt-2">
        {TRACKS.map((track, index) => {
          const active = playing && current?.id === track.id;
          const Icon = active ? Volume2 : Play;
          return (
            <Pressable
              key={track.id}
              accessibilityRole="button"
              onPress={() => {
                play(track);
                router.navigate('/player');
              }}
              className={`min-h-24 flex-row items-center gap-5 px-2 py-3 active:bg-secondary ${
                index > 0 ? 'border-t border-border' : ''
              }`}>
              <Icon size={30} color={colors.accent} />
              <View className="flex-1">
                <Text variant="title">{track.title}</Text>
                <Text variant="label" className="text-muted-foreground">
                  {active ? 'දැන් අසමින්' : `${track.theme} · ${formatTime(track.seconds)}`}
                </Text>
              </View>
              {downloads[track.id]?.status === 'done' && (
                <CircleCheck
                  size={24}
                  color={colors['muted-foreground']}
                  accessibilityLabel="බාගත කර ඇත"
                />
              )}
            </Pressable>
          );
        })}
      </ScrollView>
      <MiniPlayer />
    </View>
  );
}
