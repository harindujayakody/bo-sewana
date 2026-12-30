import { ScrollView } from 'react-native';

import { TrackGrid } from '@/components/track-grid';
import { GATHA_TRACKS } from '@/data/kavi-bana';

export default function GathasScreen() {
  return (
    <ScrollView contentContainerClassName="pb-8 pt-1">
      <TrackGrid tracks={GATHA_TRACKS} />
    </ScrollView>
  );
}
