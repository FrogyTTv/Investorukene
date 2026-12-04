// Sample data for the design. Swap for real data later.
export const TODAY = new Date(2026, 11, 4);

export type Heat = number | null;

/** Pseudo-random but stable value per day, -1.1 .. 1.1 (null = future). */
export function dayValue(year: number, dayIndex: number, date: Date): Heat {
  if (date > TODAY) return null;
  const s = Math.sin(dayIndex * 12.9898 + year * 78.233) * 43758.5453;
  return ((s - Math.floor(s)) * 2 - 1) * 1.1;
}

export type Entry = { name: string; cat: string; date: string; type: 'Kjøp' | 'Fast' | 'Sparing' | 'Inntekt'; amount: number };

export const WEEK_LOG: Entry[] = [
  { name: 'Kiwi', cat: 'Mat', date: '04.12.2026', type: 'Kjøp', amount: -64 },
  { name: 'Ruter', cat: 'Transport', date: '03.12.2026', type: 'Kjøp', amount: -40 },
  { name: 'Narvesen', cat: 'Snacks', date: '03.12.2026', type: 'Kjøp', amount: -49 },
  { name: 'Kiwi', cat: 'Mat', date: '02.12.2026', type: 'Kjøp', amount: -112 },
  { name: 'Spotify', cat: 'Abonnement', date: '01.12.2026', type: 'Fast', amount: -59 },
  { name: 'Sparemål: Ny PC', cat: 'Sparing', date: '01.12.2026', type: 'Sparing', amount: -625 },
];

export const MONTH_LOG: Entry[] = [
  ...WEEK_LOG,
  { name: 'Mobilabonnement', cat: 'Abonnement', date: '28.11.2026', type: 'Fast', amount: -249 },
  { name: 'Lønn', cat: 'Inntekt', date: '16.11.2026', type: 'Inntekt', amount: 4200 },
  { name: 'Treningssenter', cat: 'Abonnement', date: '15.11.2026', type: 'Fast', amount: -399 },
  { name: 'Rema 1000', cat: 'Mat', date: '12.11.2026', type: 'Kjøp', amount: -87 },
];

export const WEEK_PLAN: { day: string; spent: number | null }[] = [
  { day: 'Man', spent: 180 },
  { day: 'Tir', spent: 240 },
  { day: 'Ons', spent: 120 },
  { day: 'Tor', spent: 210 },
  { day: 'Fre', spent: 60 },
  { day: 'Lør', spent: null },
  { day: 'Søn', spent: null },
];
export const DAILY_BUDGET = 200;
export const TODAY_INDEX = 4;

export const kr = (n: number) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${Math.abs(n).toLocaleString('nb-NO')} kr`;
