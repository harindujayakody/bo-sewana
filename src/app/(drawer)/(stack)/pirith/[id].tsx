import { Redirect, Stack, useLocalSearchParams } from 'expo-router';

import { TrackGrid } from '@/components/track-grid';
import { pirithTracks } from '@/data/kavi-bana';
import { PIRITH_CATEGORIES } from '@/data/pirith';

export default function PirithCategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = PIRITH_CATEGORIES.find((item) => item.id === id);
  if (!category) return <Redirect href="/pirith" />;

  return (
    <>
      <Stack.Screen options={{ title: category.title }} />
      <TrackGrid tracks={pirithTracks(category.pirith)} />
    </>
  );
}
