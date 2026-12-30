import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeOut,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { BoLeaf, BoName } from './logo';

// Must match the native splash in app.config.ts: same leaf, same size, same white ground.
const LEAF = { height: 156, color: '#A8141C' };
const SHADOW = { width: 184, height: 236 };
const LIFT = 34;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** Continues from the native splash: the leaf lifts off the page, its shadow falls, the name appears. */
export function AnimatedSplash() {
  const [visible, setVisible] = useState(true);
  const lift = useSharedValue(0);
  const name = useSharedValue(0);

  useEffect(() => {
    lift.set(withTiming(1, { duration: 620, easing: ease }));
    name.set(withDelay(180, withTiming(1, { duration: 440, easing: ease })));
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, [lift, name]);

  const leafStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 700 },
      { translateY: -LIFT * lift.get() },
      // One gentle turn, flat at both ends, like a leaf in moving air.
      { rotateY: `${interpolate(lift.get(), [0, 0.5, 1], [0, -22, 0])}deg` },
      { scale: 1 + 0.05 * lift.get() },
    ],
  }));
  const shadowStyle = useAnimatedStyle(() => ({
    opacity: 0.32 * lift.get(),
    transform: [{ translateY: -LIFT + 20 * lift.get() }, { scale: 1 - 0.04 * lift.get() }],
  }));
  const nameStyle = useAnimatedStyle(() => ({
    opacity: name.get(),
    transform: [{ translateY: 14 * (1 - name.get()) }],
  }));

  if (!visible) return null;

  return (
    <Animated.View
      exiting={FadeOut.duration(220)}
      style={[StyleSheet.absoluteFill, styles.center, { backgroundColor: '#FFFFFF' }]}>
      <Animated.View style={[styles.shadow, shadowStyle]}>
        <Image source={require('../../assets/images/leaf-shadow.webp')} style={SHADOW} />
      </Animated.View>
      <Animated.View style={leafStyle}>
        <BoLeaf {...LEAF} />
      </Animated.View>
      <View style={styles.name}>
        <Animated.View style={nameStyle}>
          <BoName height={42} color={LEAF.color} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  shadow: { position: 'absolute' },
  // Out of the layout flow, so the leaf starts exactly where the native splash drew it.
  name: { position: 'absolute', top: '50%', marginTop: LEAF.height / 2 + 8 },
});
