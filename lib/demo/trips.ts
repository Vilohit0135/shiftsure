// The example worker's 90 days of trips across four apps, and the insights
// built from them. In the product these trips come from a connected account
// (Argyle gigs) or a personal data download; here they are generated.

import {
  AREAS,
  DEMO_NOW,
  PLATFORMS,
  PLATFORM_IDS,
  dateFor,
  seeded,
  type AreaId,
  type PlatformId,
} from "./core";
import { areaDemand, cityDemand } from "./demand";

export type TripStatus = "completed" | "cancelled" | "unassigned";

export type Trip = {
  id: string;
  platform: PlatformId;
  daysAgo: number;
  dow: number;
  hour: number;
  minute: number;
  area: AreaId;
  dropArea: AreaId;
  pay: number;
  tip: number;
  minutes: number;
  miles: number;
  status: TripStatus;
  waitMinutes?: number;
  /** Why this trip can be disputed, if it can. */
  disputable?: string;
  note?: string;
};

type OnlineHour = { platform: PlatformId; daysAgo: number; dow: number; hour: number; area: AreaId };

// Sam's usual week. Hours past 24 run into the next day.
export const SCHEDULE: Record<number, { start: number; end: number; apps: PlatformId[] }[]> = {
  0: [
    { start: 9, end: 14, apps: ["instacart"] },
    { start: 17, end: 20, apps: ["doordash"] },
  ],
  1: [{ start: 16, end: 22, apps: ["doordash", "uber"] }],
  2: [{ start: 16, end: 22, apps: ["doordash", "lyft"] }],
  3: [],
  4: [{ start: 16, end: 22, apps: ["doordash", "uber"] }],
  5: [
    { start: 17, end: 21, apps: ["doordash", "uber"] },
    { start: 21, end: 26, apps: ["uber", "lyft"] },
  ],
  6: [
    { start: 11, end: 14, apps: ["doordash", "instacart"] },
    { start: 18, end: 25, apps: ["uber", "lyft"] },
  ],
};

const round2 = (n: number) => Math.round(n * 100) / 100;

function pick<T>(items: T[], weights: number[], r: number): T {
  const total = weights.reduce((a, b) => a + b, 0);
  let x = r * total;
  for (let i = 0; i < items.length; i++) {
    x -= weights[i];
    if (x <= 0) return items[i];
  }
  return items[items.length - 1];
}

function generate() {
  const rnd = seeded(20261210);
  const trips: Trip[] = [];
  const online: OnlineHour[] = [];
  let seq = 0;

  for (let start = 89; start >= 0; start--) {
    const startDow = dateFor(start).dow;
    for (const block of SCHEDULE[startDow]) {
      if (rnd() < 0.12) continue; // took this shift off
      for (let h = block.start; h < block.end; h++) {
        const daysAgo = start - Math.floor(h / 24);
        const hour = h % 24;
        const dow = (startDow + Math.floor(h / 24)) % 7;
        if (daysAgo < 0) continue;
        if (daysAgo === 0 && hour >= DEMO_NOW.hour) continue;
        const share = block.apps.length > 1 ? 0.68 : 1;

        for (const platform of block.apps) {
          const kind = PLATFORMS[platform].kind;
          const weights = AREAS.map(
            (a) => areaDemand(kind, a.id, dow, hour) * (a.id === "caphill" ? 1.4 : 1),
          );
          const area = pick(AREAS, weights, rnd()).id;
          online.push({ platform, daysAgo, dow, hour, area });

          const d = Math.min(areaDemand(kind, area, dow, hour), 1.2);
          const base = kind === "rides" ? 2.3 : kind === "delivery" ? 2.5 : 1.1;
          const expected = base * share * (0.35 + 0.75 * d) * (platform === "lyft" ? 0.8 : 1);
          const n = Math.floor(expected + rnd());

          for (let i = 0; i < n; i++) {
            const minute = Math.floor((60 / Math.max(n, 1)) * i + rnd() * (60 / Math.max(n, 1)));
            let miles: number, minutes: number, pay: number, tip: number;
            if (kind === "rides") {
              miles = 2 + rnd() * 9;
              minutes = miles * 2.6 + 5;
              pay = 3 + miles * 1.45 + minutes * 0.42;
              if (d > 0.8) pay *= 1 + rnd() * 0.5;
              if (platform === "lyft") pay *= 1.05;
              tip = rnd() < 0.55 ? 2 + rnd() * 5 : 0;
            } else if (kind === "delivery") {
              miles = 1 + rnd() * 5;
              minutes = 12 + miles * 4;
              pay = 5 + miles * 0.9 + rnd() * 2.5;
              tip = rnd() < 0.85 ? 3 + rnd() * 7 : 0;
            } else {
              miles = 2 + rnd() * 6;
              minutes = 45 + rnd() * 30;
              pay = 12 + rnd() * 10;
              tip = rnd() < 0.9 ? 6 + rnd() * 12 : 0;
            }
            const failRoll = rnd();
            const status: TripStatus =
              kind === "rides" && failRoll < 0.025
                ? "cancelled"
                : kind !== "rides" && failRoll < 0.015
                  ? "unassigned"
                  : "completed";
            const dropArea =
              kind === "rides"
                ? pick(AREAS, AREAS.map((a) => areaDemand("rides", a.id, dow, hour) + 0.2), rnd()).id
                : area;
            trips.push({
              id: `t${++seq}`,
              platform,
              daysAgo,
              dow,
              hour,
              minute: Math.min(minute, 59),
              area,
              dropArea,
              pay: status === "completed" ? round2(pay) : 0,
              tip: status === "completed" ? round2(tip) : 0,
              minutes: Math.round(minutes),
              miles: Math.round(miles * 10) / 10,
              status,
            });
          }
        }
      }
    }
  }

  // Two events worth disputing, placed in the last week.
  trips.push({
    id: `t${++seq}`,
    platform: "lyft",
    daysAgo: 2,
    dow: 2,
    hour: 19,
    minute: 12,
    area: "caphill",
    dropArea: "caphill",
    pay: 0,
    tip: 0,
    minutes: 12,
    miles: 0,
    status: "cancelled",
    waitMinutes: 12,
    disputable:
      "You cancelled after waiting 12 minutes at pickup and the rider never came. Lyft counted it as a driver cancellation.",
    note: "Rider didn't answer two calls. Waited at the pin on Pine St.",
  });
  trips.push({
    id: `t${++seq}`,
    platform: "doordash",
    daysAgo: 3,
    dow: 1,
    hour: 18,
    minute: 40,
    area: "ballard",
    dropArea: "ballard",
    pay: 0,
    tip: 0,
    minutes: 25,
    miles: 0,
    status: "unassigned",
    waitMinutes: 25,
    disputable:
      "You unassigned after a 25-minute wait at the restaurant because the order wasn't ready. It counts against your completion rate.",
    note: "Restaurant said 10 more minutes, twice. Photo of the counter saved.",
  });

  trips.sort((a, b) => b.daysAgo - a.daysAgo || a.hour - b.hour || a.minute - b.minute);
  return { trips, online };
}

