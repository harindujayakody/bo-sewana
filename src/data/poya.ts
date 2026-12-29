export type Poya = { date: string; name: string };

// From Gazette Extraordinary 2493/05 (16 June 2026), as repeated by five calendars that agree.
// shortcut: ends in December 2027, add 2028 once its gazette is published (usually mid-year).
export const POYA_DAYS: Poya[] = [
  { date: '2027-01-22', name: 'දුරුතු' },
  { date: '2027-02-20', name: 'නවම්' },
  { date: '2027-03-22', name: 'මැදින්' },
  { date: '2027-04-20', name: 'බක්' },
  { date: '2027-05-19', name: 'වෙසක්' },
  { date: '2027-06-18', name: 'පොසොන්' },
  { date: '2027-07-18', name: 'ඇසළ' },
  { date: '2027-08-16', name: 'නිකිණි' },
  { date: '2027-09-15', name: 'බිනර' },
  { date: '2027-10-15', name: 'වප්' },
  { date: '2027-11-13', name: 'ඉල්' },
  { date: '2027-12-13', name: 'උඳුවප්' },
];

/** Number of a Poya's picture, '01' to '12'. An extra (අධි) Poya has none, and gets '01'. */
export function poyaPicture(name: string) {
  const index = POYA_DAYS.findIndex((poya) => poya.name === name);
  return String(Math.max(index, 0) + 1).padStart(2, '0');
}
