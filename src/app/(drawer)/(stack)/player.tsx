import Slider from '@react-native-community/slider';
import { Image } from 'expo-image';
import { Redirect, Stack } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import RotateCcw from 'lucide-react-native/icons/rotate-ccw';
import RotateCw from 'lucide-react-native/icons/rotate-cw';
import { useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { DownloadButton } from '@/components/download-button';
import { PlayPauseIcon } from '@/components/play-pause-icon';
import { ShareButton } from '@/components/share-button';
import { Text } from '@/components/ui/text';
import { ART, pictureShape } from '@/data/art';
import { formatTime } from '@/lib/format-time';
import { BACK_SECONDS, FORWARD_SECONDS, seekTo, skip, togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

/** One page that never scrolls: the controls keep their size and the picture takes what is left. */
export default function PlayerScreen() {
  const { track, position, duration, playing, loading, failed } = usePlayer();
  const colors = useColors();
  const [area, setArea] = useState({ width: 0, height: 0 });
  const [dragging, setDragging] = useState<number | null>(null);
  if (!track) return <Redirect href="/kavi-bana" />;

  const art = ART[track.id];
  const shown = dragging ?? position;
  const width = Math.min(area.width, area.height * pictureShape(art));

  return (
    <View className="flex-1 gap-4 px-6 pb-4">
      <Stack.Screen
        options={{
          headerRight: () => (
            <ShareButton
              title={track.title}
              note={track.theme}
              art={art}
              path={`listen/${track.id}`}
            />
          ),
        }}
      />
      <View
        className="flex-1 items-center justify-center"
        onLayout={({ nativeEvent }) => setArea(nativeEvent.layout)}>
        <View
          style={{
            width,
            height: width / pictureShape(art),
            borderRadius: 20,
            backgroundColor: art.color,
            boxShadow: '0 10px 28px #00000040',
          }}>
          <Image source={art.image} contentPosition="top" style={{ flex: 1, borderRadius: 20 }} />
        </View>
      </View>

      <View className="flex-row items-center gap-3 pt-2">
        <View className="flex-1">
          <Text
            variant="display"
            accessibilityRole="header"
            numberOfLines={2}
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1.2}>
            {track.title}
          </Text>
          <Text
            accessibilityLiveRegion="polite"
            numberOfLines={2}
            maxFontSizeMultiplier={1.3}
            className={failed ? 'text-accent' : 'text-muted-foreground'}>
            {failed ? 'වාදනය කළ නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කරන්න.' : track.theme}
          </Text>
        </View>
        <DownloadButton track={track} />
      </View>

      <View>
        <Slider
          accessibilityLabel="වාදන ස්ථානය"
          accessibilityValue={{ text: `${formatTime(shown)} / ${formatTime(duration)}` }}
          style={{ height: 44, marginHorizontal: -12 }}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          onValueChange={setDragging}
          onSlidingComplete={(value) => {
            seekTo(value);
            setDragging(null);
          }}
          minimumTrackTintColor={colors.primary}
          maximumTrackTintColor={colors['muted-foreground']}
          thumbTintColor={colors.primary}
        />
        <View className="flex-row justify-between">
          <Text variant="label" maxFontSizeMultiplier={1.3} className="text-muted-foreground">
            {formatTime(shown)}
          </Text>
          <Text variant="label" maxFontSizeMultiplier={1.3} className="text-muted-foreground">
            {formatTime(duration)}
          </Text>
        </View>
      </View>

      <View className="flex-row items-center justify-center gap-6">
        <SkipButton icon={RotateCcw} seconds={-BACK_SECONDS} label="ආපසු" />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={playing ? 'නවත්වන්න' : 'අසන්න'}
          accessibilityState={{ busy: loading }}
          onPress={togglePlay}
          className="items-center justify-center rounded-full bg-primary active:opacity-80"
          style={{ width: 84, height: 84 }}>
          {loading ? (
            <ActivityIndicator size="large" color={colors['primary-foreground']} />
          ) : (
            <PlayPauseIcon playing={playing} size={38} color={colors['primary-foreground']} />
          )}
        </Pressable>
        <SkipButton icon={RotateCw} seconds={FORWARD_SECONDS} label="ඉදිරියට" />
      </View>
    </View>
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
      className="items-center justify-center rounded-full active:opacity-60"
      style={{ width: 76, height: 76 }}>
      <Icon size={52} strokeWidth={1.4} color={colors.foreground} />
      <Text
        allowFontScaling={false}
        className="font-sans-semibold"
        style={{ position: 'absolute', fontSize: 15, lineHeight: 21 }}>
        {amount}
      </Text>
    </Pressable>
  );
}
