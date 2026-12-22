/** Calendar month in "YYYY-MM" format. */
export type YearMonth = `${number}-${number}`;

export interface CareerEntry {
  id: string;
  start: YearMonth;
  /** `null` means the entry is still ongoing. */
  end: YearMonth | null;
}

export const EXPERIENCE: readonly CareerEntry[] = [
  { id: "infocasas", start: "2026-12", end: null },
  { id: "montevideo-comm", start: "2023-01", end: "2026-11" },
];

export const EDUCATION: readonly CareerEntry[] = [
  { id: "analyst", start: "2021-03", end: "2026-01" },
  { id: "engineering", start: "2021-03", end: "2026-12" },
];

export function findEntry(entries: readonly CareerEntry[], id: string): CareerEntry {
  const entry = entries.find((e) => e.id === id);
  if (!entry) throw new Error(`Unknown career entry: ${id}`);
  return entry;
}

/** Start of the professional career: the earliest experience start (derived). */
export const CAREER_START: YearMonth = EXPERIENCE.reduce<YearMonth>(
  (earliest, { start }) => (start < earliest ? start : earliest),
  EXPERIENCE[0].start,
);

function parts(ym: YearMonth): { year: number; month: number } {
  const [year, month] = ym.split("-").map(Number);
  return { year, month };
}

export function yearOf(ym: YearMonth): number {
  return parts(ym).year;
}

/** Whole years elapsed between `start` and `now`, with month precision. */
export function fullYearsSince(start: YearMonth, now: Date): number {
  const { year, month } = parts(start);
  const months = (now.getUTCFullYear() - year) * 12 + (now.getUTCMonth() + 1 - month);
  return Math.max(0, Math.floor(months / 12));
}

/** "Dic 2026" / "Dec 2026" */
export function formatYearMonth(ym: YearMonth, locale: string): string {
  const { year, month } = parts(ym);
  const text = new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(Date.UTC(year, month - 1, 1)))
    .replace(/\./g, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatPeriod(
  start: YearMonth,
  end: YearMonth | null,
  locale: string,
  presentLabel: string,
): string {
  const to = end ? formatYearMonth(end, locale) : presentLabel;
  return `${formatYearMonth(start, locale)} - ${to}`;
}

const WORDS: Record<string, readonly string[]> = {
  es: [
    "cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez",
    "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho",
    "diecinueve", "veinte",
  ],
  en: [
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen",
    "nineteen", "twenty",
  ],
};

/** Words for 1–20 (Spanish uses the adjective form, "un"); digits otherwise. */
export function spellNumber(n: number, locale: string): string {
  const words = WORDS[locale] ?? WORDS.en;
  return n >= 1 && n <= 20 ? words[n] : String(n);
}
