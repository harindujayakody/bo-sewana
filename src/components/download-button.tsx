import CircleCheck from 'lucide-react-native/icons/circle-check';
import Download from 'lucide-react-native/icons/download';
import { Alert, View } from 'react-native';

import type { Track } from '@/data/kavi-bana';
import { cancelDownload, download, removeDownload, useDownloads } from '@/lib/downloads';
import { useColors } from '@/lib/theme';

import { Button } from './ui/button';
import { Text } from './ui/text';

export function DownloadButton({ track }: { track: Track }) {
  const colors = useColors();
  const state = useDownloads()[track.id];

  function confirmRemove() {
    Alert.alert('බාගත කිරීම මකන්නද?', 'නැවත ඇසීමට අන්තර්ජාලය අවශ්‍ය වේ.', [
      { text: 'එපා', style: 'cancel' },
      { text: 'මකන්න', style: 'destructive', onPress: () => removeDownload(track) },
    ]);
  }

  if (state?.status === 'downloading') {
    return (
      <Button variant="outline" onPress={() => cancelDownload(track)}>
        <Text>බාගත වෙමින් {Math.round(state.progress * 100)}% · නවත්වන්න</Text>
      </Button>
    );
  }

  if (state?.status === 'done') {
    return (
      <Button variant="outline" onPress={confirmRemove}>
        <CircleCheck size={24} color={colors.accent} />
        <Text>බාගත කර ඇත · මකන්න</Text>
      </Button>
    );
  }

  return (
    <View className="gap-2">
      <Button variant="outline" onPress={() => download(track)}>
        <Download size={24} color={colors.accent} />
        <Text>අන්තර්ජාලය නැතිව ඇසීමට බාගන්න</Text>
      </Button>
      {state?.status === 'failed' && (
        <Text variant="label" accessibilityLiveRegion="polite" className="text-center">
          බාගත කළ නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කර නැවත උත්සාහ කරන්න.
        </Text>
      )}
    </View>
  );
}
