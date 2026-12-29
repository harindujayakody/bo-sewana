export type Pirith = {
  title: string;
  /** Whose picture it borrows, until it has its own. */
  art?: string;
  /** Length of its recording in R2. Without one it plays a sample tone. */
  seconds?: number;
};

/** Every pirith once. Categories point here, so one recording serves them all. */
export const PIRITH_LIST = {
  // The main fifteen, in the order they are shown.
  'pirith-mangala': { title: 'මහා මංගල සූත්‍රය', seconds: 303 },
  'pirith-ratana': { title: 'රතන සූත්‍රය', seconds: 630 },
  'pirith-metta': { title: 'කරණීය මෙත්ත සූත්‍රය', seconds: 3395 },
  'pirith-thun': { title: 'තුන් සූත්‍රය', seconds: 856 },
  'pirith-jaya': { title: 'ජය පිරිත', seconds: 294 },
  'pirith-maha-jayamangala': { title: 'මහා ජයමංගල ගාථා', seconds: 324 },
  'pirith-angulimala': { title: 'අංගුලිමාල පිරිත', seconds: 3445 },
  'pirith-mora': { title: 'මෝර පිරිත', seconds: 219 },
  'pirith-dhajagga': { title: 'ධජග්ග පිරිත', seconds: 559 },
  'pirith-atanatiya': { title: 'ආටානාටිය පිරිත', seconds: 6924 },
  'pirith-khandha': { title: 'ඛන්ධ පිරිත' },
  'pirith-vattaka': { title: 'වට්ටක පිරිත', art: 'book-angulimala' },
  'pirith-bojjhanga': { title: 'බොජ්ඣංග පිරිත', seconds: 4415 },
  'pirith-abhisambhidana': { title: 'අභිසම්භිදාන පිරිත', art: 'daham-guna' },
  'pirith-jinapanjara': { title: 'ජිනපඤ්ජර පිරිත', seconds: 425 },

  'pirith-udasana-seth': { title: 'උදෑසන සෙත් පිරිත', art: 'dewa-pin' },
  'pirith-jayamangala': { title: 'ජයමංගල ගාථා', art: 'book-puja' },
  'pirith-atavisi': { title: 'අටවිසි බුද්ධ වන්දනාව', art: 'bodhi' },
  'pirith-sivali': { title: 'සීවලී පිරිත', art: 'ahara' },
  'pirith-suriya': { title: 'සූරිය පිරිත', art: 'dhp-204' },
  'pirith-rathri-seth': { title: 'රාත්‍රී සෙත් පිරිත', art: 'pahan' },
  'pirith-nidi': { title: 'නිදි යහනේ ශ්‍රවණයට පිරිත්', art: 'dhp-5' },
  'pirith-chanda': { title: 'චන්ද පිරිත', art: 'dhp-183' },
  'pirith-sarva-rathrika': { title: 'සර්ව රාත්‍රික පරිත්‍රාණ ධර්ම දේශනාව', art: 'sample-3' },
  'pirith-isigili': { title: 'ඉසිගිලි සූත්‍රය', art: 'dhp-103' },

  'pirith-kassapa': { title: 'මහා කස්සප බොජ්ඣංග සූත්‍රය', art: 'sanga-guna' },
  'pirith-moggallana': { title: 'මහා මොග්ගල්ලාන බොජ්ඣංග සූත්‍රය', art: 'sample-3' },
  'pirith-chunda': { title: 'මහා චුන්ද බොජ්ඣංග සූත්‍රය', art: 'gilanpasa' },
  'pirith-girimananda': { title: 'ගිරිමානන්ද සූත්‍රය', art: 'gilanpasa' },
  'pirith-seth': { title: 'සෙත් පිරිත', art: 'pan' },
  'pirith-ashirvada': { title: 'ආශීර්වාද ගාථා', art: 'mal' },
  'pirith-sabba-roga': { title: 'සබ්බ රෝග විනාසන ගාථා', art: 'suwanda' },

  'pirith-budu-guna': { title: 'නව අරහාදී බුදු ගුණ', art: 'budu-guna' },
  'pirith-sivali-gatha': { title: 'සීවලී ගාථා', art: 'ahara' },
  'pirith-sambuddhe': { title: 'සම්බුද්ධේ ගාථා', art: 'namaskaraya' },
  'pirith-karuniko': { title: 'මහා කාරුණිකෝ නාථෝ ගාථා', art: 'dhp-50' },
  'pirith-sabba-papassa': { title: 'සබ්බ පාපස්ස අකරණං', art: 'dhp-183' },
  'pirith-bhavatu': { title: 'භවතු සබ්බ මංගලං', art: 'mal' },
  'pirith-sabbitiyo': { title: 'සබ්බීතියෝ විවජ්ජන්තු', art: 'nathi-pin' },
  'pirith-yanidha': { title: 'යානීධ භූතානි', art: 'siyalu-sathwa-pin' },
  'pirith-itipiso': { title: 'ඉතිපිසෝ ගාථාව', art: 'budu-guna' },
  'pirith-narasiha': { title: 'නරසීහ ගාථා', art: 'dhp-223' },
  'pirith-dasa-disa': { title: 'දස දිසා පිරිත', art: 'prarthana' },

  'pirith-dhammacakka': { title: 'ධම්මචක්කප්පවත්තන සූත්‍රය', art: 'dhp-354' },
  'pirith-anattalakkhana': { title: 'අනත්තලක්ඛණ සූත්‍රය', art: 'dhp-2' },
  'pirith-adittapariyaya': { title: 'ආදිත්තපරියාය සූත්‍රය', art: 'pahan' },
  'pirith-satipatthana': { title: 'මහා සතිපට්ඨාන සූත්‍රය', art: 'book-dhammapada' },
  'pirith-parabhava': { title: 'පරාභව සූත්‍රය', art: 'dhp-50' },
  'pirith-vasala': { title: 'වසල සූත්‍රය', art: 'dhp-21' },
  'pirith-singalovada': { title: 'සිඟාලෝවාද සූත්‍රය', art: 'nathi-pin' },
  'pirith-mettanisamsa': { title: 'මෙත්තානිසංස සූත්‍රය', art: 'dhp-223' },
  'pirith-maha-samaya': { title: 'මහා සමය සූත්‍රය', art: 'dewa-pin' },
  'pirith-kasibharadvaja': { title: 'කසීභාරද්වාජ සූත්‍රය', art: 'ahara' },
  'pirith-saccavibhanga': { title: 'සච්චවිභංග සූත්‍රය', art: 'daham-guna' },
  'pirith-dasadhamma': { title: 'දසධම්ම සූත්‍රය', art: 'sanga-guna' },
  'pirith-anapanasati': { title: 'ආනාපානසති සූත්‍රය', art: 'suwanda-dum' },
  'pirith-parinibbana': { title: 'මහා පරිනිබ්බාන සූත්‍රය', art: 'chaithya' },
} satisfies Record<string, Pirith>;

