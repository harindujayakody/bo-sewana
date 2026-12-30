import { Image } from 'expo-image';
import type { LucideIcon } from 'lucide-react-native';
import Baby from 'lucide-react-native/icons/baby';
import BookOpen from 'lucide-react-native/icons/book-open';
import Flower2 from 'lucide-react-native/icons/flower-2';
import HeartPulse from 'lucide-react-native/icons/heart-pulse';
import MoonStar from 'lucide-react-native/icons/moon-star';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Sunrise from 'lucide-react-native/icons/sunrise';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { AdCard } from '@/components/ad-card';
import { SectionTitle } from '@/components/art-card';
import { PlayPauseIcon } from '@/components/play-pause-icon';
import { openTrack, TrackGrid } from '@/components/track-grid';
import { Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { PIRITH, type Track } from '@/data/kavi-bana';
import { PIRITH_CATEGORIES, PIRITH_LIST, type Pirith, type PirithId } from '@/data/pirith';
import { pickDaily } from '@/lib/daily';
import { formatTime } from '@/lib/format-time';
import { togglePlay, usePlayer } from '@/lib/player';
import { useColors } from '@/lib/theme';
import { useToday } from '@/lib/use-today';

type CategoryId = (typeof PIRITH_CATEGORIES)[number]['id'];

const ICONS: Record<CategoryId, LucideIcon> = {
  morning: Sunrise,
  night: MoonStar,
  protection: ShieldCheck,
  blessings: HeartPulse,
  mothers: Baby,
  metta: Flower2,
  suttas: BookOpen,
  chants: Sparkles,
};

export default function PirithScreen() {
  const [category, setCategory] = useState<CategoryId | null>(null);
  const ids: readonly PirithId[] =
    PIRITH_CATEGORIES.find(({ id }) => id === category)?.pirith ??
    (Object.keys(PIRITH_LIST) as PirithId[]);
  const ready = PIRITH.filter(({ id }) => ids.includes(id as PirithId));
  const coming = ids.map((id): Pirith => PIRITH_LIST[id]).filter(({ seconds }) => !seconds);

  return (
    <ScrollView contentContainerClassName="pb-8 pt-1">
      <TodayCard track={pickDaily(PIRITH, useToday())} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingVertical: 16 }}>
        <Chip label="සියල්ල" selected={!category} onPress={() => setCategory(null)} />
        {PIRITH_CATEGORIES.map(({ id, title }) => (
          <Chip
            key={id}
            icon={ICONS[id]}
            label={title}
            selected={category === id}
            onPress={() => setCategory(id)}
          />
        ))}
      </ScrollView>
      <TrackGrid tracks={ready} />
      {coming.length > 0 && (
        <>
          <SectionTitle>ඉදිරියට එන පිරිත්</SectionTitle>
          <View className="px-4">
            {coming.map(({ title }) => (
              <View
                key={title}
                accessible
                className="min-h-14 flex-row items-center gap-3 border-b border-border py-2">
                <Text className="flex-1 text-muted-foreground">{title}</Text>
                <View className="rounded-full bg-secondary px-3" style={{ paddingVertical: 2 }}>
                  <Text variant="label" className="text-muted-foreground">
                    ළඟදීම
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </>
      )}
      <AdCard />
    </ScrollView>
  );
}

/** One recording a day, so the page opens with something to play. */
function TodayCard({ track }: { track: Track }) {
  const colors = useColors();
  const playing = usePlayer((state) => state.playing && state.track?.id === track.id);
  const art = ART[track.id];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => openTrack(track)}
      className="mx-4 flex-row items-center overflow-hidden rounded-3xl active:opacity-70"
      style={{ backgroundColor: art.color }}>
      {/* From the top, so the Buddha's head is never cut off. */}
      <Image
        source={art.image}
        contentPosition="top"
        style={{ width: '46%', minHeight: 190, alignSelf: 'stretch' }}
      />
      <View className="flex-1 gap-3 p-4">
        <View>
          <Text variant="title" style={{ color: '#FFFFFF' }}>
            {track.title}
          </Text>
          <Text variant="label" style={{ color: '#FFFFFFD9' }}>
            අද දවසේ පිරිත
          </Text>
        </View>
        <View className="flex-row items-center gap-3">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={playing ? 'නවත්වන්න' : 'අසන්න'}
            onPress={playing ? togglePlay : () => openTrack(track)}
            className="h-14 w-14 items-center justify-center rounded-full bg-white active:opacity-70">
            <PlayPauseIcon playing={playing} size={26} color={colors.primary} />
          </Pressable>
          <Text variant="label" style={{ color: '#FFFFFF' }}>
            {formatTime(track.seconds)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

function Chip({
  label,
  icon: Icon,
  selected,
  onPress,
}: {
  label: string;
  icon?: LucideIcon;
  selected: boolean;
  onPress: () => void;
}) {
  const colors = useColors();
  const color = selected ? colors['primary-foreground'] : colors.foreground;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className="flex-row items-center rounded-full active:opacity-70"
      style={{
        minHeight: 48,
        gap: 8,
        paddingHorizontal: 18,
        backgroundColor: selected ? colors.primary : colors.secondary,
      }}>
      {Icon && <Icon size={20} color={selected ? color : colors.primary} />}
      <Text className="font-sans-semibold" style={{ color, fontSize: 16 }}>
        {label}
      </Text>
    </Pressable>
  );
}
