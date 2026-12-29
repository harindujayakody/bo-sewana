import { router, type Href } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import BookOpen from 'lucide-react-native/icons/book-open';
import House from 'lucide-react-native/icons/house';
import Settings from 'lucide-react-native/icons/settings';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SECTIONS } from '@/lib/sections';
import { useColors } from '@/lib/theme';

import { BoLeaf } from './bo-leaf';
import { Text } from './ui/text';

export function DrawerMenu({ close }: { close: () => void }) {
  const insets = useSafeAreaInsets();
  const colors = useColors();

  function open(href: Href) {
    close();
    router.navigate(href);
  }

  return (
    <View className="flex-1 bg-card">
      <View
        className="flex-row items-center gap-4 bg-primary px-6 pb-5"
        style={{ paddingTop: insets.top + 20 }}>
        <BoLeaf height={56} color={colors['primary-foreground']} vein={colors.primary} />
        <Text variant="display" className="text-primary-foreground">
          බෝ සෙවන
        </Text>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        className="px-3 pt-3">
        <Item icon={House} label="මුල් පිටුව" onPress={close} />
        <Item icon={BookOpen} label="අද දවසේ ගාථාව" onPress={() => open('/gatha')} />
        {SECTIONS.map(({ href, icon, label }) => (
          <Item key={label} icon={icon} label={label} onPress={() => open(href)} />
        ))}
        <View className="mx-3 my-2 border-t border-border" />
        <Item icon={Settings} label="සැකසුම්" onPress={() => open('/settings')} />
      </ScrollView>
    </View>
  );
}

function Item({
  icon: Icon,
  label,
  onPress,
}: {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-16 flex-row items-center gap-4 rounded-xl px-3 active:bg-secondary">
      <Icon size={26} color={colors.accent} />
      <Text className="flex-1">{label}</Text>
    </Pressable>
  );
}
