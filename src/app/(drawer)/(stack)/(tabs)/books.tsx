import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { ArtCard, CardGrid, SectionTitle } from '@/components/art-card';
import { ART } from '@/data/art';
import { BOOKS } from '@/data/books';

export default function BooksScreen() {
  return (
    <ScrollView contentContainerClassName="pb-8">
      <SectionTitle>ගාථා පොත්</SectionTitle>
      <CardGrid>
        {BOOKS.map(({ id, title, note }) => (
          <ArtCard
            key={id}
            art={ART[id]}
            title={title}
            note={note}
            onPress={() => router.navigate({ pathname: '/book/[id]', params: { id } })}
          />
        ))}
      </CardGrid>
    </ScrollView>
  );
}
