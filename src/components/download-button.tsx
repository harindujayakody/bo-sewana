import CircleCheck from 'lucide-react-native/icons/circle-check';
import Download from 'lucide-react-native/icons/download';
import RotateCw from 'lucide-react-native/icons/rotate-cw';
import X from 'lucide-react-native/icons/x';
import { Alert, Pressable } from 'react-native';

import type { Track } from '@/data/kavi-bana';
import { cancelDownload, download, removeDownload, useDownloads } from '@/lib/downloads';

import { Text } from './ui/text';

/** A one-line button for the player's dark page. It keeps its size in every state. */
export function DownloadButton({ track }: { track: Track }) {
  const state = useDownloads()[track.id];

  function confirmRemove() {
    Alert.alert('බාගත කිරීම මකන්නද?', 'නැවත ඇසීමට අන්තර්ජාලය අවශ්‍ය වේ.', [
      { text: 'එපා', style: 'cancel' },
      { text: 'මකන්න', style: 'destructive', onPress: () => removeDownload(track) },
    ]);
  }

  const {
    icon: Icon,
    label,
    onPress,
  } = state?.status === 'downloading'
    ? {
        icon: X,
        label: `බාගත වෙමින් ${Math.round(state.progress * 100)}%`,
        onPress: () => cancelDownload(track),
      }
    : state?.status === 'done'
      ? { icon: CircleCheck, label: 'බාගත කර ඇත', onPress: confirmRemove }
      : state?.status === 'failed'
        ? { icon: RotateCw, label: 'බාගත වුණේ නැත. නැවත', onPress: () => download(track) }
        : { icon: Download, label: 'බාගන්න', onPress: () => download(track) };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={
        state?.status === 'downloading'
          ? 'බාගත කිරීම නවත්වයි'
          : state?.status === 'done'
            ? 'බාගත කළ ගොනුව මකයි'
            : 'අන්තර්ජාලය නැතිව ඇසීමට බාගනී'
      }
      onPress={onPress}
      className="min-h-14 flex-row items-center justify-center gap-3 rounded-full px-6 active:opacity-60"
      style={{ backgroundColor: '#FFFFFF1F' }}>
      <Icon size={22} color="#FFFFFF" />
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
        accessibilityLiveRegion="polite"
        className="font-sans-semibold"
        style={{ color: '#FFFFFF' }}>
        {label}
      </Text>
    </Pressable>
  );
}
