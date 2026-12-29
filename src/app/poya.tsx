import { Image } from 'expo-image';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ReminderSwitch } from '@/components/reminder-switch';
import { Text } from '@/components/ui/text';
import { ART } from '@/data/art';
import { daysUntil, formatPoyaDate, upcomingPoya } from '@/lib/poya';
import { useToday } from '@/lib/use-today';

export default function PoyaScreen() {
  const today = useToday();
  const { bottom } = useSafeAreaInsets();
  const [next, ...later] = upcomingPoya(today);

  if (!next) {
    return (
      <View className="px-6 pt-6">
        <Text>අලුත් වසරේ පෝය දින සඳහා යෙදුම යාවත්කාලීන කරන්න.</Text>
      </View>
    );
  }

  const art = ART['home-poya'];
  const days = daysUntil(next.date, today);
  return (
    <ScrollView
      contentContainerClassName="px-4 pt-2"
      contentContainerStyle={{ paddingBottom: bottom + 24 }}>
      <View className="overflow-hidden rounded-2xl" style={{ backgroundColor: art.color }}>
        <Image source={art.image} contentFit="cover" style={{ width: '100%', height: 180 }} />
        <View className="px-6 pb-6">
          <Text style={{ color: art.ink }}>{days === 0 ? 'අද පෝය දිනයයි' : 'ඊළඟ පෝය දිනය'}</Text>
          <Text variant="display" style={{ color: art.ink }}>
            {next.name} පෝය
          </Text>
          <Text style={{ color: art.ink }}>{formatPoyaDate(next.date)}</Text>
          {days > 0 && (
            <Text variant="display" className="mt-2" style={{ color: '#FFC21A' }}>
              {days === 1 ? 'හෙට' : `තව දින ${days}`}
            </Text>
          )}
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
              className={`min-h-20 justify-center py-3 ${index > 0 ? 'border-t border-border' : ''}`}>
              <Text className="font-sans-semibold">{poya.name} පෝය</Text>
              <Text className="text-muted-foreground">{formatPoyaDate(poya.date)}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