const { trips: TRIPS, online: ONLINE } = generate();

export const MIN_HOURS_FOR_PATTERN = 3;

type Slot = { hours: number; earnings: number; trips: number };
const slotKey = (dow: number, hour: number) => `${dow}-${hour}`;

const slotCache = new Map<PlatformId, Map<string, Slot>>();
function slots(platform: PlatformId) {
  const cached = slotCache.get(platform);
  if (cached) return cached;
  const map = new Map<string, Slot>();
  const get = (k: string) => {
    let s = map.get(k);
    if (!s) map.set(k, (s = { hours: 0, earnings: 0, trips: 0 }));
    return s;
  };
  for (const o of ONLINE) if (o.platform === platform) get(slotKey(o.dow, o.hour)).hours += 1;
  for (const t of TRIPS) {
    if (t.platform !== platform) continue;
    const s = get(slotKey(t.dow, t.hour));
    s.earnings += t.pay + t.tip;
    if (t.status === "completed") s.trips += 1;
  }
  slotCache.set(platform, map);
  return map;
}

export type BestTimeCell = { dow: number; hour: number; perHour: number | null; hours: number };

/** Earnings per online hour, by day and hour, from the worker's own trips. */
export function bestTimesGrid(platform: PlatformId): BestTimeCell[] {
  const map = slots(platform);
  const cells: BestTimeCell[] = [];
  for (let dow = 0; dow < 7; dow++)
    for (let hour = 0; hour < 24; hour++) {
      const s = map.get(slotKey(dow, hour));
      const hours = s?.hours ?? 0;
      cells.push({
        dow,
        hour,
        hours,
        perHour: s && hours >= MIN_HOURS_FOR_PATTERN ? s.earnings / hours : null,
      });
    }
  return cells;
}

const TYPICAL_RATE: Record<PlatformId, number> = { uber: 31, lyft: 30, doordash: 24, instacart: 26 };

export type SlotRanking = {
  platform: PlatformId;
  perHour: number;
  basis: "history" | "estimate";
  sampleHours: number;
  bestArea: AreaId;
};

/** Ranks the apps for a run of hours on one day: the worker's own history first, estimates otherwise. */
export function rankForSlot(dow: number, hours: number[]): SlotRanking[] {
  return PLATFORM_IDS.map((platform) => {
    const kind = PLATFORMS[platform].kind;
    const map = slots(platform);
    let h = 0;
    let e = 0;
    for (const hour of hours) {
      const s = map.get(slotKey(dow, hour % 24));
      if (s) {
        h += s.hours;
        e += s.earnings;
      }
    }
    const areaScore = AREAS.map((a) => ({
      area: a.id,
      score: hours.reduce((sum, hour) => sum + areaDemand(kind, a.id, dow, hour % 24), 0),
    }));
    const bestArea = areaScore.sort((a, b) => b.score - a.score)[0].area;
    if (h >= MIN_HOURS_FOR_PATTERN * hours.length) {
      return { platform, perHour: e / h, basis: "history" as const, sampleHours: h, bestArea };
    }
    const demand =
      hours.reduce((sum, hour) => sum + Math.min(cityDemand(kind, dow, hour % 24), 1.2), 0) / hours.length;
    return {
      platform,
      perHour: TYPICAL_RATE[platform] * (0.55 + (0.45 * demand) / 1.2),
      basis: "estimate" as const,
      sampleHours: h,
      bestArea,
    };
  })
    // Your own numbers come first; an estimate never outranks what you've actually earned.
    .sort((a, b) => (a.basis === b.basis ? b.perHour - a.perHour : a.basis === "history" ? -1 : 1));
}

