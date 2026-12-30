import { router, usePathname } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import AudioLines from 'lucide-react-native/icons/audio-lines';
import BookOpen from 'lucide-react-native/icons/book-open';
import Flower2 from 'lucide-react-native/icons/flower-2';
import Headphones from 'lucide-react-native/icons/headphones';
import House from 'lucide-react-native/icons/house';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { usePlayer } from '@/lib/player';
import { ADS_ON } from '@/lib/ads-on';
import { hasBanner, isAudioPage, isTabPage, tabFor, trackTab, type TabPath } from '@/lib/tabs';
import { useColors } from '@/lib/theme';

import { AdBanner } from './ad-banner';
import { MiniPlayer } from './mini-player';
import { MIDDLE_SIZE, PlayButton } from './play-button';
import { Text } from './ui/text';

/** On every page. The mini-player rests on top of it on the main pages and the audio ones. */
export function BottomBar() {
  const { bottom } = useSafeAreaInsets();
  const pathname = usePathname();
  const { height } = useWindowDimensions();
  const playingId = usePlayer((state) => state.track?.id);
  const audioPage = isAudioPage(pathname);
  const current = pathname === '/player' && playingId ? trackTab(playingId) : tabFor(pathname);

  function open(href: TabPath) {
    if (pathname === href) return;
    // Closes any open page on the way, so pages never pile up. Pirith opens over the main pages.
    if (href === '/pirith' && isTabPage(pathname)) router.navigate(href);
    else router.dismissTo(href);
  }

  const tab = (href: TabPath, label: string, icon: LucideIcon) => (
    <Tab label={label} icon={icon} focused={current === href} onPress={() => open(href)} />
  );

  return (
    <View className="bg-card">
      {(isTabPage(pathname) || audioPage) && pathname !== '/player' && (
        <MiniPlayer playable={audioPage} />
      )}
      {/* On a short phone the player needs that room for its picture. */}
      {ADS_ON && hasBanner(pathname) && (pathname !== '/player' || height >= 700) && <AdBanner />}
      <View
        accessibilityRole="tablist"
        className="flex-row items-center border-t border-border px-1"
        style={{ paddingTop: 6, paddingBottom: bottom + 2 }}>
        {/* Home is the middle button on audio pages, so its tab makes room for pirith. */}
        {audioPage ? tab('/pirith', 'පිරිත්', AudioLines) : tab('/', 'මුල් පිටුව', House)}
        {tab('/gathas', 'ගාථා', Flower2)}
        {audioPage ? <HomeButton onPress={() => open('/')} /> : <PlayButton />}
        {tab('/kavi-bana', 'කවි බණ', Headphones)}
        {tab('/books', 'පොත්', BookOpen)}
      </View>
    </View>
  );
}

/** Takes the place of the play button on audio pages, at the same size. */
function HomeButton({ onPress }: { onPress: () => void }) {
  const colors = useColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="මුල් පිටුව"
      onPress={onPress}
      className="items-center justify-center rounded-full bg-primary active:scale-95"
      style={{ width: MIDDLE_SIZE, height: MIDDLE_SIZE }}>
      <House size={26} color={colors['primary-foreground']} />
    </Pressable>
  );
}

function Tab({
  label,
  icon: Icon,
  focused,
  onPress,
}: {
  label: string;
  icon: LucideIcon;
  focused: boolean;
  onPress: () => void;
}) {
  const colors = useColors();
  const color = focused ? colors.primary : colors['muted-foreground'];

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      onPress={onPress}
      className="min-h-14 flex-1 items-center justify-center active:opacity-70">
      <Icon size={26} color={color} strokeWidth={focused ? 2.5 : 1.8} />
      {/* Capped so four labels and the middle button still fit side by side at the largest text sizes. */}
      <Text
        variant="label"
        numberOfLines={1}
        maxFontSizeMultiplier={1.15}
        className={focused ? 'font-sans-semibold' : undefined}
        style={{ color, fontSize: 13, lineHeight: 22 }}>
        {label}
      </Text>
    </Pressable>
  );
}
