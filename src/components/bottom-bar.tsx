import { router, usePathname } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import BookOpen from 'lucide-react-native/icons/book-open';
import Flower2 from 'lucide-react-native/icons/flower-2';
import Headphones from 'lucide-react-native/icons/headphones';
import House from 'lucide-react-native/icons/house';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { isTabPage, tabFor, type TabPath } from '@/lib/tabs';
import { useColors } from '@/lib/theme';
import { cn } from '@/lib/utils';

import { MiniPlayer } from './mini-player';
import { PlayButton } from './play-button';
import { Text } from './ui/text';

/** On every page. The mini-player rests on top of it on the four main ones. */
export function BottomBar() {
  const { bottom } = useSafeAreaInsets();
  const pathname = usePathname();

  return (
    <View>
      {isTabPage(pathname) && <MiniPlayer />}
      <View
        accessibilityRole="tablist"
        className="flex-row items-center border-t border-border bg-card px-1 pt-2"
        style={{ paddingBottom: bottom + 4 }}>
        <Tab href="/" label="මුල් පිටුව" icon={House} />
        <Tab href="/gathas" label="ගාථා" icon={Flower2} />
        <PlayButton />
        <Tab href="/kavi-bana" label="කවි බණ" icon={Headphones} />
        <Tab href="/books" label="පොත්" icon={BookOpen} />
      </View>
    </View>
  );
}

function Tab({ href, label, icon: Icon }: { href: TabPath; label: string; icon: LucideIcon }) {
  const colors = useColors();
  const pathname = usePathname();
  const focused = tabFor(pathname) === href;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      onPress={() => {
        // Closes any open page on the way, so pages never pile up.
        if (pathname !== href) router.dismissTo(href);
      }}
      className="min-h-16 flex-1 items-center active:opacity-70">
      {/* Always has a colour: Android drops the rounded corners when one is added later. */}
      <View className={`rounded-2xl px-4 py-1 ${focused ? 'bg-primary' : 'bg-card'}`}>
        <Icon
          size={26}
          color={focused ? colors['primary-foreground'] : colors['muted-foreground']}
        />
      </View>
      {/* Capped so four labels and the play button still fit side by side at the largest text sizes. */}
      <Text
        variant="label"
        numberOfLines={1}
        maxFontSizeMultiplier={1.15}
        className={cn(
          'font-sans-semibold text-[12px] leading-[20px]',
          !focused && 'text-muted-foreground'
        )}>
        {label}
      </Text>
    </Pressable>
  );
}
