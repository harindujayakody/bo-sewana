import { Image } from 'expo-image';
import Play from 'lucide-react-native/icons/play';
import { Children, type ReactNode } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

import { type Art, pictureShape } from '@/data/art';
import { useColors } from '@/lib/theme';

import { Text } from './ui/text';

/** The card used across the app: a picture, with its title on the page below. */
export function ArtCard({
  art,
  title,
  note,
  audio,
  onPress,
}: {
  art: Art;
  title: string;
  note?: string;
  /** Marks cards that can be listened to. */
  audio?: boolean;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} className="flex-1 active:opacity-70">
      <Image
        source={art.image}
        contentPosition="top"
        style={{
          width: '100%',
          aspectRatio: pictureShape(art),
          borderRadius: 16,
          backgroundColor: art.color,
        }}
      />
      <View className="px-1 pb-3 pt-2">
        <Text variant="card">{title}</Text>
        {note && (
          <View className="flex-row items-center gap-2">
            {audio && <Play size={14} color={colors.accent} fill={colors.accent} />}
            <Text variant="label" className="flex-1 text-muted-foreground">
              {note}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

/** Two columns on phones, more on tablets. Cards in a row share one height. */
export function CardGrid({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  return (
    <View className="flex-row flex-wrap px-2.5">
      {Children.map(children, (child) => (
        <View className="p-1.5" style={{ width: `${100 / columns}%` }}>
          {child}
        </View>
      ))}
    </View>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Text variant="title" accessibilityRole="header" className="px-4 pb-1 pt-6">
      {children}
    </Text>
  );
}
