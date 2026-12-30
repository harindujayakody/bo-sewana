import { Image } from 'expo-image';
import type { Ref } from 'react';
import { type HostInstance, View } from 'react-native';

import { type Art, pictureShape } from '@/data/art';

import { BoLeaf } from './bo-leaf';
import { Text } from './ui/text';

export type ShareCardContent = {
  title: string;
  note?: string;
  /** Lines of a gatha. They become the main thing on the card. */
  verse?: string[];
  art: Art;
  /** Width over height of the picture, when it is not the usual one. */
  shape?: number;
};

/** Drawn this wide whatever the phone, and only shown smaller, so the sent picture is sharp. */
export const CARD_WIDTH = 400;

/** The picture people receive. The phone's own font setting is left out, so it is always the same. */
export function ShareCard({
  ref,
  title,
  note,
  verse,
  art,
  shape,
  onReady,
}: ShareCardContent & { ref: Ref<HostInstance>; onReady: () => void }) {
  return (
    <View ref={ref} collapsable={false} style={{ width: CARD_WIDTH, backgroundColor: art.color }}>
      <Image
        source={art.image}
        contentFit="cover"
        contentPosition={verse ? { top: '30%', left: '50%' } : 'top'}
        onDisplay={onReady}
        style={{ width: '100%', aspectRatio: verse ? 2 : (shape ?? pictureShape(art)) }}
      />
      <View className="gap-5 px-7 pb-6 pt-5">
        {verse && (
          <Text
            allowFontScaling={false}
            className="text-center font-heading"
            style={{ color: '#FFFFFF', fontSize: 21, lineHeight: 38 }}>
            {verse.join('\n')}
          </Text>
        )}
        <View className={verse ? 'items-center' : undefined}>
          {/* Covers have their title painted in. */}
          {(verse || !art.cover) && (
            <Text
              allowFontScaling={false}
              variant={verse ? 'body' : 'display'}
              style={{ color: '#FFFFFF' }}>
              {title}
            </Text>
          )}
          {note && (
            <Text allowFontScaling={false} style={{ color: '#FFFFFFD9' }}>
              {note}
            </Text>
          )}
        </View>
        <View
          className="flex-row items-center gap-3 border-t pt-4"
          style={{ borderColor: '#FFFFFF40' }}>
          <BoLeaf height={32} color="#FFFFFF" vein={art.color} />
          <Text allowFontScaling={false} variant="title" style={{ color: '#FFFFFF' }}>
            බෝ සෙවන
          </Text>
          <Text
            allowFontScaling={false}
            variant="label"
            className="flex-1 text-right"
            style={{ color: '#FFFFFFD9' }}>
            bosewana.web.app
          </Text>
        </View>
      </View>
    </View>
  );
}
