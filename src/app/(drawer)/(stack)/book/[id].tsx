import { Image } from 'expo-image';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

import { ShareButton } from '@/components/share-button';
import { TextSizeBar } from '@/components/text-size-bar';
import { Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { BOOKS } from '@/data/books';
import { sized, useTextSize } from '@/lib/text-size';

export default function BookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const size = useTextSize();
  const book = BOOKS.find((item) => item.id === id);
  if (!book) return <Redirect href="/books" />;

  const art = ART[book.id];
  return (
    <View className="flex-1">
      <Stack.Screen
        options={{
          title: book.title,
          headerRight: () => <ShareButton title={book.title} path={`book/${book.id}`} />,
        }}
      />
      <FlatList
        data={book.chapters}
        keyExtractor={(chapter) => chapter.title}
        extraData={size.scale}
        contentContainerClassName="px-4 pb-10 pt-2"
        ListHeaderComponent={
          <View
            className="justify-end overflow-hidden rounded-3xl"
            style={{ backgroundColor: art.color, minHeight: 330 }}>
            <Image
              source={art.image}
              contentFit="cover"
              contentPosition="bottom"
              style={StyleSheet.absoluteFill}
            />
            <View className="px-5 pb-5">
              <Text variant="display" style={{ color: '#FFFFFF' }}>
                {book.title}
              </Text>
              <Text style={{ color: '#FFFFFFD9' }}>{book.about}</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View className="gap-4 px-2 pt-9">
            <Text
              accessibilityRole="header"
              className="font-heading"
              style={sized(size.scale, 22, 36)}>
              {item.title}
            </Text>
            {item.verse && (
              <Text className="font-sans-semibold" style={sized(size.scale, 21, 37)}>
                {item.verse.join('\n')}
              </Text>
            )}
            {item.text.map((paragraph) => (
              <Text key={paragraph} style={sized(size.scale, 19, 34)}>
                {paragraph}
              </Text>
            ))}
          </View>
        )}
      />
      <TextSizeBar size={size} />
    </View>
  );
}
