import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { useTextSize } from '@/lib/text-size';

import { Button } from './ui/button';
import { Text } from './ui/text';

/** Fixed above the bottom bar on every reading screen. */
export function TextSizeBar({
  size: { smaller, larger },
  children,
}: {
  size: ReturnType<typeof useTextSize>;
  children?: ReactNode;
}) {
  return (
    <View className="flex-row items-center gap-2 border-t border-border bg-card px-4 py-3">
      <View className="flex-1">{children ?? <Text>අකුරු ප්‍රමාණය</Text>}</View>
      <Button
        variant="outline"
        accessibilityLabel="අකුරු කුඩා කරන්න"
        disabled={!smaller}
        onPress={smaller}>
        <Text className="text-[20px]">අ −</Text>
      </Button>
      <Button
        variant="outline"
        accessibilityLabel="අකුරු විශාල කරන්න"
        disabled={!larger}
        onPress={larger}>
        <Text className="text-[20px]">අ +</Text>
      </Button>
    </View>
  );
}
