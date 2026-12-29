import { Image } from 'expo-image';
import Play from 'lucide-react-native/icons/play';
import { Children, type ReactNode } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

import type { Art } from '@/data/art';
import { cn } from '@/lib/utils';

import { Text } from './ui/text';

/** The card used across the app: a picture whose ground colour carries on behind the title. */
export function ArtCard({
  art,
  title,
  note,
  audio,
  soon,
  fill,
  onPress,
}: {
  art: Art;
  title: string;
  note?: string;
  /** Marks cards that can be listened to. */
  audio?: boolean;
  /** Not ready yet: shown, but cannot be opened. */
  soon?: boolean;
  /** Takes the height it is given, instead of setting its own. */
  fill?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: soon }}
      disabled={soon}
      android_ripple={{ color: '#FFFFFF40', foreground: true }}
      onPress={onPress}
      className="flex-1 overflow-hidden rounded-2xl"
      style={{ backgroundColor: art.color }}>
      <Image
        source={art.image}
        contentFit="cover"
        style={fill ? { flex: 1 } : { width: '100%', aspectRatio: 1.1 }}
      />
      <View className={cn('px-3 pb-3 pt-2', fill ? 'pt-0.5' : 'flex-1')}>
        <Text variant="card" style={{ color: art.ink }}>
          {title}
        </Text>
        {note && (
          <Text variant="label" numberOfLines={fill ? 1 : undefined} style={{ color: art.ink }}>
            {note}
          </Text>
        )}
      </View>
      {audio && (
        <View
          className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full"
          style={{ backgroundColor: art.ink }}>
          <Play size={16} color={art.color} fill={art.color} />
        </View>
      )}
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
