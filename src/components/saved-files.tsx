import { useFocusEffect } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import AudioLines from 'lucide-react-native/icons/audio-lines';
import Flower2 from 'lucide-react-native/icons/flower-2';
import Headphones from 'lucide-react-native/icons/headphones';
import ImageIcon from 'lucide-react-native/icons/image';
import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';

import { clearDownloads, freeSpace, storageUse } from '@/lib/downloads';
import { useColors } from '@/lib/theme';

import { Button } from './ui/button';
import { Text } from './ui/text';

const KINDS: {
  id: keyof ReturnType<typeof storageUse>;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: 'pirith', label: 'පිරිත්', icon: AudioLines },
  { id: 'kavi-bana', label: 'කවි බණ', icon: Headphones },
  { id: 'gatha', label: 'ගාථා', icon: Flower2 },
  { id: 'pictures', label: 'පින්තූර', icon: ImageIcon },
];

const size = (bytes: number) =>
  bytes >= 1e9 ? `GB ${(bytes / 1e9).toFixed(1)}` : `MB ${Math.ceil(bytes / 1e6)}`;

/** What the app keeps on the phone, kind by kind, and a way to clear it. */
export function SavedFiles() {
  const colors = useColors();
  const [use, setUse] = useState(storageUse);
  const [free, setFree] = useState(freeSpace);
  const refresh = useCallback(() => {
    setUse(storageUse());
    setFree(freeSpace());
  }, []);
  // The page stays open underneath while more is downloaded elsewhere.
  useFocusEffect(refresh);
  const total = Object.values(use).reduce((sum, bytes) => sum + bytes, 0);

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
            refresh();
          },
        },
      ]
    );
  }

  return (
    <View className="gap-5 rounded-2xl bg-secondary p-5">
      <View>
        <Text variant="display">{size(total)}</Text>
        <Text variant="label" className="text-muted-foreground">
          බාගත කිරීම් සඳහා · දුරකථනයේ නිදහස් ඉඩ {size(free)}
        </Text>
      </View>
      {KINDS.map(({ id, label, icon: Icon }) => (
        <View key={id} accessible className="flex-row items-center gap-4">
          <Icon size={24} color={colors.accent} />
          <View className="flex-1 gap-2">
            <View className="flex-row justify-between gap-3">
              <Text className="shrink">{label}</Text>
              <Text className="text-muted-foreground">{use[id] ? size(use[id]) : 'නැත'}</Text>
            </View>
            <View className="h-2 overflow-hidden rounded-full bg-border">
              <View
                className="h-2 rounded-full bg-primary"
                style={{ width: `${total ? (use[id] / total) * 100 : 0}%` }}
              />
            </View>
          </View>
        </View>
      ))}
      {total > 0 && (
        <Button variant="outline" onPress={confirm}>
          <Text>සියල්ල මකන්න</Text>
        </Button>
      )}
    </View>
  );
}
