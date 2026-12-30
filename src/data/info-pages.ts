export type InfoSection = { heading?: string; text: string[] };
export type InfoPage = {
  id: 'privacy' | 'ads' | 'terms' | 'data' | 'contact' | 'credits' | 'about';
  title: string;
  sections: InfoSection[];
  /** Added to the public web copy, for Google's reviewers. */
  english?: { title: string; sections: InfoSection[] };
};

export const UPDATED = '2026-12-30';
export const CONTACTS = [
  { label: 'ඊමේල්', value: 'apps@infiax.com', url: 'mailto:apps@infiax.com' },
  { label: 'දුරකථන', value: '+94 70 2000 880', url: 'tel:+94702000880' },
  { label: 'වෙබ් අඩවිය', value: 'infiax.com', url: 'https://infiax.com' },
];

// Shown in the app, and turned into public web pages by `npm run pages`. Keep these true: change
// them whenever the app starts to collect, send or show something new.
export const INFO_PAGES: InfoPage[] = [
  {
    id: 'privacy',
    title: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
    sections: [
      {
        text: [
          'බෝ සෙවන භාවිත කිරීමට ගිණුමක් හෝ මුරපදයක් අවශ්‍ය නැත. ඔබගේ නම, දුරකථන අංකය හෝ ලිපිනය අපි නොඉල්ලමු.',
        ],
      },
      {
        heading: 'දුරකථනයේ පමණක් තබා ගන්නා දේ',
        text: [
          'අකුරු ප්‍රමාණය, සිහිකැඳවීම්, අසා නැවතූ තැන සහ බාගත කළ හඬ පට ඔබගේ දුරකථනයේ පමණක් තැබේ. යෙදුම ඉවත් කළ විට ඒවා මැකේ.',
        ],
      },
      {
        heading: 'Google වෙත යන තොරතුරු',
        text: [
          'Google Analytics: විවෘත කරන පිටු, දුරකථන වර්ගය, දළ ප්‍රදේශය සහ යෙදුමට වෙන් වූ හඳුනාගැනීමේ අංකයක්. යෙදුම වැඩිදියුණු කිරීමට මෙය යොදා ගනිමු.',
          'Firebase Crashlytics: යෙදුමේ දෝෂයක් ඇති වූ විට එහි විස්තර සහ දුරකථන වර්ගය.',
          'Google AdMob: දැන්වීම් පෙන්වීමට දැන්වීම් හඳුනාගැනීමේ අංකය, IP ලිපිනය සහ දැන්වීම් සමඟ කළ ක්‍රියා.',
        ],
      },
      {
        heading: 'සිතියම සහ හඬ පට',
        text: [
          'සිතියම OpenFreeMap වෙතින්ද, හඬ පට GitHub සහ Cloudflare වෙතින්ද ලැබේ. එවිට ඔබගේ IP ලිපිනය එම සේවාවලට පෙනේ. ඔබ සිටින ස්ථානය අපි නොවිමසමු.',
        ],
      },
      {
        heading: 'දරුවන්',
        text: ['මෙම යෙදුම වැඩිහිටියන් සඳහා සාදා ඇත. අවුරුදු 13ට අඩු දරුවන්ගෙන් දැනුවත්ව තොරතුරු එකතු නොකරමු.'],
      },
      {
        heading: 'වෙනස්කම්',
        text: ['මෙම ප්‍රතිපත්තිය වෙනස් වුවහොත්, අලුත් පිටපත මෙහි පළ කරමු.'],
      },
    ],
    english: {
      title: 'Privacy policy',
      sections: [
        {
          text: [
            'Bo Sewana needs no account. We do not ask for your name, phone number, address or precise location.',
          ],
        },
        {
          heading: 'Kept only on your phone',
          text: [
            'Text size, reminders, listening positions and downloaded audio stay on your phone and are removed when you uninstall the app.',
          ],
        },
        {
          heading: 'Sent to Google',
          text: [
            'Google Analytics for Firebase: screens opened, device type, approximate region and an app instance identifier, used to improve the app.',
            'Firebase Crashlytics: crash details and device type, used to fix faults.',
            'Google AdMob: advertising ID, IP address and ad interactions, used to show and measure ads. Where the law requires it, you are asked for consent first.',
            'See how Google uses this data: https://policies.google.com/technologies/partner-sites',
          ],
        },
        {
          heading: 'Map and audio',
          text: [
            'Map images come from OpenFreeMap and audio files from GitHub and Cloudflare. These services see your IP address when they deliver them.',
          ],
        },
        {
          heading: 'Children',
          text: [
            'The app is made for adults. We do not knowingly collect data from children under 13.',
          ],
        },
        {
          heading: 'Your choices',
          text: [
            'You can delete or reset your advertising ID in your phone settings, and uninstall the app to remove the data stored on your phone.',
          ],
        },
      ],
    },
  },
  {
    id: 'ads',
    title: 'දැන්වීම් සහ ඔබේ තේරීම්',
    sections: [
      {
        text: [
          'බෝ සෙවන නොමිලේ දීමට දැන්වීම් උපකාරී වේ. දැන්වීම් සපයන්නේ Google AdMob ආයතනයයි. සෑම දැන්වීමකම “දැන්වීම” යන ලේබලය ඇත.',
          'පිටුවල පහළ තීරුවේ සහ කවි බණ, පිරිත් කාඩ්පත් අතර දැන්වීම් පෙන්වමු. සැකසුම් සහ ප්‍රතිපත්ති පිටුවල දැන්වීම් නැත.',
        ],
      },
      {
        heading: 'ඔබට කළ හැකි දේ',
        text: [
          'කැමති නම්, සැකසුම් පිටුවෙන් කෙටි වීඩියෝ දැන්වීමක් බලා පැය 3ක් දැන්වීම් නැතිව යෙදුම භාවිත කළ හැකිය. එය අනිවාර්ය නොවේ.',
          'දුරකථනයේ සැකසුම් තුළ Google කොටසින් දැන්වීම් හඳුනාගැනීමේ අංකය මැකීමට හෝ අලුත් කිරීමට හැකිය.',
          'යුරෝපය වැනි සමහර ප්‍රදේශවල, දැන්වීම් සඳහා දුන් අවසරය පහත බොත්තමෙන් වෙනස් කළ හැකිය.',
        ],
      },
      {
        heading: 'නුසුදුසු දැන්වීමක් දුටුවොත්',
        text: ['දැන්වීමේ කෙළවරේ ඇති කුඩා සලකුණ ඔබා එය Google වෙත දන්වන්න.'],
      },
    ],
  },
  {
    id: 'terms',
    title: 'භාවිත කොන්දේසි',
    sections: [
      {
        text: [
          'මෙම යෙදුම පෞද්ගලික කියවීම, ඇසීම සහ වන්දනා කටයුතු සඳහා නොමිලේ භාවිත කළ හැකිය.',
          'ගාථා සහ අර්ථ නිවැරදිව ඉදිරිපත් කිරීමට උත්සාහ කරමු. එහෙත් වැරදි තිබිය හැකිය. වැදගත් කටයුතුවලදී භික්ෂූන් වහන්සේ නමකගෙන් විමසන්න.',
          'පෝය දින සහ ගමන් මාර්ග, ගමනක් යාමට පෙර නිල මූලාශ්‍රයකින් තහවුරු කරගන්න.',
          'යෙදුමේ පින්තූර සහ ලිපි වෙළඳ කටයුතු සඳහා අවසර නැතිව පිටපත් නොකරන්න.',
        ],
      },
    ],
    english: {
      title: 'Terms of use',
      sections: [
        {
          text: [
            'The app is free for personal reading, listening and worship.',
            'We try to present the verses and meanings correctly, but mistakes are possible. Please ask a monk about anything important.',
            'Check Poya dates and travel routes with an official source before you travel.',
            'Please do not copy the artwork or text for commercial use without permission.',
          ],
        },
      ],
    },
  },
  {
    id: 'data',
    title: 'දත්ත මැකීම',
    sections: [
      {
        text: ['මෙම යෙදුමේ ගිණුම් නැත. එබැවින් මැකීමට ගිණුමක්ද නැත.'],
      },
      {
        heading: 'දුරකථනයේ ඇති දත්ත',
        text: [
          'යෙදුම ඉවත් කළ විට, දුරකථනයේ තැබූ සියල්ල මැකේ. බාගත කළ හඬ පටයක් පමණක් මැකීමට, එම හඬ පටයේ පිටුවේ “මකන්න” ඔබන්න.',
        ],
      },
      {
        heading: 'Google වෙත ගිය දත්ත',
        text: [
          'දුරකථනයේ දැන්වීම් හඳුනාගැනීමේ අංකය මැකීමෙන්, එය ඔබ හා සම්බන්ධ කිරීම නැවතිය හැකිය. වෙනත් ඉල්ලීමක් සඳහා අප අමතන්න.',
        ],
      },
    ],
    english: {
      title: 'Deleting your data',
      sections: [
        {
          text: [
            'The app has no accounts, so there is no account to delete.',
            'Uninstalling the app removes everything it stored on your phone.',
            'Deleting your advertising ID in the phone settings stops it being linked to you. For any other request, contact us.',
          ],
        },
      ],
    },
  },
  {
    id: 'contact',
    title: 'අප අමතන්න',
    sections: [
      {
        text: [
          'වැරදි අකුරක්, වැරදි අර්ථයක් හෝ යෙදුමේ දෝෂයක් දුටුවොත් අපට කියන්න.',
          'ඊමේල් පණිවිඩයක් එවන්න, නැත්නම් දුරකථනයෙන් අමතන්න.',
        ],
      },
    ],
  },
  {
    id: 'credits',
    title: 'මූලාශ්‍ර සහ ස්තුතිය',
    sections: [
      {
        heading: 'ගාථා',
        text: [
          'පාලි පාඨ සසඳා බැලුවේ නාරද හිමියන්ගේ Mirror of the Dhamma, Sirimangalo සහ Samatha Trust සජ්ඣායනා පොත් සහ SuttaCentral සමඟය. සිංහල අර්ථ අපගේමය.',
        ],
      },
      {
        heading: 'සිතියම',
        text: [
          '© OpenStreetMap දායකයෝ. සිතියම් සේවාව: OpenFreeMap. ස්ථාන තොරතුරු: Wikipedia සහ Wikidata.',
        ],
      },
      {
        heading: 'අකුරු සහ පින්තූර',
        text: [
          'අකුරු: Noto Sans Sinhala සහ Noto Serif Sinhala (SIL Open Font License). ගාථා, හඬ සහ පොත් කාඩ්පත්වල චිත්‍ර මෙම යෙදුම සඳහා ඇඳ ඇත.',
        ],
      },
    ],
  },
  {
    id: 'about',
    title: 'බෝ සෙවන ගැන',
    sections: [
      {
        text: [
          'බෝ සෙවන යනු ගාථා, පිරිත්, කවි බණ, බණ පොත් සහ පෝය දින එකම තැනකින් ලබා දෙන සිංහල බෞද්ධ යෙදුමකි.',
          'ලොකු අකුරු, පැහැදිලි බොත්තම් සහ සරල පිටු සමඟ, ඕනෑම කෙනකුට පහසුවෙන් භාවිත කළ හැකි ලෙස සාදා ඇත.',
          'ඔබට තෙරුවන් සරණයි.',
        ],
      },
    ],
  },
];
