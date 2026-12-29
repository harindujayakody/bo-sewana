import Pause from 'lucide-react-native/icons/pause';
import Play from 'lucide-react-native/icons/play';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';

const SIZE = 66;
const STROKE = 4;
const RADIUS = (SIZE - STROKE) / 2;
const LENGTH = 2 * Math.PI * RADIUS;

/** The middle of the bottom bar: play or pause, with a ring that fills as the track plays. */
export function PlayButton() {
  const { playing, loading, position, duration } = usePlayer();
  const colors = useColors();
  const Icon = playing ? Pause : Play;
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
      <View className="h-[52px] w-[52px] items-center justify-center rounded-full bg-primary">
        {/* A new key swaps the icon: the old one shrinks away as the new one grows in. */}
        <Animated.View
          key={playing ? 'pause' : 'play'}
          entering={ZoomIn.duration(220)}
          exiting={ZoomOut.duration(160)}
          style={{ position: 'absolute' }}>
          <Icon
            size={26}
            color={colors['primary-foreground']}
            fill={colors['primary-foreground']}
          />
        </Animated.View>
      </View>
    </Pressable>
  );
}
