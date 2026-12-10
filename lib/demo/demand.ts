// Historical demand pattern model for the example city.
// In the product this would come from pooled, anonymous Shiftsure trips and
// public trip data; here it is a hand-shaped model so the example looks real.
// It describes typical weeks, never live conditions.

import { AREAS, type AreaId, type WorkKind } from "./core";

function bump(h: number, center: number, width: number) {
  let d = Math.abs(h - center);
  d = Math.min(d, 24 - d);
  return Math.exp(-(d * d) / (2 * width * width));
}

const isWeekday = (dow: number) => dow >= 1 && dow <= 5;

/** City-wide demand for a kind of work at an hour of the week, roughly 0–1.3. */
export function cityDemand(kind: WorkKind, dow: number, h: number): number {
  if (kind === "rides") {
    const nightlife = dow === 5 || dow === 6 ? 0.95 : dow === 4 ? 0.45 : dow === 0 ? 0.2 : 0.15;
    return (
      0.12 +
      (isWeekday(dow) ? 0.55 * bump(h, 8, 1.2) + 0.65 * bump(h, 17.5, 1.6) : 0) +
      0.3 * bump(h, 13, 3) +
      nightlife * bump(h, 23.5, 1.8)
    );
  }
  if (kind === "delivery") {
    const lateNight = dow === 5 || dow === 6 ? 0.35 : 0.12;
    const dinnerBoost = dow === 0 ? 1.15 : dow === 5 || dow === 6 ? 1.05 : 1;
    return 0.08 + 0.6 * bump(h, 12, 1.2) + 0.95 * dinnerBoost * bump(h, 18.5, 1.6) + lateNight * bump(h, 23, 1.5);
  }
  // grocery
  const weekend = dow === 0 || dow === 6 ? 1.3 : 1;
  const open = h < 7 || h > 22 ? 0.1 : 1;
  return (0.08 + 0.7 * weekend * bump(h, 11, 2.5) + 0.5 * bump(h, 17, 2)) * open;
}

const AREA_WEIGHT: Record<WorkKind, Record<AreaId, number>> = {
  rides: {
    downtown: 1,
    caphill: 0.8,
    slu: 0.7,
    ballard: 0.5,
    fremont: 0.4,
    udistrict: 0.6,
    queenanne: 0.4,
    beaconhill: 0.35,
    westseattle: 0.35,
    airport: 0.9,
  },
  delivery: {
    downtown: 0.7,
    caphill: 0.9,
    slu: 0.7,
    ballard: 0.8,
    fremont: 0.6,
    udistrict: 0.9,
    queenanne: 0.6,
    beaconhill: 0.5,
    westseattle: 0.6,
    airport: 0.05,
  },
  grocery: {
    downtown: 0.3,
    caphill: 0.6,
    slu: 0.4,
    ballard: 0.9,
    fremont: 0.6,
    udistrict: 0.5,
    queenanne: 0.8,
    beaconhill: 0.7,
    westseattle: 0.9,
    airport: 0,
  },
};

/** Demand in one area, with time-of-day shifts (commuters, nightlife, lunch crowds). */
export function areaDemand(kind: WorkKind, area: AreaId, dow: number, h: number): number {
  let w = AREA_WEIGHT[kind][area];
  const night = h >= 21 || h < 3;
  // Friday and Saturday evenings, plus the small hours of Saturday and Sunday.
  const weekendNight = (h >= 21 && (dow === 5 || dow === 6)) || (h < 3 && (dow === 6 || dow === 0));
  if (kind === "rides") {
    if ((area === "caphill" || area === "ballard") && weekendNight) w += 0.6;
    if ((area === "downtown" || area === "slu") && isWeekday(dow) && (bump(h, 8, 1.2) > 0.4 || bump(h, 17.5, 1.6) > 0.4)) w += 0.3;
    if (area === "airport") w = 0.75 + 0.35 * bump(h, 7, 1.5) + 0.35 * bump(h, 21, 2);
  }
  if (kind === "delivery") {
    if ((area === "downtown" || area === "slu") && isWeekday(dow) && bump(h, 12, 1.2) > 0.4) w += 0.45;
    if ((area === "downtown" || area === "slu") && !isWeekday(dow)) w -= 0.25;
    if ((area === "caphill" || area === "udistrict") && night) w += 0.3;
  }
  return Math.max(0, w) * cityDemand(kind, dow, h);
}

/** Relative busyness, 0–100, of every area for one kind of work at one hour. */
export function areaLevels(kind: WorkKind, dow: number, h: number) {
  // Scale against the busiest area-hour of the whole week for this kind of work,
  // so "Very busy" means the same thing at every hour.
  const peak = weeklyPeak(kind);
  return AREAS.map((a) => ({
    area: a.id,
    level: Math.round((100 * areaDemand(kind, a.id, dow, h)) / peak),
  }));
}

const peaks = new Map<WorkKind, number>();
function weeklyPeak(kind: WorkKind) {
  const cached = peaks.get(kind);
  if (cached) return cached;
  let max = 0;
  for (let d = 0; d < 7; d++)
    for (let h = 0; h < 24; h++)
      for (const a of AREAS) max = Math.max(max, areaDemand(kind, a.id, d, h));
  peaks.set(kind, max);
  return max;
}

export function levelName(level: number) {
  if (level >= 70) return "Very busy";
  if (level >= 45) return "Busy";
  if (level >= 20) return "Steady";
  return "Quiet";
}
