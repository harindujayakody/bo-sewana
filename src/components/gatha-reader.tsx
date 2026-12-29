import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Gatha } from '@/data/gathas';
import { useTextSize } from '@/lib/text-size';

import { Button } from './ui/button';
import { Text } from './ui/text';

export function GathaReader({ gatha }: { gatha: Gatha }) {
  const { scale, smaller, larger } = useTextSize();
  const { bottom } = useSafeAreaInsets();
  const sized = (fontSize: number, lineHeight: number) => ({
    fontSize: fontSize * scale,
    lineHeight: lineHeight * scale,
  });

  return (
    <View className="flex-1">
      <ScrollView className="flex-1" contentContainerClassName="gap-8 px-6 pb-10 pt-6">
        <View className="gap-4">
          {gatha.lines.map((line, index) =>
            line ? (
              <Text key={index} variant="display" style={sized(28, 40)}>
                {line}
              </Text>
            ) : (
              <View key={index} className="h-6" />
            )
          )}
        </View>
        <View className="gap-2 border-t border-border pt-6">
          <Text variant="title" accessibilityRole="header">
            අර්ථය
          </Text>
          <Text style={sized(20, 34)}>{gatha.meaning}</Text>
        </View>
        {gatha.source && (
          <Text variant="label" className="text-muted-foreground">
            {gatha.source}
          </Text>
        )}
      </ScrollView>

      <View
        className="flex-row items-center gap-3 border-t border-border bg-card px-6 pt-3"
        style={{ paddingBottom: bottom + 12 }}>
        <Text className="flex-1">අකුරු ප්‍රමාණය</Text>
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
    </View>
  );
}
