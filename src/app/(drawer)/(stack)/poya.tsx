import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AdCard } from '@/components/ad-card';
import { ReminderSwitch } from '@/components/reminder-switch';
import { Text } from '@/components/ui/text';
import { poyaArt } from '@/data/poya-art';
import { daysUntil, formatPoyaDate, upcomingPoya } from '@/lib/poya';
import { useToday } from '@/lib/use-today';

export default function PoyaScreen() {
  const today = useToday();
  const [next, ...later] = upcomingPoya(today);

  if (!next) {
    return (
      <View className="px-6 pt-6">
        <Text>අලුත් වසරේ පෝය දින සඳහා යෙදුම යාවත්කාලීන කරන්න.</Text>
      </View>
    );
  }

  const art = poyaArt(next);
  const days = daysUntil(next.date, today);
  return (
    <ScrollView contentContainerClassName="px-4 pb-6 pt-2">
      <View
        className="justify-end overflow-hidden rounded-3xl"
        style={{ minHeight: 390, backgroundColor: art.color }}>
        <Image
          source={art.image}
          // Clears the last Poya's picture at once when the day changes.
          recyclingKey={next.date}
          contentFit="cover"
          contentPosition="bottom"
          style={StyleSheet.absoluteFill}
        />
        <View className="px-6 pb-6">
          <Text variant="display" style={{ color: '#FFFFFF' }}>
            {next.name} පෝය
          </Text>
          <Text style={{ color: '#FFFFFF' }}>{formatPoyaDate(next.date)}</Text>
          <Text variant="display" className="mt-2" style={{ color: art.tint }}>
            {days === 0 ? 'අද පෝය දිනයයි' : days === 1 ? 'හෙට' : `තව දින ${days}`}
          </Text>
        </View>
      </View>

      <View className="px-2 pt-2">
        <ReminderSwitch reminder="poya" />
      </View>

      {later.length > 0 && (
        <View className="px-2 pt-6">
          <Text variant="title" accessibilityRole="header">
            ඉදිරි පෝය දින
          </Text>
          {later.map((poya, index) => (
            <View
              key={poya.date}
              accessible
              className={`min-h-20 flex-row items-center gap-4 py-3 ${index > 0 ? 'border-t border-border' : ''}`}>
              <Image
                source={poyaArt(poya).image}
                contentFit="cover"
                contentPosition="top"
                style={{
                  width: 104,
                  height: 68,
                  borderRadius: 14,
                  backgroundColor: poyaArt(poya).color,
                }}
              />
              <View className="flex-1">
                <Text className="font-sans-semibold">{poya.name} පෝය</Text>
                <Text variant="label" className="text-muted-foreground">
                  {formatPoyaDate(poya.date)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}
      <AdCard />
    </ScrollView>
  );
}
