import { DrawerActions } from 'expo-router/react-navigation';
import { router, useNavigation } from 'expo-router';
import Menu from 'lucide-react-native/icons/menu';
import type { ComponentProps } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ArtCard } from '@/components/art-card';
import { Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { BOOKS } from '@/data/books';
import { ALL_GATHAS } from '@/data/gathas';
import { TRACKS } from '@/data/kavi-bana';
import { PLACES } from '@/data/places';
import { WALLPAPERS } from '@/data/wallpapers';
import { pickDaily } from '@/lib/daily';
import { daysUntil, upcomingPoya } from '@/lib/poya';
import { useDailyGatha } from '@/lib/use-daily-gatha';
import { useToday } from '@/lib/use-today';

const GREETINGS = ['ඔබට තෙරුවන් සරණයි', 'ඔබට බුදු සරණයි'];
const COLUMNS = 2;

export default function HomeScreen() {
  const { fontScale } = useWindowDimensions();
  const cards = useCards();
  const rows = Array.from({ length: cards.length / COLUMNS }, (_, row) =>
    cards.slice(row * COLUMNS, (row + 1) * COLUMNS)
  );

  return (
    <View className="flex-1 bg-background">
      <Greeting />
      {/* The rows share the screen, so nothing scrolls unless a small phone or large text needs it. */}
      <ScrollView contentContainerClassName="grow gap-2.5 p-3" alwaysBounceVertical={false}>
        {rows.map((row) => (
          <View
            key={row[0].title}
            className="flex-1 flex-row gap-2.5"
            style={{ minHeight: 56 + 58 * fontScale }}>
            {row.map((card) => (
              <ArtCard key={card.title} fill {...card} />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function useCards(): ComponentProps<typeof ArtCard>[] {
  const today = useToday();
  const gatha = useDailyGatha();
  const poya = upcomingPoya(today)[0];
  const days = poya && daysUntil(poya.date, today);

  return [
    {
      art: ART['home-gathas'],
      title: 'ගාථා',
      note: `ගාථා ${ALL_GATHAS.length}`,
      audio: true,
      onPress: () => router.navigate('/gathas'),
    },
    {
      art: ART['home-kavi-bana'],
      title: 'කවි බණ',
      note: `හඬ පට ${TRACKS.length}`,
      audio: true,
      onPress: () => router.navigate('/kavi-bana'),
    },
    {
      art: ART['home-books'],
      title: 'පොත්',
      note: `පොත් ${BOOKS.length}`,
      onPress: () => router.navigate('/books'),
    },
    { art: ART['home-video'], title: 'වීඩියෝ', note: 'ළඟදීම', soon: true },
    {
      art: ART['home-poya'],
      title: poya ? `${poya.name} පෝය` : 'පෝය දින',
      note: days === 0 ? 'අද' : days === 1 ? 'හෙට' : days ? `තව දින ${days}` : undefined,
      onPress: () => router.navigate('/poya'),
    },
    {
      art: ART[gatha.id],
      title: 'අද ගාථාව',
      note: gatha.title,
      onPress: () => router.navigate('/gatha'),
    },
    {
      art: ART['home-places'],
      title: 'පූජනීය ස්ථාන',
      note: `ස්ථාන ${PLACES.length}`,
      onPress: () => router.navigate('/places'),
    },
    {
      art: ART['home-wallpapers'],
      title: 'බිතුපත්',
      note: `පින්තූර ${WALLPAPERS.length}`,
      onPress: () => router.navigate('/wallpapers'),
    },
  ];
}

function Greeting() {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const greeting = pickDaily(GREETINGS, useToday());

  return (
    <View
      className="flex-row items-center gap-1 pb-2 pl-2 pr-4"
      style={{ paddingTop: top + 4, backgroundColor: ART['book-puja'].color }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="මෙනුව"
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        className="h-14 w-14 items-center justify-center rounded-full active:opacity-60">
        <Menu size={28} color="#FFFFFF" />
      </Pressable>
      <Text
        variant="title"
        accessibilityRole="header"
        className="flex-1"
        style={{ color: '#FFFFFF' }}>
        {greeting}
      </Text>
    </View>
  );
}
