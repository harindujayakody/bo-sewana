import Share2 from 'lucide-react-native/icons/share-2';
import X from 'lucide-react-native/icons/x';
import { useRef, useState } from 'react';
import {
  type HostInstance,
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <ShareSheet {...props} close={() => setOpen(false)} />
      </Modal>
    </>
  );
}

/** Shows the card as it will be sent. */
function ShareSheet({ path, close, ...card }: Props & { close: () => void }) {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const window = useWindowDimensions();
  const view = useRef<HostInstance>(null);
  const [height, setHeight] = useState(0);
  const [ready, setReady] = useState(false);
  const scale = height
    ? Math.min(1, (window.width - 64) / CARD_WIDTH, (window.height * 0.56) / height)
    : 0;

  async function send(how: () => Promise<void>) {
    await how();
    close();
  }

  return (
    <View className="flex-1 justify-end">
      <Pressable
        accessibilityLabel="වසන්න"
        onPress={close}
        style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0, 0, 0, 0.65)' }]}
      />
      <View
        className="gap-4 rounded-t-3xl bg-background px-5 pt-3"
        style={{ paddingBottom: bottom + 16 }}>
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
      </View>
    </View>
  );
}
