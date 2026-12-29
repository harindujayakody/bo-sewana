import { Image } from 'expo-image';
import Play from 'lucide-react-native/icons/play';
import { Children, type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import type { Art } from '@/data/art';
import { cn } from '@/lib/utils';

import { Text } from './ui/text';

// The shadow keeps large text readable where it reaches up into the picture.
const TITLE = { color: '#FFFFFF', textShadowColor: '#000000B3', textShadowRadius: 8 };

/** The card used across the app: a picture that fills it, dark at the foot for the title. */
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
  return (
    <Pressable
      accessibilityRole="button"
      android_ripple={{ color: '#FFFFFF40', foreground: true }}
      onPress={onPress}
      className="flex-1 justify-end overflow-hidden rounded-3xl"
      style={{ backgroundColor: art.color }}>
      <Image
        source={art.image}
        contentFit="cover"
        contentPosition="bottom"
        style={art.cover ? { width: '100%', aspectRatio: 1 } : StyleSheet.absoluteFill}
      />
      {/* Leaves the picture clear. The title starts below it, and a longer one makes the card taller. */}
      {!art.cover && <View style={{ aspectRatio: 1.35 }} />}
      <View className={cn('px-4 pb-3', art.cover && 'flex-1 justify-between pt-3')}>
        <Text variant="card" style={TITLE}>
          {title}
        </Text>
        {note && (
          <Text variant="label" className={cn(art.cover && 'pr-10')} style={{ color: '#FFFFFFD9' }}>
            {note}
          </Text>
        )}
      </View>
      {audio && (
        <View
          className={cn(
            'absolute right-3 h-9 w-9 items-center justify-center rounded-full bg-white',
            art.cover ? 'bottom-3' : 'top-3'
          )}>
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
