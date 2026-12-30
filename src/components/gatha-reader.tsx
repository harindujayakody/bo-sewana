import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import Pause from 'lucide-react-native/icons/pause';
import Play from 'lucide-react-native/icons/play';
import { ScrollView, View } from 'react-native';

import { ART } from '@/data/art';
import type { Gatha } from '@/data/gathas';
import { gathaTrack } from '@/data/kavi-bana';
import { play, togglePlay, usePlayer } from '@/lib/player';
import { sized, useTextSize } from '@/lib/text-size';
import { useColors } from '@/lib/theme';

import { ShareButton } from './share-button';
import { TextSizeBar } from './text-size-bar';
import { Button } from './ui/button';
import { Text } from './ui/text';

export function GathaReader({ gatha }: { gatha: Gatha }) {
  const size = useTextSize();
  const colors = useColors();
  const current = usePlayer((state) => state.track?.id === gatha.id);
  const playing = usePlayer((state) => state.playing);
  const active = current && playing;
  const Icon = active ? Pause : Play;
  const art = ART[gatha.id];

  return (
    <View className="flex-1">
      <Stack.Screen
        options={{
          headerRight: () => <ShareButton title={gatha.title} path={`gatha/${gatha.id}`} />,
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

      <TextSizeBar size={size}>
        <Button onPress={() => (current ? togglePlay() : play(gathaTrack(gatha)))}>
          <Icon
            size={22}
            color={colors['primary-foreground']}
            fill={colors['primary-foreground']}
          />
          <Text>{active ? 'නවත්වන්න' : 'අසන්න'}</Text>
        </Button>
      </TextSizeBar>
    </View>
  );
}
