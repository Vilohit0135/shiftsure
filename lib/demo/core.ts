// Shared building blocks for the example data: platforms, areas, the fixed
// "now" the example is set at, a seeded random generator and formatting.
// Everything is deterministic so every visitor sees the same example.

export type PlatformId = "uber" | "lyft" | "doordash" | "instacart";
export type WorkKind = "rides" | "delivery" | "grocery";

export const PLATFORMS: Record<
  PlatformId,
  { id: PlatformId; name: string; kind: WorkKind; work: string; since: string }
> = {
  uber: { id: "uber", name: "Uber", kind: "rides", work: "Rides", since: "March 2022" },
  lyft: { id: "lyft", name: "Lyft", kind: "rides", work: "Rides", since: "June 2023" },
  doordash: {
    id: "doordash",
    name: "DoorDash",
    kind: "delivery",
    work: "Food delivery",
    since: "August 2021",
  },
  instacart: {
    id: "instacart",
    name: "Instacart",
    kind: "grocery",
    work: "Grocery shopping and delivery",
    since: "February 2024",
  },
};

export const PLATFORM_IDS: PlatformId[] = ["uber", "lyft", "doordash", "instacart"];

/** Apps a worker can add in screenshot-only mode. */
export const EXTRA_APPS = ["Grubhub", "Gopuff", "Shipt", "Amazon Flex", "Spark"];

export type AreaId =
  | "downtown"
  | "caphill"
  | "slu"
  | "ballard"
  | "fremont"
  | "udistrict"
  | "queenanne"
  | "beaconhill"
  | "westseattle"
  | "airport";

export const AREAS: { id: AreaId; name: string }[] = [
  { id: "downtown", name: "Downtown" },
  { id: "caphill", name: "Capitol Hill" },
  { id: "slu", name: "South Lake Union" },
  { id: "ballard", name: "Ballard" },
  { id: "fremont", name: "Fremont" },
  { id: "udistrict", name: "University District" },
  { id: "queenanne", name: "Queen Anne" },
  { id: "beaconhill", name: "Beacon Hill" },
  { id: "westseattle", name: "West Seattle" },
  { id: "airport", name: "Sea-Tac Airport" },
];

export const areaName = (id: AreaId) => AREAS.find((a) => a.id === id)!.name;

export const WORKER = {
  name: "Sam",
  city: "Seattle",
  state: "WA",
};

/** The example is frozen at Thursday, December 10, 2026, 5:30 PM in Seattle. */
export const DEMO_NOW = { dow: 4, hour: 17, minute: 30 };
const BASE_UTC = Date.UTC(2026, 11, 10);
const DAY_MS = 86_400_000;

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Seeded generator (mulberry32). */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Calendar date for a number of days before the example's "today". */
export function dateFor(daysAgo: number) {
  const d = new Date(BASE_UTC - daysAgo * DAY_MS);
  return { month: d.getUTCMonth(), day: d.getUTCDate(), dow: d.getUTCDay(), year: d.getUTCFullYear() };
}

const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "March 10, 2027". Negative values are days after the example's today. */
export function longDate(daysAgo: number) {
  const d = dateFor(daysAgo);
  return `${MONTHS_LONG[d.month]} ${d.day}, ${d.year}`;
}

export function shortDate(daysAgo: number) {
  const d = dateFor(daysAgo);
  return `${MONTHS[d.month]} ${d.day}`;
}

/** "Today", "Yesterday", "Monday" (within the week) or "Nov 28". */
export function dayLabel(daysAgo: number) {
  if (daysAgo === 0) return "Today";
  if (daysAgo === 1) return "Yesterday";
  if (daysAgo < 7) return DAY_NAMES[dateFor(daysAgo).dow];
  return shortDate(daysAgo);
}

export function hourLabel(h: number) {
  const hh = ((h % 24) + 24) % 24;
  if (hh === 0) return "12 AM";
  if (hh === 12) return "12 PM";
  return hh < 12 ? `${hh} AM` : `${hh - 12} PM`;
}

export function timeLabel(h: number, m: number) {
  const hh = ((h % 24) + 24) % 24;
  const suffix = hh < 12 ? "AM" : "PM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
export const cents = (n: number) => `$${n.toFixed(2)}`;
