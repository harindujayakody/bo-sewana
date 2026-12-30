import type { LucideIcon } from 'lucide-react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { Pressable } from 'react-native';

import { useColors } from '@/lib/theme';

import { Text } from './ui/text';

export function LinkRow({
  icon: Icon,
  label,
  onPress,
}: {
  icon?: LucideIcon;
  label: string;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-16 flex-row items-center gap-3 border-b border-border py-3 active:opacity-60">
      {Icon && <Icon size={24} color={colors.accent} />}
      <Text className="flex-1">{label}</Text>
      <ChevronRight size={24} color={colors['muted-foreground']} />
    </Pressable>
  );
}
