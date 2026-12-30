import { useState } from 'react';
import { Alert, View } from 'react-native';

import { clearDownloads, downloadedBytes } from '@/lib/downloads';

import { Button } from './ui/button';
import { Text } from './ui/text';

/** How much the app has saved on the phone, and a way to clear it. */
export function SavedFiles() {
  const [bytes, setBytes] = useState(downloadedBytes);
  const megabytes = Math.ceil(bytes / 1_000_000);

  function confirm() {
    Alert.alert(
      'බාගත කිරීම් සියල්ල මකන්නද?',
      'බාගත කළ හඬ පට සහ පින්තූර මෙම දුරකථනයෙන් මැකේ. ඒවා නැවත බාගත හැකිය.',
      [
        { text: 'එපා', style: 'cancel' },
        {
          text: 'මකන්න',
          style: 'destructive',
          onPress: () => {
            clearDownloads();
            setBytes(downloadedBytes());
          },
        },
      ]
    );
  }

  return (
    <View className="gap-3 pt-8">
      <Text variant="title" accessibilityRole="header">
        බාගත කිරීම්
      </Text>
      <Text className="text-muted-foreground">
        {megabytes ? `දුරකථනයේ MB ${megabytes}ක් භාවිත කරයි.` : 'බාගත කළ කිසිවක් නැත.'}
      </Text>
      <Button variant="outline" disabled={!megabytes} onPress={confirm}>
        <Text>සියල්ල මකන්න</Text>
      </Button>
    </View>
  );
}
