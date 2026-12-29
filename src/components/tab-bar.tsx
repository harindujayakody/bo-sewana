import type { Tabs } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import BookOpen from 'lucide-react-native/icons/book-open';
import Flower2 from 'lucide-react-native/icons/flower-2';
import Headphones from 'lucide-react-native/icons/headphones';
import House from 'lucide-react-native/icons/house';
import { Fragment, type ComponentProps } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/lib/theme';
import { cn } from '@/lib/utils';

import { MiniPlayer } from './mini-player';
import { PlayButton } from './play-button';
import { Text } from './ui/text';

type Props = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const TABS: Record<string, { label: string; icon: LucideIcon }> = {
  index: { label: 'මුල් පිටුව', icon: House },
  gathas: { label: 'ගාථා', icon: Flower2 },
  'kavi-bana': { label: 'කවි බණ', icon: Headphones },
  books: { label: 'පොත්', icon: BookOpen },
};

/** The bottom bar, with the mini-player resting on top of it. */
export function TabBar({ state, emitter, navigateToTab }: Props) {
  const { bottom } = useSafeAreaInsets();
  const colors = useColors();

  return (
    <View>
      <MiniPlayer />
      <View
        accessibilityRole="tablist"
        className="flex-row items-center border-t border-border bg-card px-1 pt-2"
        style={{ paddingBottom: bottom + 4 }}>
        {state.routes.map((route, index) => {
          const { label, icon: Icon } = TABS[route.name];
          const focused = state.index === index;
          return (
            <Fragment key={route.key}>
              {index === state.routes.length / 2 && <PlayButton />}
              <Pressable
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                onPress={() => {
                  const event = emitter.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });
                  if (!focused && !event.defaultPrevented) navigateToTab(route.key);
                }}
                className="min-h-16 flex-1 items-center active:opacity-70">
                {/* Always has a colour: Android drops the rounded corners when one is added later. */}
                <View className={`rounded-2xl px-4 py-1 ${focused ? 'bg-primary' : 'bg-card'}`}>
                  <Icon
                    size={26}
                    color={focused ? colors['primary-foreground'] : colors['muted-foreground']}
                  />
                </View>
                {/* Capped so four labels and the play button still fit side by side at the largest phone text sizes. */}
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
            </Fragment>
          );
        })}
      </View>
    </View>
  );
}
