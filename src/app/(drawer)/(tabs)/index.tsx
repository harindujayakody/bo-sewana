import { Image } from 'expo-image';
import { DrawerActions } from 'expo-router/react-navigation';
import { router, useNavigation } from 'expo-router';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import Menu from 'lucide-react-native/icons/menu';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdCard } from '@/components/ad-card';
import { ArtCard, CardGrid, SectionTitle } from '@/components/art-card';
import { HeadingFontContext, Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { BOOKS } from '@/data/books';
import { ALL_GATHAS } from '@/data/gathas';
import { TRACKS } from '@/data/kavi-bana';
import { PLACES } from '@/data/places';
import { WALLPAPERS } from '@/data/wallpapers';
import { pickDaily } from '@/lib/daily';
import { daysUntil, formatPoyaDate, upcomingPoya } from '@/lib/poya';
import { useColors } from '@/lib/theme';
import { useDailyGatha } from '@/lib/use-daily-gatha';
import { useToday } from '@/lib/use-today';

const GREETINGS = ['ඔබට තෙරුවන් සරණයි', 'ඔබට බුදු සරණයි'];

export default function HomeScreen() {
  return (
    <HeadingFontContext.Provider value="font-serif">
      <View className="flex-1 bg-background">
        <Greeting />
        <ScrollView contentContainerClassName="pb-10 pt-2.5">
          <CardGrid>
            <ArtCard
              art={ART['home-gathas']}
              title="ගාථා"
              note={`ගාථා ${ALL_GATHAS.length}`}
              audio
              onPress={() => router.navigate('/gathas')}
            />
            <ArtCard
              art={ART['home-kavi-bana']}
              title="කවි බණ"
              note={`හඬ පට ${TRACKS.length}`}
              audio
              onPress={() => router.navigate('/kavi-bana')}
            />
          </CardGrid>
          <PoyaCard />
          <CardGrid>
            <ArtCard
              art={ART['home-books']}
              title="පොත්"
              note={`පොත් ${BOOKS.length}`}
              onPress={() => router.navigate('/books')}
            />
            <ArtCard
              art={ART['home-places']}
              title="පූජනීය ස්ථාන"
              note={`ස්ථාන ${PLACES.length}`}
              onPress={() => router.navigate('/places')}
            />
          </CardGrid>
          <DailyRow />
          <Wallpapers />
          <AdCard />
        </ScrollView>
      </View>
    </HeadingFontContext.Provider>
  );
}

function Greeting() {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const today = useToday();
  const greeting = pickDaily(GREETINGS, today);

  return (
    <View
      className="flex-row items-center gap-1 pb-3 pl-2 pr-4"
      style={{ paddingTop: top + 8, backgroundColor: ART['book-puja'].color }}>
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

function PoyaCard() {
  const today = useToday();
  const next = upcomingPoya(today)[0];
  if (!next) return null;

  const art = ART['home-poya'];
  const days = daysUntil(next.date, today);
  return (
    <View className="px-4 py-1.5">
      <Pressable
        accessibilityRole="button"
        android_ripple={{ color: '#FFFFFF40', foreground: true }}
        onPress={() => router.navigate('/poya')}
        className="flex-row items-center overflow-hidden rounded-2xl"
        style={{ backgroundColor: art.color }}>
        <Image source={art.image} style={{ width: 132, height: 132 }} />
        <View className="flex-1 py-3 pl-2 pr-4">
          <Text variant="card" style={{ color: art.ink }}>
            {next.name} පෝය
          </Text>
          <Text variant="title" style={{ color: '#FFC21A' }}>
            {days === 0 ? 'අද' : days === 1 ? 'හෙට' : `තව දින ${days}`}
          </Text>
          <Text variant="label" style={{ color: art.ink }}>
            {formatPoyaDate(next.date)}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

function DailyRow() {
  const gatha = useDailyGatha();
  const colors = useColors();
  return (
    <View className="px-4 py-1.5">
      <Pressable
        accessibilityRole="button"
        android_ripple={{ color: colors.border, foreground: true }}
        onPress={() => router.navigate('/gatha')}
        className="flex-row items-center gap-3 overflow-hidden rounded-2xl bg-secondary p-3">
        <Image source={ART[gatha.id].image} style={{ width: 64, height: 64, borderRadius: 12 }} />
        <View className="flex-1">
          <Text variant="card">අද දවසේ ගාථාව</Text>
          <Text variant="label" className="text-muted-foreground">
            {gatha.title}
          </Text>
        </View>
        <ChevronRight size={24} color={colors['muted-foreground']} />
      </Pressable>
    </View>
  );
}

function Wallpapers() {
  return (
    <>
      <SectionTitle>බිතුපත්</SectionTitle>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-3 px-4 py-1.5">
        {WALLPAPERS.map(({ id, title, image }) => (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={title}
            onPress={() => router.navigate({ pathname: '/wallpaper/[id]', params: { id } })}
            className="active:opacity-80">
            <Image
              source={image}
              contentFit="cover"
              style={{ width: 112, height: 190, borderRadius: 16 }}
            />
          </Pressable>
        ))}
      </ScrollView>
    </>
  );
}
