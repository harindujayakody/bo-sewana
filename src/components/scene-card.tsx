import { Image } from 'expo-image';
import Play from 'lucide-react-native/icons/play';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Text } from './ui/text';

const RISE = { duration: 520, easing: Easing.out(Easing.cubic) };
const PRESS = { damping: 18, stiffness: 320 };

export type Scene = {
  image: number;
  /** The shade at the foot of the picture, shown until it loads. */
  color: string;
  title: string;
  note: string;
  /** Share of the column's height. */
  weight: number;
  /** Draws a play button over the picture. */
  video?: boolean;
  /** Without it the card is shown but cannot be opened. */
  onPress?: () => void;
};

/** A front page card. The picture fills it, and is painted dark at the foot so the title is clear. */
export function SceneCard({
  image,
  color,
  title,
  note,
  weight,
  video,
  onPress,
  order,
}: Scene & { order: number }) {
  const scale = useSharedValue(1);
  // Starts low and rises. Never hidden, so the card is usable even if the animation does not run.
  const drop = useSharedValue(1);
  const motion = useAnimatedStyle(() => ({
    transform: [{ translateY: drop.get() * 56 }, { scale: scale.get() - drop.get() * 0.06 }],
  }));

  useEffect(() => {
    drop.set(withDelay(order * 55, withTiming(0, RISE)));
  }, [drop, order]);

  return (
    <Animated.View style={[{ flexGrow: weight, flexBasis: 0 }, motion]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}, ${note}`}
        accessibilityState={{ disabled: !onPress }}
        disabled={!onPress}
        onPress={onPress}
        onPressIn={() => scale.set(withSpring(0.96, PRESS))}
        onPressOut={() => scale.set(withSpring(1, PRESS))}
        className="flex-1 justify-end overflow-hidden rounded-3xl"
        style={{ backgroundColor: color }}>
        <Image
          source={image}
          contentFit="cover"
          contentPosition="bottom"
          style={StyleSheet.absoluteFill}
        />
        {video && (
          <View className="absolute inset-x-0 top-3 items-center">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-white">
              <Play size={18} color={color} fill={color} />
            </View>
          </View>
        )}
        <View className="px-4 pb-3">
          <Text variant="card" numberOfLines={2} style={{ color: '#FFFFFF' }}>
            {title}
          </Text>
          <Text variant="label" numberOfLines={1} style={{ color: '#FFFFFFD9' }}>
            {note}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}
