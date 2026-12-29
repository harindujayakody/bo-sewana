import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { AdCard } from '@/components/ad-card';
import { ArtCard, CardGrid, SectionTitle } from '@/components/art-card';
import { ART } from '@/data/art';
import { GATHA_GROUPS } from '@/data/gathas';

export default function GathasScreen() {
  return (
    <ScrollView contentContainerClassName="pb-8">
      {GATHA_GROUPS.flatMap((group) => [
        <SectionTitle key={group.title}>{group.title}</SectionTitle>,
        <CardGrid key={`${group.title}-cards`}>
          {group.gathas.map(({ id, title }) => (
            <ArtCard
              key={id}
              art={ART[id]}
              title={title}
              audio
              onPress={() => router.navigate({ pathname: '/gatha/[id]', params: { id } })}
            />
          ))}
        </CardGrid>,
      ])}
      <AdCard />
    </ScrollView>
  );
}
