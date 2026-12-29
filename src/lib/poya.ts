import { POYA_DAYS, type Poya } from '../data/poya.ts';

const MONTHS =
  'ජනවාරි පෙබරවාරි මාර්තු අප්‍රේල් මැයි ජූනි ජූලි අගෝස්තු සැප්තැම්බර් ඔක්තෝබර් නොවැම්බර් දෙසැම්බර්'.split(' ');
const WEEKDAYS = 'ඉරිදා සඳුදා අඟහරුවාදා බදාදා බ්‍රහස්පතින්දා සිකුරාදා සෙනසුරාදා'.split(' ');

const parts = (date: string) => date.split('-').map(Number) as [number, number, number];

/** Whole days from today until the date, on the phone's calendar. 0 means today. */
export function daysUntil(date: string, now: Date) {
  const [year, month, day] = parts(date);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return (Date.UTC(year, month - 1, day) - today) / 86_400_000;
}

/** Today's Poya, if it is one, and those still to come. */
export function upcomingPoya(now: Date): Poya[] {
  return POYA_DAYS.filter((poya) => daysUntil(poya.date, now) >= 0);
}

/** "ජනවාරි 22, සිකුරාදා" */
export function formatPoyaDate(date: string) {
  const [year, month, day] = parts(date);
  return formatDay(new Date(year, month - 1, day));
}

export function formatDay(day: Date) {
  return `${MONTHS[day.getMonth()]} ${day.getDate()}, ${WEEKDAYS[day.getDay()]}`;
}

/** Six in the evening of the day before. */
export function reminderTime(date: string) {
  const [year, month, day] = parts(date);
  return new Date(year, month - 1, day - 1, 18);
}