/** The worker's strongest hours across every app. */
export function topSlots(n: number) {
  const all: (BestTimeCell & { platform: PlatformId; perHour: number })[] = [];
  for (const platform of PLATFORM_IDS)
    for (const c of bestTimesGrid(platform))
      if (c.perHour !== null && c.hours >= 4) all.push({ ...c, platform, perHour: c.perHour });
  return all.sort((a, b) => b.perHour - a.perHour).slice(0, n);
}

/** Earnings, hours and trips per app over the last `days` days. */
export function earningsSummary(days: number) {
  return PLATFORM_IDS.map((platform) => {
    const hours = ONLINE.filter((o) => o.platform === platform && o.daysAgo < days).length;
    const ts = TRIPS.filter((t) => t.platform === platform && t.daysAgo < days);
    const earnings = ts.reduce((s, t) => s + t.pay + t.tip, 0);
    return {
      platform,
      hours,
      earnings,
      trips: ts.filter((t) => t.status === "completed").length,
      perHour: hours ? earnings / hours : 0,
    };
  });
}

/** Tenure and trip counts for an appeal letter. */
export function workRecord(platform: PlatformId) {
  const ts = TRIPS.filter((t) => t.platform === platform);
  const completed = ts.filter((t) => t.status === "completed").length;
  return { since: PLATFORMS[platform].since, tripsLast90: completed, tripsAll: ts.length };
}

/** Trips in the last `days` days, newest first. */
export function recentTrips(days: number, platform?: PlatformId): Trip[] {
  return TRIPS.filter((t) => t.daysAgo < days && (!platform || t.platform === platform)).sort(
    (a, b) => a.daysAgo - b.daysAgo || b.hour - a.hour || b.minute - a.minute,
  );
}

export function disputableTrips(): Trip[] {
  return TRIPS.filter((t) => t.disputable).sort((a, b) => a.daysAgo - b.daysAgo);
}

/** Weeks of history in the example (90 days). */
export const WEEKS = 90 / 7;

/** Earnings per online hour for one app at one day and hour, or null without enough trips. */
export function appRate(platform: PlatformId, dow: number, hour: number) {
  const s = slots(platform).get(slotKey(dow, hour % 24));
  return s && s.hours >= MIN_HOURS_FOR_PATTERN ? s.earnings / s.hours : null;
}

/** Average hours a week this app was online at this day and hour. */
export function appHoursPerWeek(platform: PlatformId, dow: number, hour: number) {
  return (slots(platform).get(slotKey(dow, hour % 24))?.hours ?? 0) / WEEKS;
}

export type ClockSlot = { dow: number; hour: number; perHour: number; perWeek: number; apps: PlatformId[] };

/**
 * Earnings per clock hour, all apps together, for every hour of the week the
 * worker has worked at least MIN_HOURS_FOR_PATTERN times.
 */
export function clockSlots(): ClockSlot[] {
  const seen = new Map<string, { days: Set<number>; apps: Set<PlatformId>; dow: number; hour: number }>();
  for (const o of ONLINE) {
    const k = slotKey(o.dow, o.hour);
    let e = seen.get(k);
    if (!e) seen.set(k, (e = { days: new Set(), apps: new Set(), dow: o.dow, hour: o.hour }));
    e.days.add(o.daysAgo);
    e.apps.add(o.platform);
  }
  const earn = new Map<string, number>();
  for (const t of TRIPS) earn.set(slotKey(t.dow, t.hour), (earn.get(slotKey(t.dow, t.hour)) ?? 0) + t.pay + t.tip);
  const out: ClockSlot[] = [];
  for (const [k, e] of seen) {
    if (e.days.size < MIN_HOURS_FOR_PATTERN) continue;
    out.push({
      dow: e.dow,
      hour: e.hour,
      perHour: (earn.get(k) ?? 0) / e.days.size,
      perWeek: e.days.size / WEEKS,
      apps: PLATFORM_IDS.filter((p) => e.apps.has(p)),
    });
  }
  return out;
}

/** Average weekly earnings and clock hours over the 90 days. */
export function weeklyBaseline() {
  const earnings = TRIPS.reduce((s, t) => s + t.pay + t.tip, 0) / WEEKS;
  const clock = new Set(ONLINE.map((o) => `${o.daysAgo}-${o.hour}`)).size / WEEKS;
  return { earnings, hours: clock };
}
