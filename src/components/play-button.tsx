import Pause from 'lucide-react-native/icons/pause';
import Play from 'lucide-react-native/icons/play';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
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
  const done = duration > 0 ? position / duration : 0;

  const icon = {
    size: 26,
    color: colors['primary-foreground'],
    fill: colors['primary-foreground'],
  };

  // One icon shrinks away as the other grows in.
  const swap = useSharedValue(playing ? 1 : 0);
  const playStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 - swap.get() }] }));
  const pauseStyle = useAnimatedStyle(() => ({ transform: [{ scale: swap.get() }] }));
  useEffect(() => {
    swap.set(withTiming(playing ? 1 : 0, { duration: 220 }));
  }, [swap, playing]);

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
        <Animated.View style={[{ position: 'absolute' }, playStyle]}>
          <Play {...icon} />
        </Animated.View>
        <Animated.View style={[{ position: 'absolute' }, pauseStyle]}>
          <Pause {...icon} />
        </Animated.View>
      </View>
    </Pressable>
  );
}
