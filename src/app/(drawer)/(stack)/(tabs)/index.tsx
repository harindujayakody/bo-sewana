import { router, useNavigation } from 'expo-router';
import { DrawerActions } from 'expo-router/react-navigation';
import Menu from 'lucide-react-native/icons/menu';
import { useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdCard } from '@/components/ad-card';
import { SceneCard, type Scene } from '@/components/scene-card';
import { Text } from '@/components/ui/text';
import { BOOKS } from '@/data/books';
import { ALL_GATHAS } from '@/data/gathas';
import { TRACKS } from '@/data/kavi-bana';
import { PLACES } from '@/data/places';
import { poyaArt } from '@/data/poya-art';
import { WALLPAPERS } from '@/data/wallpapers';
import { pickDaily } from '@/lib/daily';
import { daysUntil, formatDay, upcomingPoya } from '@/lib/poya';
import { useColors } from '@/lib/theme';
import { useDailyGatha } from '@/lib/use-daily-gatha';
import { useToday } from '@/lib/use-today';

const GREETINGS = ['ඔබට තෙරුවන් සරණයි', 'ඔබට බුදු සරණයි'];

export default function HomeScreen() {
  const { fontScale } = useWindowDimensions();
  const [screen, setScreen] = useState(0);
  const columns = useScenes();

  return (
    <View className="flex-1 bg-background">
      <Greeting />
      <ScrollView
        contentContainerClassName="pb-8"
        onLayout={({ nativeEvent }) => setScreen(nativeEvent.layout.height)}>
        {/* The cards share the screen. They scroll only when a small phone or large text needs it. */}
        <View
          className="flex-row gap-3 px-4 pb-3 pt-1"
          style={{ height: Math.max(screen, 270 + 250 * fontScale) }}>
          {columns.map((scenes, column) => (
            <View key={column} className="flex-1 gap-3">
              {scenes.map((scene, row) => (
                <SceneCard key={scene.title} order={row * 2 + column} {...scene} />
              ))}
            </View>
          ))}
        </View>
        {/* Below the cards, never among them: AdMob does not allow ads that pass for app content. */}
        <AdCard />
      </ScrollView>
    </View>
  );
}

/** Two columns. The weights in each add up to the same total, so both end level. */
function useScenes(): Scene[][] {
  const today = useToday();
  const gatha = useDailyGatha();
  const poya = upcomingPoya(today)[0];
  const art = poyaArt(poya);
  const days = poya && daysUntil(poya.date, today);

  return [
    [
      {
        image: require('@/assets/scenes/gathas.webp'),
        color: '#140A29',
        title: 'ගාථා',
        note: `ගාථා ${ALL_GATHAS.length}`,
        weight: 1.48,
        onPress: () => router.navigate('/gathas'),
      },
      {
        image: require('@/assets/scenes/books.webp'),
        color: '#001B21',
        title: 'පොත්',
        note: `පොත් ${BOOKS.length}`,
        weight: 0.9,
        onPress: () => router.navigate('/books'),
      },
      {
        image: require('@/assets/scenes/pirith.webp'),
        color: '#1E0A06',
        title: 'අද ගාථාව',
        note: gatha.title,
        weight: 0.83,
        onPress: () => router.navigate('/gatha'),
      },
      {
        image: require('@/assets/scenes/wallpapers.webp'),
        color: '#022011',
        title: 'බිතුපත්',
        note: `පින්තූර ${WALLPAPERS.length}`,
        weight: 0.79,
        onPress: () => router.navigate('/wallpapers'),
      },
    ],
    [
      {
        image: require('@/assets/scenes/kavi-bana.webp'),
        color: '#300105',
        title: 'කවි බණ',
        note: `හඬ පට ${TRACKS.length}`,
        weight: 0.91,
        onPress: () => router.navigate('/kavi-bana'),
      },
      {
        image: art.image,
        color: art.color,
        title: poya ? `${poya.name} පෝය` : 'පෝය දින',
        note: !poya ? 'දින දර්ශනය' : days === 0 ? 'අද' : days === 1 ? 'හෙට' : `තව දින ${days}`,
        weight: 1.04,
        onPress: () => router.navigate('/poya'),
      },
      {
        image: require('@/assets/scenes/places.webp'),
        color: '#12230D',
        title: 'පූජනීය ස්ථාන',
        note: `ස්ථාන ${PLACES.length}`,
        weight: 1.26,
        onPress: () => router.navigate('/places'),
      },
      {
        image: require('@/assets/scenes/video.webp'),
        color: '#0E0E2F',
        title: 'වීඩියෝ',
        note: 'ළඟදීම',
        video: true,
        weight: 0.79,
      },
    ],
  ];
}

function Greeting() {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation();
  const colors = useColors();
  const today = useToday();

  return (
    <View className="flex-row items-center gap-3 px-4 pb-3" style={{ paddingTop: top + 10 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="මෙනුව"
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        className="h-14 w-14 items-center justify-center rounded-full bg-secondary active:opacity-60">
        <Menu size={26} color={colors.foreground} />
      </Pressable>
      <View className="flex-1">
        <Text variant="title" accessibilityRole="header" numberOfLines={1} adjustsFontSizeToFit>
          {pickDaily(GREETINGS, today)}
        </Text>
        <Text variant="label" className="text-muted-foreground">
          {formatDay(today)}
        </Text>
      </View>
    </View>
  );
}
