// The weekly income plan: same number of hours, rearranged using the worker's
// own trip history. Every figure traces back to their trips; where a figure is
// borrowed from similar hours, the plan says so.

import { DAY_NAMES, PLATFORMS, hourLabel, type PlatformId } from "./core";
import { METRICS, gapToLine } from "./standing";
import {
  SCHEDULE,
  appHoursPerWeek,
  appRate,
  clockSlots,
  weeklyBaseline,
  type ClockSlot,
} from "./trips";

export type PlanStep = {
  kind: "switch" | "move" | "keep" | "protect";
  title: string;
  detail: string;
  basis: string;
  /** Extra earnings a week, or null for steps that protect rather than add. */
  gain: number | null;
};

export type Block = { start: number; end: number; apps: PlatformId[]; changed?: boolean };

const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const span = (h: number[]) => `${hourLabel(h[0])} to ${hourLabel(h[h.length - 1] + 1)}`;
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

// The example's planner checks one swap: Tuesday's rides app. A full planner
// would test every block against every app the worker runs.
const SWAP = { dow: 2, hours: range(16, 22), from: "lyft" as PlatformId, to: "uber" as PlatformId, compareDays: [1, 4] };

// Sam's free evening, and the evenings it most resembles.
const ADD = { dow: 3, hours: [17, 18, 19], apps: ["doordash", "uber"] as PlatformId[], like: [1, 4] };

function switchStep() {
  const rows = SWAP.hours
    .map((h) => {
      const from = appRate(SWAP.from, SWAP.dow, h);
      const others = SWAP.compareDays.map((d) => appRate(SWAP.to, d, h)).filter((v): v is number => v !== null);
      return from !== null && others.length ? { h, from, to: avg(others), perWeek: appHoursPerWeek(SWAP.from, SWAP.dow, h) } : null;
    })
    .filter((r) => r !== null);
  const gain = rows.reduce((s, r) => s + (r.to - r.from) * r.perWeek, 0);
  if (!rows.length || gain < 1) return null;
  const step: PlanStep = {
    kind: "switch",
    title: `Run ${PLATFORMS[SWAP.to].name} instead of ${PLATFORMS[SWAP.from].name} on ${DAY_NAMES[SWAP.dow]} evenings`,
    detail: `${PLATFORMS[SWAP.from].name} has paid you about $${Math.round(avg(rows.map((r) => r.from)))} an hour on ${DAY_NAMES[SWAP.dow]}s ${span(SWAP.hours)}. ${PLATFORMS[SWAP.to].name} has paid you about $${Math.round(avg(rows.map((r) => r.to)))} an hour at the same times on Mondays and Thursdays.`,
    basis: `${PLATFORMS[SWAP.to].name} figure borrowed from your Monday and Thursday trips`,
    gain,
  };
  return step;
}

function moveStep(slots: ClockSlot[]) {
  const like = (h: number) => avg(slots.filter((s) => ADD.like.includes(s.dow) && s.hour === h).map((s) => s.perHour));
  const targets = ADD.hours.map((h) => ({ h, est: like(h) })).filter((t) => !Number.isNaN(t.est));
  const weakest = [...slots]
    .filter((s) => s.dow !== ADD.dow && !(s.dow === SWAP.dow && SWAP.hours.includes(s.hour)))
    .sort((a, b) => a.perHour - b.perHour)
    .slice(0, targets.length);
  const gain = weakest.reduce((sum, w, i) => sum + (targets[i].est - w.perHour) * w.perWeek, 0);
  if (targets.length < ADD.hours.length || gain < 1) return null;
  const step: PlanStep = {
    kind: "move",
    title: `Move your ${weakest.length} weakest hours to ${DAY_NAMES[ADD.dow]} ${span(ADD.hours)}`,
    detail: `${weakest
      .map((w) => `${DAY_NAMES[w.dow]} ${hourLabel(w.hour)} ($${Math.round(w.perHour)} an hour)`)
      .join(", ")} are your lowest-paying hours. ${DAY_NAMES[ADD.dow]} evenings with ${ADD.apps
      .map((p) => PLATFORMS[p].name)
      .join(" and ")} should pay like your Mondays and Thursdays: about $${Math.round(avg(targets.map((t) => t.est)))} an hour.`,
    basis: `${DAY_NAMES[ADD.dow]} figure borrowed from your Monday and Thursday evenings`,
    gain,
  };
  return { step, weakest };
}

