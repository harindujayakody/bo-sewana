import { router } from 'expo-router';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdBanner } from '@/components/ad-banner';
import { BoLeaf } from '@/components/bo-leaf';
import { MiniPlayer } from '@/components/mini-player';
import { Text } from '@/components/ui/text';
import { usePlayer } from '@/lib/player';
import { SECTIONS } from '@/lib/sections';
import { useColors } from '@/lib/theme';
import { useDailyGatha } from '@/lib/use-daily-gatha';

export default function HomeScreen() {
  const gatha = useDailyGatha();
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const { track } = usePlayer();

  return (
    <View className="flex-1 bg-background" style={{ paddingBottom: bottom }}>
      <ScrollView contentContainerClassName="px-4 pb-6 pt-2">
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate('/gatha')}
          className="overflow-hidden rounded-2xl bg-primary px-6 pb-5 pt-6 active:opacity-90">
          <View className="absolute -right-10 -top-6 opacity-10">
            <BoLeaf height={260} color={colors['primary-foreground']} />
          </View>
          <Text variant="title" className="text-primary-foreground">
            අද දවසේ ගාථාව
          </Text>
          <View className="my-4">
            {gatha.lines.map((line) => (
              <Text key={line} variant="verse" className="text-primary-foreground">
                {line}
              </Text>
            ))}
          </View>
          <View className="min-h-14 flex-row items-center justify-center gap-2 rounded-xl bg-primary-foreground px-5">
            <Text className="font-sans-semibold" style={{ color: colors.primary }}>
              අර්ථය කියවන්න
            </Text>
          </View>
        </Pressable>

        <View className="mt-4">
          {SECTIONS.map(({ href, icon: Icon, label, hint }, index) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              onPress={() => router.navigate(href)}
              className={`min-h-24 flex-row items-center gap-5 px-3 py-3 active:bg-secondary ${
                index > 0 ? 'border-t border-border' : ''
              }`}>
              <Icon size={34} strokeWidth={1.75} color={colors.accent} />
              <View className="flex-1">
                <Text variant="title">{label}</Text>
                <Text variant="label" className="text-muted-foreground">
                  {hint}
                </Text>
              </View>
              <ChevronRight size={24} color={colors['muted-foreground']} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
      {/* Never both: an ad beside the play button invites accidental taps. */}
      {track ? <MiniPlayer /> : <AdBanner />}
    </View>
  );
}
