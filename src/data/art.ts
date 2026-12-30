// One picture for every gatha, track and book, and the dark colour at its foot.
export type Art = {
  image: number;
  color: string;
  /** Has its title painted in, so it is shown whole. */
  cover?: boolean;
};

/** Width over height. The others end in a plain dark foot, which is left out. */
export const pictureShape = (art: Art) => (art.cover ? 1 : 1.2);

export const ART: Record<string, Art> = {
  'dhp-2': { image: require('@/assets/art/dhp-2.webp'), color: '#031A20' },
  'dhp-5': { image: require('@/assets/art/dhp-5.webp'), color: '#050B22' },
  'dhp-21': { image: require('@/assets/art/dhp-21.webp'), color: '#2A0510' },
  'dhp-50': { image: require('@/assets/art/dhp-50.webp'), color: '#23180F' },
  'dhp-103': { image: require('@/assets/art/dhp-103.webp'), color: '#23180F' },
  'dhp-160': { image: require('@/assets/art/dhp-160.webp'), color: '#031A20' },
  'dhp-183': { image: require('@/assets/art/dhp-183.webp'), color: '#2A0510' },
  'dhp-204': { image: require('@/assets/art/dhp-204.webp'), color: '#2A1204' },
  'dhp-223': { image: require('@/assets/art/dhp-223.webp'), color: '#140502' },
  'dhp-354': { image: require('@/assets/art/dhp-354.webp'), color: '#2A0510' },
  'book-kisa': { image: require('@/assets/art/book-kisa.webp'), color: '#2A1204' },
  'book-angulimala': { image: require('@/assets/art/book-angulimala.webp'), color: '#032015' },
  'book-patachara': { image: require('@/assets/art/book-patachara.webp'), color: '#050B22' },
  'book-puja': { image: require('@/assets/art/book-puja.webp'), color: '#2A0510' },
  'book-dhammapada': { image: require('@/assets/art/book-dhammapada.webp'), color: '#0D0A33' },
  'pirith-mangala': { image: require('@/assets/art/pirith-mangala.webp'), color: '#231708' },
  'pirith-ratana': { image: require('@/assets/art/pirith-ratana.webp'), color: '#08230A' },
  'pirith-metta': { image: require('@/assets/art/pirith-metta.webp'), color: '#23080C' },
  'pirith-dhajagga': { image: require('@/assets/art/pirith-dhajagga.webp'), color: '#23081E' },
  'pirith-bojjhanga': { image: require('@/assets/art/pirith-bojjhanga.webp'), color: '#1B2308' },
  'pirith-mora': { image: require('@/assets/art/pirith-mora.webp'), color: '#08231D' },
  'pirith-angulimala': { image: require('@/assets/art/pirith-angulimala.webp'), color: '#230809' },
  'pirith-atanatiya': { image: require('@/assets/art/pirith-atanatiya.webp'), color: '#23080B' },
  'pirith-jaya': { image: require('@/assets/art/pirith-jaya.webp'), color: '#23080A' },
  'pirith-thun': { image: require('@/assets/art/pirith-thun.webp'), color: '#160823' },
  'pirith-jinapanjara': {
    image: require('@/assets/art/pirith-jinapanjara.webp'),
    color: '#080D23',
  },
  'pirith-maha-jayamangala': {
    image: require('@/assets/art/pirith-maha-jayamangala.webp'),
    color: '#231008',
  },
  'kavi-yali-wadinna': {
    image: require('@/assets/art/kavi-yali-wadinna.webp'),
    color: '#130A2E',
    cover: true,
  },
  'kavi-yashodhara': {
    image: require('@/assets/art/kavi-yashodhara.webp'),
    color: '#1C0D12',
    cover: true,
  },
  'kavi-saman-deva': {
    image: require('@/assets/art/kavi-saman-deva.webp'),
    color: '#5F4F55',
    cover: true,
  },
  'kavi-siddhartha': {
    image: require('@/assets/art/kavi-siddhartha.webp'),
    color: '#2D4E41',
    cover: true,
  },
  'kavi-budu-hamuduruwane': {
    image: require('@/assets/art/kavi-budu-hamuduruwane.webp'),
    color: '#3A4F21',
    cover: true,
  },
  'kavi-sasaraka-duka': {
    image: require('@/assets/art/kavi-sasaraka-duka.webp'),
    color: '#31384E',
    cover: true,
  },
  'gatha-pansil': {
    image: require('@/assets/art/gatha-pansil.webp'),
    color: '#4E2D0B',
    cover: true,
  },
  'gatha-ithipiso': {
    image: require('@/assets/art/gatha-ithipiso.webp'),
    color: '#3F3A49',
    cover: true,
  },
  'gatha-rathnamali': {
    image: require('@/assets/art/gatha-rathnamali.webp'),
    color: '#3B460C',
    cover: true,
  },
  'gatha-chaththa': {
    image: require('@/assets/art/gatha-chaththa.webp'),
    color: '#174F50',
    cover: true,
  },
};
