import { ScrollView } from 'react-native';

import { AdCard } from '@/components/ad-card';
import { TrackGrid } from '@/components/track-grid';
import { TRACKS } from '@/data/kavi-bana';

export default function KaviBanaScreen() {
  return (
    <ScrollView contentContainerClassName="pb-8 pt-1">
      <TrackGrid tracks={TRACKS} />
      <AdCard />
    </ScrollView>
  );
}
