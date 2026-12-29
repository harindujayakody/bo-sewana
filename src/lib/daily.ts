/** Picks one item per local calendar day, cycling through the list in order. */
export function pickDaily<T>(items: readonly T[], date: Date): T {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
  return items[day % items.length];
}
