import { router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import Baby from 'lucide-react-native/icons/baby';
import BookOpen from 'lucide-react-native/icons/book-open';
import Flower2 from 'lucide-react-native/icons/flower-2';
import HeartPulse from 'lucide-react-native/icons/heart-pulse';
import MoonStar from 'lucide-react-native/icons/moon-star';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Sunrise from 'lucide-react-native/icons/sunrise';
import { Pressable } from 'react-native';

import { CardGrid, SectionTitle } from '@/components/art-card';
import { TrackGrid } from '@/components/track-grid';
import { Text } from '@/components/ui/text';
import { pirithTracks } from '@/data/kavi-bana';
import { MAIN_PIRITH, PIRITH_CATEGORIES } from '@/data/pirith';
import { useColors } from '@/lib/theme';

const ICONS: Record<(typeof PIRITH_CATEGORIES)[number]['id'], LucideIcon> = {
  morning: Sunrise,
  night: MoonStar,
  protection: ShieldCheck,
  blessings: HeartPulse,
  mothers: Baby,
  metta: Flower2,
  suttas: BookOpen,
  chants: Sparkles,
};

export default function PirithScreen() {
  return (
    <TrackGrid tracks={pirithTracks(MAIN_PIRITH)}>
      <CardGrid>
        {PIRITH_CATEGORIES.map(({ id, title }) => (
          <Category key={id} id={id} title={title} />
        ))}
      </CardGrid>
      <SectionTitle>ප්‍රධාන පිරිත්</SectionTitle>
    </TrackGrid>
  );
}

function Category({ id, title }: { id: keyof typeof ICONS; title: string }) {
  const colors = useColors();
  const Icon = ICONS[id];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.navigate({ pathname: '/pirith/[id]', params: { id } })}
      className="min-h-20 flex-1 flex-row items-center gap-3 rounded-2xl bg-secondary px-4 py-3 active:opacity-60">
      <Icon size={26} color={colors.accent} />
      <Text className="flex-1 font-sans-semibold">{title}</Text>
    </Pressable>
  );
}
