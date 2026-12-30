import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { ART } from '@/data/art';
import { type Book, bookPages } from '@/data/books';
import { sized, useTextSize } from '@/lib/text-size';
import { useColors } from '@/lib/theme';

import { BoLeaf } from './logo';
import { PageTurn } from './page-turn';
import { ShareButton } from './share-button';
import { Button } from './ui/button';
import { Text } from './ui/text';

export function BookReader({ book }: { book: Book }) {
  const size = useTextSize();
  const colors = useColors();
  const { height } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const pages = bookPages(book);
  const open = pages[index];
  const art = ART[book.id];

  function renderPage(number: number) {
    const page = pages[number];
    if (page.kind === 'cover') {
      return (
        <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-2">
          <View
            className="justify-end overflow-hidden rounded-3xl"
            style={{
              backgroundColor: art.color,
              minHeight: height < 700 ? 200 : 280,
            }}>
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
          <Contents
            items={pages.flatMap((item, at) => {
              if (item.kind === 'chapter') return [{ title: item.chapter.title, at }];
              return item.kind === 'gatha' && book.chapters.length === 1
                ? [{ title: item.gatha.title, at }]
                : [];
            })}
            onOpen={setIndex}
          />
        </ScrollView>
      );
    }
    if (page.kind === 'chapter') {
      return (
        <ScrollView contentContainerClassName="gap-6 px-4 pb-6 pt-8">
          <View className="items-center gap-4 px-4">
            <BoLeaf height={72} color={colors.primary} />
            <Text variant="display" accessibilityRole="header" className="text-center">
              {page.chapter.title}
            </Text>
          </View>
          <Contents
            items={page.chapter.gathas.map(({ title }, step) => ({
              title,
              at: number + 1 + step,
            }))}
            onOpen={setIndex}
          />
        </ScrollView>
      );
    }
    const { title, lines, meaning } = page.gatha;
    return (
      <View className="flex-1">
        <ScrollView className="flex-1" contentContainerClassName="gap-5 px-6 pb-6 pt-4">
          <Text
            accessibilityRole="header"
            className="font-heading"
            style={sized(size.scale, 24, 40)}>
            {title}
          </Text>
          <Text className="font-sans-semibold" style={sized(size.scale, 21, 37)}>
            {lines.join('\n')}
          </Text>
          <View className="h-px bg-border" />
          <Text style={sized(size.scale, 19, 34)}>{meaning}</Text>
        </ScrollView>
        <View className="flex-row justify-between gap-4 px-6 pb-2 pt-1">
          <Text variant="label" numberOfLines={1} className="flex-1 text-muted-foreground">
            {page.chapter.title}
          </Text>
          <Text variant="label" className="text-muted-foreground">
            {number + 1} / {pages.length}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <Stack.Screen
        options={{
          title: book.title,
          headerRight: () => (
            <ShareButton
              title={open.kind === 'gatha' ? open.gatha.title : book.title}
              note={open.kind === 'gatha' ? book.title : book.about}
              verse={open.kind === 'gatha' ? open.gatha.lines : undefined}
              art={art}
              path={`book/${book.id}`}
            />
          ),
        }}
      />
      <PageTurn index={index} count={pages.length} onTurn={setIndex} renderPage={renderPage} />
      <View className="flex-row items-center gap-2 border-t border-border bg-card px-4 py-3">
        <Button
          variant="outline"
          accessibilityLabel="පෙර පිටුව"
          className="px-3"
          disabled={index === 0}
          onPress={() => setIndex(index - 1)}>
          <ChevronLeft size={26} color={colors.foreground} />
        </Button>
        <Button
          variant="outline"
          accessibilityLabel="අකුරු කුඩා කරන්න"
          className="px-3"
          disabled={!size.smaller}
          onPress={size.smaller}>
          <Text className="text-[20px]">අ −</Text>
        </Button>
        <Button
          variant="outline"
          accessibilityLabel="අකුරු විශාල කරන්න"
          className="px-3"
          disabled={!size.larger}
          onPress={size.larger}>
          <Text className="text-[20px]">අ +</Text>
        </Button>
        <Button
          accessibilityLabel="ඊළඟ පිටුව"
          className="flex-1 gap-1 px-3"
          disabled={index === pages.length - 1}
          onPress={() => setIndex(index + 1)}>
          <Text>ඊළඟ</Text>
          <ChevronRight size={24} color={colors['primary-foreground']} />
        </Button>
      </View>
    </View>
  );
}

/** Titles with the page each one is on. Tapping one turns to it. */
function Contents({
  items,
  onOpen,
}: {
  items: { title: string; at: number }[];
  onOpen: (page: number) => void;
}) {
  return (
    <View className="px-2">
      {items.map(({ title, at }) => (
        <Pressable
          key={at}
          accessibilityRole="button"
          onPress={() => onOpen(at)}
          className="min-h-14 flex-row items-center gap-4 border-b border-border py-2 active:opacity-60">
          <Text className="flex-1 font-sans-semibold">{title}</Text>
          <Text className="text-muted-foreground">{at + 1}</Text>
        </Pressable>
      ))}
    </View>
  );
}
