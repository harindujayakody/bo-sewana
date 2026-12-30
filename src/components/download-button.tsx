import CircleCheck from 'lucide-react-native/icons/circle-check';
import Download from 'lucide-react-native/icons/download';
import RotateCw from 'lucide-react-native/icons/rotate-cw';
import X from 'lucide-react-native/icons/x';
import { Alert, Pressable, View } from 'react-native';

import type { Track } from '@/data/kavi-bana';
import { cancelDownload, download, removeDownload, useDownloads } from '@/lib/downloads';
import { useColors } from '@/lib/theme';

import { Text } from './ui/text';

/** Sits beside the title in the player. It keeps its size in every state. */
export function DownloadButton({ track }: { track: Track }) {
  const colors = useColors();
  const state = useDownloads((all) => all[track.id]);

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
        label: `${Math.round(state.progress * 100)}%`,
        onPress: () => cancelDownload(track),
      }
    : state?.status === 'done'
      ? { icon: CircleCheck, label: 'බාගත විය', onPress: confirmRemove }
      : state?.status === 'failed'
        ? { icon: RotateCw, label: 'නැවත', onPress: () => download(track) }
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
      className="items-center gap-1 active:opacity-60"
      style={{ width: 84 }}>
      <View className="h-12 w-12 items-center justify-center rounded-full bg-secondary">
        <Icon size={24} color={colors.accent} />
      </View>
      <Text
        variant="label"
        numberOfLines={1}
        adjustsFontSizeToFit
        maxFontSizeMultiplier={1.2}
        accessibilityLiveRegion="polite">
        {label}
      </Text>
    </Pressable>
  );
}
