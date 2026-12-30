import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import Menu from 'lucide-react-native/icons/menu';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/lib/theme';

import { Text } from './ui/text';

/** One header for every screen. It shares the page colour, so it blends into the status bar. */
export function AppHeader({
  title,
  action,
  onPress,
  right,
}: {
  title: string;
  action: 'menu' | 'back';
  onPress: () => void;
  right?: ReactNode;
}) {
  const { top } = useSafeAreaInsets();
  const colors = useColors();
  const Icon = action === 'menu' ? Menu : ArrowLeft;

  return (
    <View className="bg-background px-3 pb-2" style={{ paddingTop: top + 8 }}>
      <View className="flex-row items-center gap-2">
        <Pressable
          accessibilityRole="button"
          onPress={onPress}
          className="min-h-14 flex-row items-center gap-2 rounded-xl px-3 active:bg-secondary">
          <Icon size={26} color={colors.foreground} />
          <Text className="font-sans-semibold">{action === 'menu' ? 'මෙනුව' : 'ආපසු'}</Text>
        </Pressable>
        <Text
          variant="title"
          accessibilityRole="header"
          numberOfLines={1}
          className="flex-1 pr-3 text-right">
          {title}
        </Text>
        {right}
      </View>
    </View>
  );
}
