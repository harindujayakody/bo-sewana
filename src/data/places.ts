export type Place = {
  id: string;
  name: string;
  district: string;
  about: string;
  /** Longitude, latitude. */
  at: [number, number];
};

// Positions checked against OpenStreetMap and Wikipedia. Descriptions are our own.
export const PLACES: Place[] = [
  { id: 'jaya-sri-maha-bodhi', name: 'ජය ශ්‍රී මහා බෝධිය', district: 'අනුරාධපුරය', about: 'සඟමිත්තා තෙරණිය වැඩමවූ දක්ෂිණ ශාඛාව රෝපණය කළ ස්ථානය.', at: [80.3972, 8.3447] },
  { id: 'ruwanweliseya', name: 'රුවන්වැලි මහා සෑය', district: 'අනුරාධපුරය', about: 'දුටුගැමුණු රජු ආරම්භ කළ මහා ස්තූපය.', at: [80.3964, 8.35] },
  { id: 'thuparamaya', name: 'ථූපාරාමය', district: 'අනුරාධපුරය', about: 'දෙවනපෑතිස් රජු දවස ඉදි වූ ලංකාවේ පැරණිම ස්තූපය ලෙස සැලකේ.', at: [80.3965, 8.3554] },
  { id: 'jetavanaramaya', name: 'ජේතවනාරාමය', district: 'අනුරාධපුරය', about: 'මහසෙන් රජු ආරම්භ කළ විශාල ගඩොල් ස්තූපය.', at: [80.4037, 8.3516] },
  { id: 'abhayagiriya', name: 'අභයගිරි විහාරය', district: 'අනුරාධපුරය', about: 'වළගම්බා රජු ඉදි කළ පැරණි මහා විහාරයකි.', at: [80.3953, 8.371] },
  { id: 'mirisawetiya', name: 'මිරිසවැටිය', district: 'අනුරාධපුරය', about: 'දුටුගැමුණු රජු ඉදි කළ ස්තූපයකි.', at: [80.3891, 8.345] },
  { id: 'mihintale', name: 'මිහින්තලය', district: 'අනුරාධපුරය', about: 'මිහිඳු මහරහතන් වහන්සේ දෙවනපෑතිස් රජු හමු වූ ස්ථානය.', at: [80.5171, 8.3513] },
  { id: 'avukana', name: 'අවුකන බුදු පිළිමය', district: 'අනුරාධපුරය', about: 'ගලින් නෙළූ උස හිටි බුදු පිළිමය.', at: [80.5128, 8.0109] },
  { id: 'dalada-maligawa', name: 'ශ්‍රී දළදා මාළිගාව', district: 'මහනුවර', about: 'වම් දළදා වහන්සේ වැඩ සිටින ස්ථානය.', at: [80.6413, 7.2936] },
  { id: 'lankatilaka', name: 'ලංකාතිලක විහාරය', district: 'මහනුවර', about: 'ගම්පොළ යුගයේ ඉදි වූ පැරණි විහාරයකි.', at: [80.565, 7.2339] },
  { id: 'gadaladeniya', name: 'ගඩලාදෙණිය විහාරය', district: 'මහනුවර', about: 'ගම්පොළ යුගයේ ගලින් කළ විහාරයකි.', at: [80.5561, 7.2573] },
  { id: 'dambulla', name: 'දඹුල්ල රජ මහා විහාරය', district: 'මාතලේ', about: 'බිතුසිතුවම් සහ බුදු පිළිම සහිත ලෙන් විහාරය.', at: [80.6484, 7.8566] },
  { id: 'aluviharaya', name: 'අළුවිහාරය', district: 'මාතලේ', about: 'ත්‍රිපිටකය ග්‍රන්ථාරූඪ කළ ස්ථානය.', at: [80.6219, 7.4977] },
  { id: 'gal-viharaya', name: 'ගල් විහාරය', district: 'පොළොන්නරුව', about: 'පරාක්‍රමබාහු රජු දවස ගලින් නෙළූ බුදු පිළිම.', at: [81.0049, 7.9661] },
  { id: 'somawathiya', name: 'සෝමාවතිය', district: 'පොළොන්නරුව', about: 'මහවැලි ගඟ අසබඩ පිහිටි පැරණි ස්තූපයකි.', at: [81.1689, 8.1209] },
  { id: 'kelaniya', name: 'කැලණිය රජ මහා විහාරය', district: 'ගම්පහ', about: 'බුදුරජාණන් වහන්සේ වැඩම කළ ස්ථානයක් ලෙස සැලකේ.', at: [79.9185, 6.9531] },
  { id: 'gangaramaya', name: 'ගංගාරාමය', district: 'කොළඹ', about: 'බේරේ වැව අසල පිහිටි විහාරය.', at: [79.8567, 6.9166] },
  { id: 'kande-viharaya', name: 'කන්දේ විහාරය', district: 'කළුතර', about: 'උස හිඳි බුදු පිළිමයක් සහිත කන්දක් මත පිහිටි විහාරය.', at: [80.0002, 6.449] },
  { id: 'sri-padaya', name: 'ශ්‍රී පාදය', district: 'රත්නපුරය', about: 'ශ්‍රී පාද ලාංඡනය වන්දනා කරන කන්ද.', at: [80.4994, 6.8094] },
  { id: 'ridi-viharaya', name: 'රිදී විහාරය', district: 'කුරුණෑගල', about: 'රුවන්වැලි සෑයට රිදී ලැබුණු ස්ථානය ලෙස සැලකේ.', at: [80.4914, 7.5367] },
  { id: 'mahiyanganaya', name: 'මහියංගනය', district: 'බදුල්ල', about: 'බුදුරජාණන් වහන්සේ මුලින්ම වැඩම කළ ස්ථානය ලෙස සැලකේ.', at: [80.991, 7.3208] },
  { id: 'muthiyanganaya', name: 'මුතියංගනය', district: 'බදුල්ල', about: 'සොළොස්මස්ථානයෙන් එකකි.', at: [81.0612, 6.9841] },
  { id: 'buduruwagala', name: 'බුදුරුවගල', district: 'මොණරාගලය', about: 'ගල් පර්වතයේ නෙළූ විශාල පිළිම සහිත ස්ථානය.', at: [81.0784, 6.687] },
  { id: 'kiri-vehera', name: 'කතරගම කිරි වෙහෙර', district: 'මොණරාගලය', about: 'සොළොස්මස්ථානයෙන් එකකි.', at: [81.3324, 6.424] },
  { id: 'tissamaharamaya', name: 'තිස්සමහාරාමය', district: 'හම්බන්තොට', about: 'කාවන්තිස්ස රජු ඉදි කළ ස්තූපය.', at: [81.2915, 6.2798] },
  { id: 'sithulpawwa', name: 'සිතුල්පව්ව', district: 'හම්බන්තොට', about: 'පැරණි ලෙන් ආරාම සහිත ස්ථානය.', at: [81.4506, 6.3876] },
  { id: 'mulkirigala', name: 'මුල්කිරිගල විහාරය', district: 'හම්බන්තොට', about: 'පර්වතයක් මත පිහිටි ලෙන් විහාරය.', at: [80.7364, 6.123] },
  { id: 'deegawapiya', name: 'දීඝවාපිය', district: 'අම්පාර', about: 'සොළොස්මස්ථානයෙන් එකකි.', at: [81.7861, 7.2844] },
  { id: 'seruwila', name: 'සේරුවිල මංගල මහා සෑය', district: 'ත්‍රිකුණාමලය', about: 'කාවන්තිස්ස රජු ඉදි කළ ස්තූපය.', at: [81.32, 8.3707] },
  { id: 'nagadeepaya', name: 'නාගදීපය', district: 'යාපනය', about: 'බුදුරජාණන් වහන්සේ දෙවන වර වැඩම කළ ස්ථානය ලෙස සැලකේ.', at: [79.7741, 9.6127] },
];
