import {
  Camera,
  GeoJSONSource,
  Layer,
  Map,
  Marker,
  type CameraRef,
} from '@maplibre/maplibre-react-native';
import Navigation from 'lucide-react-native/icons/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Linking, Pressable, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { PLACES, type Place } from '@/data/places';
import { reportError } from '@/lib/firebase';
import { mapStyle, TILES_URL } from '@/lib/map-style';
import { useColors } from '@/lib/theme';

const SRI_LANKA: [number, number, number, number] = [79.5, 5.85, 82, 9.9];

const PINS: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: PLACES.map(({ id, at }) => ({
    type: 'Feature',
    properties: { id },
    geometry: { type: 'Point', coordinates: at },
  })),
};

function openDirections({ at: [longitude, latitude] }: Place) {
  Linking.openURL(
    `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
  ).catch(reportError);
}

/** MapLibre does not say when tiles cannot load, so ask the map server, until it answers. */
function useMapOffline() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let open = true;
    async function check() {
      const reached = await fetch(TILES_URL).then(
        (response) => response.ok,
        () => false
      );
      if (!open) return;
      setOffline(!reached);
      if (!reached) timer = setTimeout(check, 5000);
    }
    check();
    return () => {
      open = false;
      clearTimeout(timer);
    };
  }, []);

  return offline;
}

export default function PlacesScreen() {
  const colors = useColors();
  const style = useMemo(() => mapStyle(), []);
  const camera = useRef<CameraRef>(null);
  const [selected, setSelected] = useState<Place | null>(null);
  const offline = useMapOffline();

  function select(place: Place) {
    setSelected(place);
    camera.current?.flyTo({ center: place.at, zoom: 12.5, duration: 1200 });
  }

  function showAll() {
    setSelected(null);
    camera.current?.fitBounds(SRI_LANKA, { duration: 1000 });
  }

  return (
    <View className="flex-1">
      <View className="flex-[5]">
        <Map
          style={{ flex: 1 }}
          mapStyle={style}
          touchPitch={false}
          touchRotate={false}
          attribution={false}
          logo={false}>
          <Camera ref={camera} initialViewState={{ bounds: SRI_LANKA }} minZoom={5} maxZoom={16} />
          <GeoJSONSource
            id="places"
            data={PINS}
            onPress={({ nativeEvent }) => {
              const id = nativeEvent.features[0]?.properties?.id;
              const place = PLACES.find((item) => item.id === id);
              if (place) select(place);
            }}>
            <Layer
              id="pins"
              type="circle"
              paint={{
                'circle-radius': 8,
                'circle-color': colors.accent,
                'circle-stroke-width': 2.5,
                'circle-stroke-color': colors.card,
              }}
            />
          </GeoJSONSource>
          {selected && (
            <Marker lngLat={selected.at} anchor="bottom" offset={[0, -14]}>
              <View className="rounded-lg bg-primary px-3 py-1">
                <Text variant="label" className="text-primary-foreground">
                  {selected.name}
                </Text>
              </View>
            </Marker>
          )}
        </Map>
        {/* The credit the map data asks for, in place of the map's own 21 dp button. */}
        <Pressable
          accessibilityRole="link"
          onPress={() =>
            Linking.openURL('https://www.openstreetmap.org/copyright').catch(reportError)
          }
          className="absolute bottom-0 right-0 min-h-12 justify-end active:opacity-60">
          <Text
            className="bg-card px-2"
            maxFontSizeMultiplier={1.2}
            style={{ fontSize: 12, lineHeight: 20 }}>
            © OpenMapTiles © OpenStreetMap
          </Text>
        </Pressable>
        {offline && (
          <View className="absolute inset-x-4 top-4 rounded-xl bg-card p-4">
            <Text>සිතියම පෙන්වීමට අන්තර්ජාලය අවශ්‍යයි. ස්ථාන ලැයිස්තුව පහතින් බලන්න.</Text>
          </View>
        )}
      </View>

      {selected && (
        <View
          accessibilityLiveRegion="polite"
          className="gap-3 border-t border-border bg-card px-6 py-4">
          <View>
            <Text variant="title">{selected.name}</Text>
            <Text className="text-muted-foreground">{selected.about}</Text>
          </View>
          <View className="flex-row gap-3">
            <Button className="flex-1" onPress={() => openDirections(selected)}>
              <Navigation size={22} color={colors['primary-foreground']} />
              <Text>මඟ පෙන්වන්න</Text>
            </Button>
            <Button variant="outline" onPress={showAll}>
              <Text>සියල්ල</Text>
            </Button>
          </View>
        </View>
      )}

      <FlatList
        className="flex-[4] border-t border-border"
        contentContainerClassName="pb-4"
        data={PLACES}
        keyExtractor={(place) => place.id}
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: item === selected }}
            onPress={() => select(item)}
            className={`mx-4 min-h-20 justify-center px-2 py-3 active:bg-secondary ${
              index > 0 ? 'border-t border-border' : ''
            }`}>
            <Text className={item === selected ? 'font-sans-semibold' : ''}>{item.name}</Text>
            <Text variant="label" className="text-muted-foreground">
              {item.district}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
