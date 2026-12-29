import { router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import { View } from 'react-native';

import { useColors } from '@/lib/theme';

import { Button } from './ui/button';
import { Text } from './ui/text';

export function ComingSoon({ icon: Icon, message }: { icon: LucideIcon; message: string }) {
  const colors = useColors();
  return (
    <View className="flex-1 items-start justify-center gap-4 px-6 pb-24">
      <Icon size={44} color={colors.accent} />
      <Text variant="title">ළඟදීම</Text>
      <Text className="text-muted-foreground">{message}</Text>
      <Button className="mt-2" onPress={() => router.navigate('/gatha')}>
        <Text>අද ගාථාව කියවන්න</Text>
      </Button>
    </View>
  );
}
