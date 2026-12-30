import { type ReactNode, useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

const FOLD = 110;
const EDGE = 26;

/** One page turns in this time. A jump riffles through the pages between, a little faster each. */
const turnTime = (pages: number) => Math.min(1600, 620 + (pages - 1) * 110);

/** A book, one page at a time. Changing `index` turns the paper over; a swipe asks for that too. */
export function PageTurn({
  index,
  count,
  onTurn,
  renderPage,
}: {
  index: number;
  count: number;
  onTurn: (index: number) => void;
  renderPage: (index: number) => ReactNode;
}) {
  const { width } = useWindowDimensions();
  // How many pages lie turned. 2.5 means the third page is halfway over.
  const turned = useSharedValue(index);
  const [move, setMove] = useState({ from: index, to: index });
  if (move.to !== index) setMove({ from: move.to, to: index });

  useEffect(() => {
    const pages = Math.max(1, Math.abs(index - turned.get()));
    turned.set(
      withTiming(index, { duration: turnTime(pages), easing: Easing.inOut(Easing.cubic) })
    );
  }, [index, turned]);

  const swipe = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetX([-24, 24])
    .failOffsetY([-16, 16])
    .onEnd(({ translationX }) => {
      if (translationX < -40 && index < count - 1) onTurn(index + 1);
      if (translationX > 40 && index > 0) onTurn(index - 1);
    });

  // Every page that moves, and a neighbour each side so the next turn starts at once.
  const first = Math.max(0, Math.min(move.from, index) - 1);
  const last = Math.min(count - 1, Math.max(move.from, index) + 1);
  const sheets = Array.from({ length: last - first + 1 }, (_, step) => last - step);

  return (
    <GestureDetector gesture={swipe}>
      <View className="flex-1 overflow-hidden bg-background">
        {sheets.map((page) => (
          <Sheet key={page} page={page} turned={turned} width={width} open={page === index}>
            {renderPage(page)}
          </Sheet>
        ))}
      </View>
    </GestureDetector>
  );
}

/**
 * The paper folds along an upright line that travels from right to left. What is right of the fold
 * is cut away, and shows as the back of the paper lying over the left. Only transforms move, so it
 * stays smooth.
 */
function Sheet({
  page,
  turned,
  width,
  open,
  children,
}: {
  page: number;
  turned: SharedValue<number>;
  width: number;
  open: boolean;
  children: ReactNode;
}) {
  const fold = useDerivedValue(() => width * (1 - Math.min(1, Math.max(0, turned.get() - page))));
  const cut = useAnimatedStyle(() => ({ transform: [{ translateX: fold.get() - width }] }));
  const front = useAnimatedStyle(() => ({ transform: [{ translateX: width - fold.get() }] }));
  const back = useAnimatedStyle(() => ({ transform: [{ translateX: fold.get() }] }));
  const bend = useAnimatedStyle(() => ({ opacity: Math.min(1, (width - fold.get()) / FOLD) }));
  const shadow = useAnimatedStyle(() => ({
    opacity: Math.min(1, (width - fold.get()) / FOLD, fold.get() / FOLD),
    transform: [{ translateX: fold.get() }],
  }));

  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents={open ? 'auto' : 'none'}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}>
      <Animated.View pointerEvents="none" style={[styles.strip, { width: FOLD }, shadow]}>
        <Shade stops={[0.26, 0.08, 0]} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, styles.cut, cut]}>
        <Animated.View className="bg-background" style={[StyleSheet.absoluteFill, front]}>
          {children}
        </Animated.View>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, back]}>
          <View className="flex-1 bg-secondary" />
          <Animated.View style={[styles.strip, { left: -EDGE, width: EDGE }, bend]}>
            <Shade stops={[0, 0.05, 0.2]} />
          </Animated.View>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.strip, styles.bend, bend]}>
          <Shade stops={[0, 0.02, 0.1, 0.03, 0.24]} />
        </Animated.View>
      </Animated.View>
    </View>
  );
}

/** Shadow from left to right, in even steps of darkness. */
function Shade({ stops }: { stops: number[] }) {
  return (
    <Svg width="100%" height="100%">
      <Defs>
        <LinearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
          {stops.map((opacity, step) => (
            <Stop
              key={step}
              offset={step / (stops.length - 1)}
              stopColor="#1A1420"
              stopOpacity={opacity}
            />
          ))}
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#shade)" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  cut: { overflow: 'hidden' },
  strip: { position: 'absolute', top: 0, bottom: 0, left: 0 },
  bend: { left: undefined, right: 0, width: FOLD },
});
