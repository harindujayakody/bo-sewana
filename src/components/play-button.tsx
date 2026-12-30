import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

import { PlayPauseIcon } from './play-pause-icon';

/** Shared with the Home button that takes its place on audio pages. */
export const MIDDLE_SIZE = 58;
const SIZE = MIDDLE_SIZE;
const STROKE = 3;
const RADIUS = (SIZE - STROKE) / 2;
const LENGTH = 2 * Math.PI * RADIUS;

/** The middle of the bottom bar: play or pause, with a ring that fills as the track plays. */
export function PlayButton() {
  const { playing, loading, position, duration } = usePlayer();
  const colors = useColors();
  const done = duration > 0 ? position / duration : 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={playing ? 'නවත්වන්න' : 'අසන්න'}
      accessibilityState={{ busy: loading }}
      onPress={togglePlay}
      className="items-center justify-center active:scale-95"
      style={{ width: SIZE, height: SIZE }}>
      <Svg width={SIZE} height={SIZE} style={StyleSheet.absoluteFill}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.border}
          strokeWidth={STROKE}
          fill="none"
        />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.primary}
          strokeWidth={STROKE}
          strokeDasharray={LENGTH}
          strokeDashoffset={LENGTH * (1 - done)}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          fill="none"
        />
      </Svg>
      <View
        className="items-center justify-center rounded-full bg-primary"
        style={{ width: SIZE - 10, height: SIZE - 10 }}>
        <PlayPauseIcon playing={playing} size={26} color={colors['primary-foreground']} />
      </View>
    </Pressable>
  );
}
