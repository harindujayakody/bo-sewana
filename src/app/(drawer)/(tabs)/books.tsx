import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { AdCard } from '@/components/ad-card';
import { ArtCard, CardGrid, SectionTitle } from '@/components/art-card';
import { ART } from '@/data/art';
import { BOOK_SHELVES } from '@/data/books';

export default function BooksScreen() {
  return (
    <ScrollView contentContainerClassName="pb-8">
      {BOOK_SHELVES.flatMap((shelf) => [
        <SectionTitle key={shelf.title}>{shelf.title}</SectionTitle>,
        <CardGrid key={`${shelf.title}-cards`}>
          {shelf.books.map(({ id, title, note }) => (
            <ArtCard
              key={id}
              art={ART[id]}
              title={title}
              note={note}
              onPress={() => router.navigate({ pathname: '/book/[id]', params: { id } })}
            />
          ))}
        </CardGrid>,
      ])}
      <AdCard />
    </ScrollView>
  );
}
