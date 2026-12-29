import { router } from 'expo-router';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/text';
import { GATHA_GROUPS } from '@/data/gathas';
import { useColors } from '@/lib/theme';

export default function GathasScreen() {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: bottom + 24 }}>
      {GATHA_GROUPS.map((group) => (
        <View key={group.title} className="px-4 pt-6">
          <Text
            variant="title"
            accessibilityRole="header"
            className="px-2 pb-1"
            style={{ color: colors.accent }}>
            {group.title}
          </Text>
          {group.gathas.map((gatha, index) => (
            <Pressable
              key={gatha.id}
              accessibilityRole="button"
              onPress={() => router.navigate({ pathname: '/gatha/[id]', params: { id: gatha.id } })}
              className={`min-h-16 flex-row items-center gap-4 px-2 py-3 active:bg-secondary ${
                index > 0 ? 'border-t border-border' : ''
              }`}>
              <Text className="flex-1 text-[20px] leading-[32px]">{gatha.title}</Text>
              <ChevronRight size={24} color={colors['muted-foreground']} />
            </Pressable>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}