export type PirithId = keyof typeof PIRITH_LIST;

export const MAIN_PIRITH = (Object.keys(PIRITH_LIST) as PirithId[]).slice(0, 15);

const list = (names: string) => names.split(' ').map((name) => `pirith-${name}` as PirithId);

// shortcut: categories that depend on length (short, continuous, all-night) wait for real recordings.
export const PIRITH_CATEGORIES = [
  {
    id: 'morning',
    title: 'උදෑසන පිරිත්',
    pirith: list('udasana-seth mora jaya mangala ratana metta jayamangala atavisi sivali suriya'),
  },
  {
    id: 'night',
    title: 'රාත්‍රී පිරිත්',
    pirith: list(
      'rathri-seth nidi thun metta dhajagga atanatiya jinapanjara chanda ratana sarva-rathrika'
    ),
  },
  {
    id: 'protection',
    title: 'ආරක්ෂක පිරිත්',
    pirith: list(
      'mora khandha vattaka dhajagga atanatiya jinapanjara chanda suriya isigili abhisambhidana'
    ),
  },
  {
    id: 'blessings',
    title: 'සෙත් පිරිත්',
    pirith: list(
      'bojjhanga kassapa moggallana chunda girimananda angulimala ratana seth ashirvada sabba-roga'
    ),
  },
  { id: 'mothers', title: 'මව්වරුන් සඳහා', pirith: list('angulimala') },
  { id: 'metta', title: 'මෙත් වැඩීම', pirith: list('metta mettanisamsa') },
  {
    id: 'suttas',
    title: 'සූත්‍ර දේශනා',
    pirith: list(
      'dhammacakka anattalakkhana adittapariyaya satipatthana parabhava vasala singalovada mettanisamsa dhajagga maha-samaya kasibharadvaja saccavibhanga dasadhamma anapanasati parinibbana'
    ),
  },
  {
    id: 'chants',
    title: 'ජයමංගල ගාථා',
    pirith: list(
      'jayamangala maha-jayamangala budu-guna sivali-gatha atavisi sambuddhe karuniko sabba-papassa bhavatu sabbitiyo yanidha itipiso narasiha dasa-disa'
    ),
  },
] as const satisfies readonly { id: string; title: string; pirith: PirithId[] }[];
