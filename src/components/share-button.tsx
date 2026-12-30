import Share2 from 'lucide-react-native/icons/share-2';
import { Pressable } from 'react-native';

import { share } from '@/lib/share';
import { useColors } from '@/lib/theme';

/** Sits at the right of the header on every page that can be shared. */
export function ShareButton({ title, path }: { title: string; path: string }) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title} බෙදාගන්න`}
      onPress={() => share(title, path)}
      className="h-12 w-12 items-center justify-center rounded-full bg-secondary active:opacity-60">
      <Share2 size={22} color={colors.primary} />
    </Pressable>
  );
}
