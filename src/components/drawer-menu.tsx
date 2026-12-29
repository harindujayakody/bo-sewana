import { router, type Href } from 'expo-router';
import { useDrawerStatus } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import type { LucideIcon } from 'lucide-react-native';
import FileText from 'lucide-react-native/icons/file-text';
import House from 'lucide-react-native/icons/house';
import Info from 'lucide-react-native/icons/info';
import Settings from 'lucide-react-native/icons/settings';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ART } from '@/data/art';
import { INFO_PAGES } from '@/data/info-pages';
import { SECTIONS } from '@/lib/sections';
import { useColors } from '@/lib/theme';

import { BoLeaf } from './bo-leaf';
import { Text } from './ui/text';

const BAND = ART['book-puja'].color;

const PAGES = [
  { id: 'privacy', icon: ShieldCheck },
  { id: 'terms', icon: FileText },
  { id: 'about', icon: Info },
].map((link) => ({ ...link, label: INFO_PAGES.find(({ id }) => id === link.id)!.title }));

export function DrawerMenu({ close }: { close: () => void }) {
  const insets = useSafeAreaInsets();
  const isOpen = useDrawerStatus() === 'open';

  function open(href: Href) {
    close();
    router.navigate(href);
  }

  return (
    <View className="flex-1 bg-card">
      {isOpen && <StatusBar style="light" />}
      <View
        className="flex-row items-center gap-4 px-6 pb-5"
        style={{ paddingTop: insets.top + 20, backgroundColor: BAND }}>
        <BoLeaf height={56} color="#FFC21A" vein={BAND} />
        <Text variant="display" style={{ color: '#FFFFFF' }}>
          බෝ සෙවන
        </Text>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        className="px-3 pt-3">
        <Item icon={House} label="මුල් පිටුව" onPress={() => open('/')} />
        {SECTIONS.map(({ href, icon, label }) => (
          <Item key={label} icon={icon} label={label} onPress={() => open(href)} />
        ))}
        <View className="mx-3 my-2 border-t border-border" />
        <Item icon={Settings} label="සැකසුම්" onPress={() => open('/settings')} />
        {PAGES.map(({ id, icon, label }) => (
          <Item
            key={id}
            icon={icon}
            label={label}
            onPress={() => open({ pathname: '/info/[id]', params: { id } })}
          />
        ))}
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
      className="min-h-14 flex-row items-center gap-4 rounded-xl px-3 active:bg-secondary">
      <Icon size={26} color={colors.accent} />
      <Text className="flex-1">{label}</Text>
    </Pressable>
  );
}
