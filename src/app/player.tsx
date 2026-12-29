import Slider from '@react-native-community/slider';
import { Image } from 'expo-image';
import { Redirect } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import Pause from 'lucide-react-native/icons/pause';
import Play from 'lucide-react-native/icons/play';
import RotateCcw from 'lucide-react-native/icons/rotate-ccw';
import RotateCw from 'lucide-react-native/icons/rotate-cw';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DownloadButton } from '@/components/download-button';
import { Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { formatTime } from '@/lib/format-time';
import { BACK_SECONDS, FORWARD_SECONDS, seekTo, skip, togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

export default function PlayerScreen() {
  const { track, position, duration, playing, loading, failed } = usePlayer();
  const [dragging, setDragging] = useState<number | null>(null);
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  if (!track) return <Redirect href="/kavi-bana" />;

  const shown = dragging ?? position;
  const PlayIcon = playing ? Pause : Play;

  return (
    <ScrollView
      contentContainerClassName="grow justify-between gap-6 px-6 pt-2"
      contentContainerStyle={{ paddingBottom: bottom + 24 }}>
      <Image
        source={ART[track.id].image}
        contentFit="cover"
        style={{
          width: '100%',
          maxWidth: 420,
          aspectRatio: 1,
          borderRadius: 20,
          alignSelf: 'center',
        }}
      />

      <View>
        <Text variant="display">{track.title}</Text>
        <Text className="text-muted-foreground">{track.theme}</Text>
      </View>

      <View>
        <Slider
          accessibilityLabel="වාදන ස්ථානය"
          accessibilityValue={{ text: `${formatTime(shown)} / ${formatTime(duration)}` }}
          style={{ height: 48, marginHorizontal: -12 }}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          onValueChange={setDragging}
          onSlidingComplete={(value) => {
            seekTo(value);
            setDragging(null);
          }}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors['muted-foreground']}
          thumbTintColor={colors.accent}
        />
        <View className="flex-row justify-between">
          <Text variant="label">{formatTime(shown)}</Text>
          <Text variant="label">{formatTime(duration)}</Text>
        </View>
      </View>

      <View className="flex-row items-start justify-center gap-6">
        <SkipButton icon={RotateCcw} seconds={-BACK_SECONDS} label="ආපසු" />
        <View className="items-center gap-1">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={playing ? 'නවත්වන්න' : 'අසන්න'}
            onPress={togglePlay}
            className="h-24 w-24 items-center justify-center rounded-full bg-primary active:opacity-80">
            <PlayIcon
              size={44}
              color={colors['primary-foreground']}
              fill={colors['primary-foreground']}
            />
          </Pressable>
          <Text className="font-sans-semibold" importantForAccessibility="no">
            {loading ? 'සූදානම් වෙමින්…' : playing ? 'නවත්වන්න' : 'අසන්න'}
          </Text>
        </View>
        <SkipButton icon={RotateCw} seconds={FORWARD_SECONDS} label="ඉදිරියට" />
      </View>

      {failed && (
        <Text accessibilityLiveRegion="polite" className="text-center">
          වාදනය කළ නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කර නැවත “අසන්න” ඔබන්න.
        </Text>
      )}

      <DownloadButton track={track} />
    </ScrollView>
  );
}

function SkipButton({
  icon: Icon,
  seconds,
  label,
}: {
  icon: LucideIcon;
  seconds: number;
  label: string;
}) {
  const colors = useColors();
  const amount = Math.abs(seconds);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`තත්පර ${amount} ${label}`}
      onPress={() => skip(seconds)}
      className="min-h-24 w-24 items-center justify-center gap-1 rounded-2xl active:bg-secondary">
      <Icon size={34} color={colors.foreground} />
      <Text variant="label" className="text-center">
        {`තත්. ${amount}`}
      </Text>
    </Pressable>
  );
}
