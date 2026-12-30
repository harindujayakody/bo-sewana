import Share2 from 'lucide-react-native/icons/share-2';
import X from 'lucide-react-native/icons/x';
import { useEffect, useRef, useState } from 'react';
import {
  type HostInstance,
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { shareCard, shareLink } from '@/lib/share';
import { useColors } from '@/lib/theme';

import { CARD_WIDTH, ShareCard, type ShareCardContent } from './share-card';
import { Button } from './ui/button';
import { Text } from './ui/text';

type Props = ShareCardContent & { path: string };

/** Sits at the right of the header on every page that can be shared. */
export function ShareButton(props: Props) {
  const colors = useColors();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${props.title} බෙදාගන්න`}
        onPress={() => setOpen(true)}
        className="h-12 w-12 items-center justify-center rounded-full bg-secondary active:opacity-60">
        <Share2 size={22} color={colors.primary} />
      </Pressable>
      {open && <ShareSheet {...props} onClosed={() => setOpen(false)} />}
    </>
  );
}

/** Shows the card as it will be sent. Drag it down, or tap outside, to close. */
function ShareSheet({ path, onClosed, ...card }: Props & { onClosed: () => void }) {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const window = useWindowDimensions();
  const view = useRef<HostInstance>(null);
  const [height, setHeight] = useState(0);
  const [ready, setReady] = useState(false);
  const scale = height
    ? Math.min(1, (window.width - 64) / CARD_WIDTH, (window.height * 0.56) / height)
    : 0;

  // How far down the sheet is. It starts and ends below the screen.
  const y = useSharedValue(window.height);
  useEffect(() => {
    y.set(withTiming(0, { duration: 320, easing: Easing.out(Easing.cubic) }));
  }, [y]);

  function close() {
    y.set(
      withTiming(window.height, { duration: 220, easing: Easing.in(Easing.quad) }, () =>
        scheduleOnRN(onClosed)
      )
    );
  }

  const drag = Gesture.Pan()
    .activeOffsetY(8)
    .onUpdate(({ translationY }) => y.set(Math.max(0, translationY)))
    .onEnd(({ translationY, velocityY }) => {
      if (translationY > 140 || velocityY > 900) scheduleOnRN(close);
      else y.set(withSpring(0, { damping: 26, stiffness: 260 }));
    });

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: Math.max(0, y.get()) }],
  }));
  const backdropStyle = useAnimatedStyle(() => ({ opacity: 1 - y.get() / window.height }));

  async function send(how: () => Promise<void>) {
    await how();
    close();
  }

  return (
    <Modal visible transparent animationType="none" onRequestClose={close}>
      {/* A modal is a window of its own, so gestures need their own root in it. */}
      <GestureHandlerRootView style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
          <Pressable
            accessibilityLabel="වසන්න"
            onPress={close}
            className="flex-1"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)' }}
          />
        </Animated.View>
        <GestureDetector gesture={drag}>
          <Animated.View
            className="gap-4 rounded-t-3xl bg-background px-5 pt-3"
            style={[{ paddingBottom: bottom + 16 }, sheetStyle]}>
            <View className="h-1.5 w-12 self-center rounded-full bg-border" />
            <View className="flex-row items-center">
              <Text variant="title" accessibilityRole="header" className="flex-1">
                බෙදාගන්න
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="වසන්න"
                onPress={close}
                className="h-12 w-12 items-center justify-center rounded-full active:bg-secondary">
                <X size={26} color={colors.foreground} />
              </Pressable>
            </View>
            <View
              className="self-center overflow-hidden rounded-2xl"
              style={{ width: CARD_WIDTH * scale, height: height * scale }}>
              <View
                onLayout={({ nativeEvent }) => setHeight(nativeEvent.layout.height)}
                style={{
                  position: 'absolute',
                  width: CARD_WIDTH,
                  transform: [{ scale: scale || 1 }],
                  transformOrigin: 'top left',
                }}>
                <ShareCard ref={view} {...card} onReady={() => setReady(true)} />
              </View>
            </View>
            <Button
              disabled={!ready || !height}
              onPress={() => send(() => shareCard(view, card.title, path))}>
              <Share2 size={22} color={colors['primary-foreground']} />
              <Text>පින්තූරය බෙදාගන්න</Text>
            </Button>
            <Button variant="outline" onPress={() => send(() => shareLink(card.title, path))}>
              <Text>සබැඳිය පමණක්</Text>
            </Button>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </Modal>
  );
}
