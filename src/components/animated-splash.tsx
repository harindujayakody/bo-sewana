import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';

import palette from '@/lib/palette.json';

import { BoLeaf } from './bo-leaf';
import { Text } from './ui/text';

const LEAF_HEIGHT = 156;

/** Continues from the native splash: same leaf, same place, then the name appears. */
export function AnimatedSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const { primary, 'primary-foreground': leaf } = palette.light;
  return (
    <Animated.View
      exiting={FadeOut.duration(350)}
      style={[StyleSheet.absoluteFill, styles.center, { backgroundColor: primary }]}>
      <BoLeaf height={LEAF_HEIGHT} color={leaf} vein={primary} />
      <View style={styles.name}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text variant="display" style={{ color: leaf }}>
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
