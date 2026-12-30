import type { Href } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import AudioLines from 'lucide-react-native/icons/audio-lines';
import BookOpen from 'lucide-react-native/icons/book-open';
import Flower2 from 'lucide-react-native/icons/flower-2';
import Headphones from 'lucide-react-native/icons/headphones';
import ImageIcon from 'lucide-react-native/icons/image';
import MapPin from 'lucide-react-native/icons/map-pin';

export type Section = { href: Href; label: string; icon: LucideIcon };

export const SECTIONS: Section[] = [
  { href: '/gathas', label: 'ගාථා', icon: Flower2 },
  { href: '/kavi-bana', label: 'කවි බණ', icon: Headphones },
  { href: '/pirith', label: 'පිරිත්', icon: AudioLines },
  { href: '/books', label: 'පොත්', icon: BookOpen },
  { href: '/places', label: 'පූජනීය ස්ථාන', icon: MapPin },
  { href: '/wallpapers', label: 'පින්තූර & බිතුපත්', icon: ImageIcon },
];
