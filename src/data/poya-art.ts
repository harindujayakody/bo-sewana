import type { Poya } from './poya';

/** `color` is the dark foot of the picture, and `tint` a pale shade of its sky for text on top. */
type PoyaArt = { image: number; color: string; tint: string };

// By name, not date, so the same pictures serve every year.
const POYA_ART: Record<string, PoyaArt> = {
  දුරුතු: { image: require('@/assets/scenes/poya/01.webp'), color: '#000225', tint: '#B6CAED' },
  නවම්: { image: require('@/assets/scenes/poya/02.webp'), color: '#1A0117', tint: '#EDB6D3' },
  මැදින්: { image: require('@/assets/scenes/poya/03.webp'), color: '#001118', tint: '#B5E4ED' },
  බක්: { image: require('@/assets/scenes/poya/04.webp'), color: '#1C011C', tint: '#EDB6C0' },
  වෙසක්: { image: require('@/assets/scenes/poya/05.webp'), color: '#000526', tint: '#ADC4F5' },
  පොසොන්: { image: require('@/assets/scenes/poya/06.webp'), color: '#00161D', tint: '#B3D5EF' },
  ඇසළ: { image: require('@/assets/scenes/poya/07.webp'), color: '#1B0011', tint: '#EDB6CA' },
  නිකිණි: { image: require('@/assets/scenes/poya/08.webp'), color: '#001214', tint: '#B6DAED' },
  බිනර: { image: require('@/assets/scenes/poya/09.webp'), color: '#001313', tint: '#B6EDEA' },
  වප්: { image: require('@/assets/scenes/poya/10.webp'), color: '#190A05', tint: '#EDCFB6' },
  ඉල්: { image: require('@/assets/scenes/poya/11.webp'), color: '#04051E', tint: '#B6B8ED' },
  උඳුවප්: { image: require('@/assets/scenes/poya/12.webp'), color: '#01170A', tint: '#EDE4B6' },
};

/** Falls back to දුරුතු for an extra (අධි) Poya, which has no picture of its own. */
export const poyaArt = (poya?: Poya) => POYA_ART[poya?.name ?? ''] ?? POYA_ART['දුරුතු'];
