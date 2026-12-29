import Slider from '@react-native-community/slider';
import { Image } from 'expo-image';
import { Redirect, router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import RotateCcw from 'lucide-react-native/icons/rotate-ccw';
import RotateCw from 'lucide-react-native/icons/rotate-cw';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { DownloadButton } from '@/components/download-button';
import { PlayPauseIcon } from '@/components/play-pause-icon';
import { Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { formatTime } from '@/lib/format-time';
import { BACK_SECONDS, FORWARD_SECONDS, seekTo, skip, togglePlay, usePlayer } from '@/lib/player';

const WHITE = { color: '#FFFFFF' };
const SOFT = { color: '#FFFFFFD9' };

/** One page that never scrolls: the controls keep their size and the picture takes what is left. */
export default function PlayerScreen() {
  const { track, position, duration, playing, loading, failed } = usePlayer();
  const { top } = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [dragging, setDragging] = useState<number | null>(null);
  if (!track) return <Redirect href="/kavi-bana" />;

  const art = ART[track.art ?? track.id];
  const shown = dragging ?? position;
  const short = height < 700;

  return (
    <View className="flex-1" style={{ backgroundColor: art.color }}>
      <View className="flex-1 justify-between">
        {!art.cover && (
          <>
            <Image
              source={art.image}
              contentFit="cover"
              contentPosition="top"
              style={StyleSheet.absoluteFill}
            />
            <Shade color={art.color} />
          </>
        )}
        <Pressable
          accessibilityRole="button"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          className="min-h-14 flex-row items-center gap-2 self-start rounded-full px-4 active:opacity-60"
          style={{ marginTop: top + 8, marginLeft: 16, backgroundColor: '#00000080' }}>
          <ArrowLeft size={24} color="#FFFFFF" />
          <Text maxFontSizeMultiplier={1.3} className="font-sans-semibold" style={WHITE}>
            ආපසු
          </Text>
        </Pressable>

        {art.cover && (
          <View
            pointerEvents="none"
            className="flex-1 items-center justify-center px-6 py-4"
            // On short screens it sits beside the back button, to be as large as it can.
            style={short && { marginTop: -56, alignItems: 'flex-end' }}>
            <Image
              source={art.image}
              style={{ aspectRatio: 1, maxWidth: '100%', height: '100%', borderRadius: 24 }}
            />
          </View>
        )}

        <View className="px-6">
          <Text
            variant="display"
            accessibilityRole="header"
            numberOfLines={2}
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1.3}
            style={WHITE}>
            {track.title}
          </Text>
          <Text
            accessibilityLiveRegion="polite"
            numberOfLines={2}
            maxFontSizeMultiplier={1.3}
            style={SOFT}>
            {failed ? 'වාදනය කළ නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කරන්න.' : track.theme}
          </Text>
        </View>
      </View>

      <View className="gap-4 px-6 pb-4 pt-2">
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
            minimumTrackTintColor="#FFFFFF"
            maximumTrackTintColor="#FFFFFF"
            thumbTintColor="#FFFFFF"
          />
          <View className="flex-row justify-between">
            <Text variant="label" maxFontSizeMultiplier={1.3} style={SOFT}>
              {formatTime(shown)}
            </Text>
            <Text variant="label" maxFontSizeMultiplier={1.3} style={SOFT}>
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
            className="items-center justify-center rounded-full bg-white active:opacity-80"
            style={{ width: 84, height: 84 }}>
            {loading ? (
              <ActivityIndicator size="large" color={art.color} />
            ) : (
              <PlayPauseIcon playing={playing} size={38} color={art.color} />
            )}
          </Pressable>
          <SkipButton icon={RotateCw} seconds={FORWARD_SECONDS} label="ඉදිරියට" />
        </View>

        <DownloadButton track={track} />
      </View>
    </View>
  );
}

/** Melts the picture into the page colour, wherever the screen's shape happens to crop it. */
function Shade({ color }: { color: string }) {
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Defs>
        <LinearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0.45" stopColor={color} stopOpacity="0" />
          <Stop offset="0.8" stopColor={color} stopOpacity="0.8" />
          <Stop offset="1" stopColor={color} stopOpacity="1" />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#shade)" />
    </Svg>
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
  const amount = Math.abs(seconds);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`තත්පර ${amount} ${label}`}
      onPress={() => skip(seconds)}
      className="items-center justify-center rounded-full active:opacity-60"
      style={{ width: 76, height: 76 }}>
      <Icon size={58} strokeWidth={1.4} color="#FFFFFF" />
      <Text
        allowFontScaling={false}
        className="font-sans-semibold"
        style={{ ...WHITE, position: 'absolute', fontSize: 16, lineHeight: 22 }}>
        {amount}
      </Text>
    </Pressable>
  );
}