/** "Friday 11 PM", and "Friday night 12 AM" for the small hours, which belong to the night before. */
const clockName = (b: { dow: number; hour: number }) =>
  b.hour < 6 ? `${DAY_NAMES[(b.dow + 6) % 7]} night ${hourLabel(b.hour)}` : `${DAY_NAMES[b.dow]} ${hourLabel(b.hour)}`;

function keepStep(slots: ClockSlot[], averagePerHour: number): PlanStep {
  const best = [...slots].sort((a, b) => b.perHour - a.perHour).slice(0, 3);
  const apps = [...new Set(best.flatMap((b) => b.apps))].map((p) => PLATFORMS[p].name).join(" and ");
  const times = (r: number) => (r >= 1.9 ? "about twice" : `about ${r.toFixed(1)} times`);
  return {
    kind: "keep",
    title: "Keep your strongest hours",
    detail: `${best.map(clockName).join(", ")} with ${apps} pay you ${times(
      avg(best.map((b) => b.perHour)) / averagePerHour,
    )} your average hour. Skipping one of these costs more than any other hour.`,
    basis: "From your trips",
    gain: null,
  };
}

function protectStep(): PlanStep | null {
  const m = METRICS.find((x) => {
    const g = gapToLine(x);
    return x.rule.kind === "deactivation" && g !== null && g <= x.margin;
  });
  if (!m) return null;
  return {
    kind: "protect",
    title: `Protect your ${PLATFORMS[m.platform].name} ${m.label.toLowerCase()} while you run two apps`,
    detail: `It's ${m.value}%, 1 point above the ${m.rule.threshold}% minimum. Decline ${PLATFORMS[m.platform].name} offers you can't finish instead of accepting and unassigning. ${m.outlook ?? ""}`,
    basis: "From your standing",
    gain: null,
  };
}

function plannedWeek(weakest: ClockSlot[], swap: boolean, add: boolean): Block[][] {
  return range(0, 7).map((dow) => {
    // Hour -> apps for this day, from the usual week.
    const hours = new Map<number, { apps: PlatformId[]; changed: boolean }>();
    for (const b of SCHEDULE[dow]) for (const h of range(b.start, b.end)) hours.set(h, { apps: [...b.apps], changed: false });
    if (swap && dow === SWAP.dow)
      for (const h of SWAP.hours) {
        const e = hours.get(h);
        if (e) hours.set(h, { apps: e.apps.map((a) => (a === SWAP.from ? SWAP.to : a)), changed: true });
      }
    for (const w of weakest) if (w.dow === dow) hours.delete(w.hour);
    // Hours after midnight are recorded on the next day; remove them from the night before too.
    for (const w of weakest) if ((w.dow + 6) % 7 === dow && w.hour < 6) hours.delete(w.hour + 24);
    if (add && dow === ADD.dow) for (const h of ADD.hours) hours.set(h, { apps: ADD.apps, changed: true });

    const blocks: Block[] = [];
    for (const h of [...hours.keys()].sort((a, b) => a - b)) {
      const e = hours.get(h)!;
      const last = blocks[blocks.length - 1];
      if (last && last.end === h && last.apps.join() === e.apps.join() && !!last.changed === e.changed) last.end = h + 1;
      else blocks.push({ start: h, end: h + 1, apps: e.apps, changed: e.changed });
    }
    return blocks;
  });
}

export function usualWeek(): Block[][] {
  return range(0, 7).map((dow) => SCHEDULE[dow].map((b) => ({ ...b })));
}

/** The whole plan: baseline, steps, the gain, and the new week. */
export function incomePlan() {
  const slots = clockSlots();
  const baseline = weeklyBaseline();
  const sw = switchStep();
  const mv = moveStep(slots);
  const steps = [sw, mv?.step, keepStep(slots, baseline.earnings / baseline.hours), protectStep()].filter((s): s is PlanStep => !!s);
  const gain = steps.reduce((s, x) => s + (x.gain ?? 0), 0);
  return {
    baseline,
    steps,
    gain,
    planned: baseline.earnings + gain,
    percent: (100 * gain) / baseline.earnings,
    week: plannedWeek(mv?.weakest ?? [], !!sw, !!mv),
  };
}
