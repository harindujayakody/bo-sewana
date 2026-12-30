import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { ART } from '@/data/art';
import type { Gatha } from '@/data/gathas';
import { sized, useTextSize } from '@/lib/text-size';

import { ShareButton } from './share-button';
import { TextSizeBar } from './text-size-bar';
import { Text } from './ui/text';

export function GathaReader({ gatha }: { gatha: Gatha }) {
  const size = useTextSize();
  const art = ART[gatha.id];

  return (
    <View className="flex-1">
      <Stack.Screen
        options={{
          headerRight: () => (
            <ShareButton
              title={gatha.title}
              verse={gatha.lines}
              art={art}
              path={`gatha/${gatha.id}`}
            />
          ),
        }}
      />
      <ScrollView className="flex-1" contentContainerClassName="gap-7 px-4 pb-10 pt-2">
        <View className="overflow-hidden rounded-3xl" style={{ backgroundColor: art.color }}>
          <Image
            source={art.image}
            contentFit="cover"
            contentPosition={{ top: '22%', left: '50%' }}
            style={{ width: '100%', height: 190 }}
          />
        </View>
        <View className="gap-3 px-2">
          {gatha.lines.map((line, index) =>
            line ? (
              <Text key={index} className="font-sans-semibold" style={sized(size.scale, 24, 42)}>
                {line}
              </Text>
            ) : (
              <View key={index} className="h-6" />
            )
          )}
        </View>
        <View className="gap-2 rounded-2xl bg-secondary p-5">
          <Text variant="title" accessibilityRole="header">
            අර්ථය
          </Text>
          <Text style={sized(size.scale, 19, 33)}>{gatha.meaning}</Text>
          {gatha.source && (
            <Text variant="label" className="pt-2 text-muted-foreground">
              {gatha.source}
            </Text>
          )}
        </View>
      </ScrollView>

      <TextSizeBar size={size} />
    </View>
  );
}
