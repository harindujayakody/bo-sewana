import type { Href } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import CalendarDays from 'lucide-react-native/icons/calendar-days';
import Flower2 from 'lucide-react-native/icons/flower-2';
import Headphones from 'lucide-react-native/icons/headphones';
import ImageIcon from 'lucide-react-native/icons/image';
import MapPin from 'lucide-react-native/icons/map-pin';

export type Section = { href: Href; label: string; hint: string; icon: LucideIcon };

export const SECTIONS: Section[] = [
  { href: '/gathas', label: 'ගාථා', hint: 'මල්, පහන් සහ සුවඳ දුම් පූජා', icon: Flower2 },
  { href: '/kavi-bana', label: 'කවි බණ', hint: 'සවන් දෙන්න, කියවන්න', icon: Headphones },
  { href: '/poya', label: 'පෝය දින', hint: 'ඊළඟ පෝය දිනය බලන්න', icon: CalendarDays },
  { href: '/places', label: 'පූජනීය ස්ථාන', hint: 'ශ්‍රී ලංකා සිතියමෙන් බලන්න', icon: MapPin },
  { href: '/wallpapers', label: 'බිතුපත්', hint: 'දුරකථන තිරයට පින්තූර', icon: ImageIcon },
];
