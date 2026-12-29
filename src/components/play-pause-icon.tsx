import Pause from 'lucide-react-native/icons/pause';
import Play from 'lucide-react-native/icons/play';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

/** One icon shrinks away as the other grows in. */
export function PlayPauseIcon({
  playing,
  size,
  color,
}: {
  playing: boolean;
  size: number;
  color: string;
}) {
  const swap = useSharedValue(playing ? 1 : 0);
  const playStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 - swap.get() }] }));
  const pauseStyle = useAnimatedStyle(() => ({ transform: [{ scale: swap.get() }] }));
  useEffect(() => {
    swap.set(withTiming(playing ? 1 : 0, { duration: 220 }));
  }, [swap, playing]);

  return (
    <View className="items-center justify-center">
      <Animated.View style={[{ position: 'absolute' }, playStyle]}>
        <Play size={size} color={color} fill={color} />
      </Animated.View>
      <Animated.View style={[{ position: 'absolute' }, pauseStyle]}>
        <Pause size={size} color={color} fill={color} />
      </Animated.View>
    </View>
  );
}
