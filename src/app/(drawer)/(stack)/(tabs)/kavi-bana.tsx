import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { AdCard } from '@/components/ad-card';
import { ArtCard, CardGrid } from '@/components/art-card';
import { ART } from '@/data/art';
import { TRACKS } from '@/data/kavi-bana';
import { useDownloads } from '@/lib/downloads';
import { formatTime } from '@/lib/format-time';
import { play, usePlayer } from '@/lib/player';

export default function KaviBanaScreen() {
  const { track: current, playing } = usePlayer();
  const downloads = useDownloads();

  return (
    <ScrollView contentContainerClassName="pb-8 pt-1">
      <CardGrid>
        {TRACKS.map((track) => {
          const saved = downloads[track.id]?.status === 'done' ? ' · බාගත කර ඇත' : '';
          return (
            <ArtCard
              key={track.id}
              art={ART[track.id]}
              title={track.title}
              note={
                playing && current?.id === track.id
                  ? 'දැන් අසමින්'
                  : `${formatTime(track.seconds)}${saved}`
              }
              audio
              onPress={() => {
                play(track);
                router.navigate('/player');
              }}
            />
          );
        })}
      </CardGrid>
      <AdCard />
    </ScrollView>
  );
}
