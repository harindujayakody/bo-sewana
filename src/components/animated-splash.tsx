import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';

import { BoLeaf } from './bo-leaf';
import { Text } from './ui/text';

const LEAF_HEIGHT = 156;
// Must match the native splash in app.config.ts.
const GROUND = '#A8121C';

/** Continues from the native splash: same leaf, same place, then the name appears. */
export function AnimatedSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <Animated.View
      exiting={FadeOut.duration(350)}
      style={[StyleSheet.absoluteFill, styles.center, { backgroundColor: GROUND }]}>
      <BoLeaf height={LEAF_HEIGHT} color="#FFC21A" vein="#2B0B14" />
      <View style={styles.name}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text variant="display" style={{ color: '#FFFFFF' }}>
            බෝ සෙවන
          </Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  // Out of the layout flow, so the leaf stays exactly where the native splash drew it.
  name: { position: 'absolute', top: '50%', marginTop: LEAF_HEIGHT / 2 + 16 },
});
