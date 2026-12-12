import type { Machine } from "@/lib/machines/types";

/** Wochentage wie in src/content/machines.ts geschrieben, 0 = Sonntag (wie Date#getDay). */
const dayNames = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] as const;
const weekdayIndex: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

type Range = { day: number; from: number; to: number };

export type OpeningState =
  | { open: true; until: string }
  | { open: false; next?: { label: string; time: string } }
  | null;

/** „Mo–Sa“, „So“, „Mo, Mi“ → Liste der Tage. Unbekanntes wird ignoriert. */
function parseDays(days: string): number[] {
  return days.split(",").flatMap((part) => {
    const [start, end] = part.trim().split(/\s*[–-]\s*/);
    const a = dayNames.indexOf(start as (typeof dayNames)[number]);
    if (a === -1) return [];
    if (!end) return [a];
    const b = dayNames.indexOf(end as (typeof dayNames)[number]);
    if (b === -1) return [a];
    const result: number[] = [];
    for (let d = a; ; d = (d + 1) % 7) {
      result.push(d);
      if (d === b) break;
    }
    return result;
  });
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + (m || 0);
};

const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

function parseRanges(hours: Machine["openingHours"]): Range[] {
  return hours.flatMap((entry) => {
    const match = entry.hours.match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/);
    if (!match) return []; // z. B. „geschlossen“
    const from = toMinutes(match[1]);
    const to = toMinutes(match[2]);
    return parseDays(entry.days).map((day) => ({ day, from, to }));
  });
}

/** Wochentag und Uhrzeit in Deutschland, unabhängig von der Zeitzone des Geräts. */
function berlinNow(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { day: weekdayIndex[get("weekday")] ?? 0, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

/**
 * Ist das Gebäude des Automaten gerade geöffnet? Liefert `null`, wenn sich die Öffnungszeiten nicht lesen lassen.
 * Geschlossen: nächste Öffnung als „heute“, „morgen“ oder Wochentag.
 */
export function getOpeningState(hours: Machine["openingHours"], now = new Date()): OpeningState {
  const ranges = parseRanges(hours);
  if (ranges.length === 0) return null;
  const { day, minutes } = berlinNow(now);

  const current = ranges.find((range) => range.day === day && minutes >= range.from && minutes < range.to);
  if (current) return { open: true, until: formatTime(current.to) };

  for (let offset = 0; offset < 7; offset++) {
    const d = (day + offset) % 7;
    const next = ranges
      .filter((range) => range.day === d && (offset > 0 || range.from > minutes))
      .sort((a, b) => a.from - b.from)[0];
    if (next) {
      const label = offset === 0 ? "heute" : offset === 1 ? "morgen" : dayNames[d];
      return { open: false, next: { label, time: formatTime(next.from) } };
    }
  }
  return { open: false };
}
