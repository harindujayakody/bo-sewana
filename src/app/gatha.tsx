import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/text';
import { useDailyGatha } from '@/lib/use-daily-gatha';

export default function GathaScreen() {
  const gatha = useDailyGatha();
  const { bottom } = useSafeAreaInsets();

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: bottom + 32 }}>
      <View className="gap-8 px-6 pt-6">
        <View>
          {gatha.lines.map((line) => (
            <Text key={line} variant="display">
              {line}
            </Text>
          ))}
        </View>
        <View className="gap-2 border-t border-border pt-6">
          <Text variant="title">අර්ථය</Text>
          <Text className="text-[20px] leading-[34px]">{gatha.meaning}</Text>
        </View>
        <Text variant="label" className="text-muted-foreground">
          {gatha.source}
        </Text>
      </View>
    </ScrollView>
  );
}
