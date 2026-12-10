// Account standing: each tracked number, the platform's published rule for it,
// where the number came from, and the plain-code rules engine that turns
// them into alerts. No AI is involved in any threshold check.

import { PLATFORMS, dayLabel, seeded, shortDate, type PlatformId } from "./core";

export type Mode = "automatic" | "manual";

/**
 * - deactivation: the platform publishes a number below which you can be deactivated
 * - priority: a published number that affects access to work, not deactivation
 * - unpublished: the platform says the number matters but publishes no line
 * - not-used: the platform says the number is not used for deactivation
 */
export type RuleKind = "deactivation" | "priority" | "unpublished" | "not-used";

export type Rule = {
  kind: RuleKind;
  threshold?: number;
  summary: string;
  source: string;
  lastChecked: string;
  caveat?: string;
};

export type Metric = {
  id: string;
  platform: PlatformId;
  label: string;
  unit: "stars" | "percent";
  better: "higher" | "lower";
  value: number;
  /** Daily values for the last 30 days, oldest first; the last one is today. */
  history: number[];
  window: string;
  rule: Rule;
  /** Whether a connected account returns this number (to confirm in Argyle's sandbox). */
  fromConnection: boolean;
  /** How close to a line counts as "close", in the metric's unit. */
  margin: number;
  outlook?: string;
};

const LAST_CHECKED = "Dec 8, 2026";

function walk(seed: number, end: number, start: number, noise: number, decimals: number) {
  const rnd = seeded(seed);
  const out: number[] = [];
  for (let i = 0; i < 30; i++) {
    const t = i / 29;
    const v = start + (end - start) * t + (i === 29 ? 0 : (rnd() - 0.5) * noise);
    out.push(Number(v.toFixed(decimals)));
  }
  out[29] = end;
  return out;
}

// DoorDash completion rate: the last 100 accepted orders, oldest first.
// false = unassigned. Nine misses, so 91% today.
const DD_MISSES = [3, 15, 40, 58, 71, 83, 90, 95, 97];
const DD_WINDOW = Array.from({ length: 100 }, (_, i) => !DD_MISSES.includes(i));

/** What one more miss does, and how many completions it takes to get clear of the line. */
export function completionOutlook(window: boolean[], minimum: number, target: number) {
  const pct = (w: boolean[]) => Math.round((100 * w.filter(Boolean).length) / w.length);
  let w = [...window];
  let missesAllowed = 0;
  while (missesAllowed < 10) {
    const next = [...w.slice(1), false];
    if (pct(next) < minimum) break;
    w = next;
    missesAllowed++;
  }
  w = [...window];
  let completionsNeeded = 0;
  while (pct(w) < target && completionsNeeded < 100) {
    w = [...w.slice(1), true];
    completionsNeeded++;
  }
  return { now: pct(window), missesAllowed, completionsNeeded, target };
}

const dd = completionOutlook(DD_WINDOW, 90, 93);

export const METRICS: Metric[] = [
  {
    id: "uber-rating",
    platform: "uber",
    label: "Rating",
    unit: "stars",
    better: "higher",
    value: 4.86,
    history: walk(11, 4.86, 4.88, 0.02, 2),
    window: "Average of your last 500 rated trips",
    rule: {
      kind: "unpublished",
      summary: "Uber says the minimum rating varies by city. It doesn't publish Seattle's number.",
      source: "Uber Community Guidelines, US",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 0.1,
  },
  {
    id: "uber-cancel",
    platform: "uber",
    label: "Cancellation rate",
    unit: "percent",
    better: "lower",
    value: 3,
    history: walk(12, 3, 1, 0.6, 0),
    window: "Trips you cancelled after accepting",
    rule: {
      kind: "unpublished",
      summary: "Uber can remove access for drivers who often cancel after accepting. It publishes no number for US rides.",
      source: "Uber Community Guidelines, US",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: false,
    margin: 2,
  },
  {
    id: "uber-accept",
    platform: "uber",
    label: "Acceptance rate",
    unit: "percent",
    better: "higher",
    value: 58,
    history: walk(13, 58, 61, 4, 0),
    window: "Requests you accepted",
    rule: {
      kind: "not-used",
      summary: "Not used for deactivation. Declining several requests in a row can switch you offline for a short time.",
      source: "Uber deactivations page, US",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 5,
  },
  {
    id: "lyft-rating",
    platform: "lyft",
    label: "Rating",
    unit: "stars",
    better: "higher",
    value: 4.9,
    history: walk(21, 4.9, 4.91, 0.02, 2),
    window: "Your recent rated rides",
    rule: {
      kind: "unpublished",
      summary: "Lyft says consistently low ratings put your account at risk. It publishes no minimum.",
      source: "Lyft Driver Hub",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 0.1,
  },
  {
    id: "lyft-cancel",
    platform: "lyft",
    label: "Cancellation rate",
    unit: "percent",
    better: "lower",
    value: 4,
    history: walk(22, 4, 2, 0.5, 0),
    window: "Rides you cancelled after accepting",
    rule: {
      kind: "unpublished",
      summary: "Only cancellations by you count. Lyft publishes no maximum.",
      source: "Lyft Driver Hub",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: false,
    margin: 2,
  },
  {
    id: "dd-rating",
    platform: "doordash",
    label: "Customer rating",
    unit: "stars",
    better: "higher",
    value: 4.72,
    history: walk(31, 4.72, 4.74, 0.03, 2),
    window: "Your last 100 customer ratings",
    rule: {
      kind: "deactivation",
      threshold: 4.2,
      summary: "DoorDash can deactivate Dashers whose customer rating falls below 4.2.",
      source: "DoorDash Dasher ratings help page",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 0.1,
  },
  {
    id: "dd-completion",
    platform: "doordash",
    label: "Completion rate",
    unit: "percent",
    better: "higher",
    value: dd.now,
    history: [...walk(32, 92, 94, 0.6, 0).slice(0, 27), 92, 92, dd.now],
    window: "Your last 100 accepted orders",
    rule: {
      kind: "deactivation",
      threshold: 90,
      summary: "DoorDash can deactivate Dashers whose completion rate falls below the minimum.",
      source: "DoorDash Dasher ratings help page",
      lastChecked: LAST_CHECKED,
      caveat: "DoorDash's current help page says 90%; older pages said 80%. We use 90% until it's confirmed.",
    },
    fromConnection: false,
    margin: 2,
    outlook:
      dd.missesAllowed === 0
        ? `One more unassigned order puts you below the minimum. Complete your next ${dd.completionsNeeded} orders to reach ${dd.target}%.`
        : `${dd.missesAllowed === 1 ? "One more unassigned order" : `${dd.missesAllowed} more unassigned orders`} would put you at the minimum, and the next one below it. Complete your next ${dd.completionsNeeded} orders to reach ${dd.target}%.`,
  },
  {
    id: "dd-ontime",
    platform: "doordash",
    label: "On-time rate",
    unit: "percent",
    better: "higher",
    value: 93,
    history: walk(33, 93, 95, 1.5, 0),
    window: "Your last 100 completed orders",
    rule: {
      kind: "unpublished",
      summary: "Repeated late deliveries can count as contract violations. DoorDash publishes no number.",
      source: "DoorDash Dasher ratings help page",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 2,
  },
  {
    id: "dd-accept",
    platform: "doordash",
    label: "Acceptance rate",
    unit: "percent",
    better: "higher",
    value: 38,
    history: walk(34, 38, 44, 4, 0),
    window: "Your last 100 offers",
    rule: {
      kind: "not-used",
      summary: "Not used for deactivation. It only affects your Dasher Rewards tier.",
      source: "DoorDash Dasher Rewards help page",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 5,
  },
  {
    id: "ic-rating",
    platform: "instacart",
    label: "Customer rating",
    unit: "stars",
    better: "higher",
    value: 4.78,
    history: walk(41, 4.78, 4.85, 0.03, 2),
    window: "Your last 100 ratings, minus your lowest one or two",
    rule: {
      kind: "priority",
      threshold: 4.7,
      summary: "4.7 or higher keeps you prioritized for batches. It isn't a deactivation line.",
      source: "Instacart shopper community post, Nov 2023",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: true,
    margin: 0.1,
  },
  {
    id: "ic-late",
    platform: "instacart",
    label: "On-time deliveries",
    unit: "percent",
    better: "higher",
    value: 96,
    history: walk(42, 96, 97, 1, 0),
    window: "Your recent batches",
    rule: {
      kind: "unpublished",
      summary: "Repeated late deliveries can lead to deactivation. Instacart publishes no number.",
      source: "Instacart shopper guidelines",
      lastChecked: LAST_CHECKED,
    },
    fromConnection: false,
    margin: 2,
  },
];

export const DEFAULT_MODES: Record<PlatformId, Mode> = {
  uber: "automatic",
  doordash: "automatic",
  lyft: "manual",
  instacart: "manual",
};

/** Days since the worker last sent a screenshot of each app's ratings screen. */
export const DEFAULT_SCREENSHOT_AGE: Record<PlatformId, number> = {
  uber: 3,
  lyft: 2,
  doordash: 4,
  instacart: 9,
};

export const LAST_SYNC = "today at 2:10 PM";
export const STALE_AFTER_DAYS = 7;

export function sentWhen(daysAgo: number) {
  if (daysAgo === 0) return "today";
  if (daysAgo === 1) return "yesterday";
  return `${daysAgo} days ago, ${shortDate(daysAgo)}`;
}

export type MetricSource ={ label: string; detail: string; daysAgo: number; stale: boolean };

export function sourceOf(metric: Metric, mode: Mode, screenshotAge: number): MetricSource {
  if (mode === "automatic" && metric.fromConnection) {
    return { label: "Connected account", detail: `Synced ${LAST_SYNC}`, daysAgo: 0, stale: false };
  }
  return {
    label: "Your screenshot",
    detail: `Sent ${sentWhen(screenshotAge)}`,
    daysAgo: screenshotAge,
    stale: screenshotAge > STALE_AFTER_DAYS,
  };
}

/** Distance to the line in the metric's unit; negative means past it. */
export function gapToLine(metric: Metric, value = metric.value) {
  if (metric.rule.threshold === undefined) return null;
  return metric.better === "higher" ? value - metric.rule.threshold : metric.rule.threshold - value;
}

export function formatValue(metric: Pick<Metric, "unit">, v: number) {
  return metric.unit === "stars" ? v.toFixed(2) : `${Math.round(v)}%`;
}

export function formatGap(metric: Metric, gap: number) {
  return metric.unit === "stars"
    ? `${Math.abs(gap).toFixed(2)} stars`
    : `${Math.abs(Math.round(gap))} point${Math.abs(Math.round(gap)) === 1 ? "" : "s"}`;
}

export type AlertLevel = "act" | "dispute" | "update" | "watch";

export type Alert = {
  id: string;
  platform: PlatformId;
  level: AlertLevel;
  title: string;
  body: string;
  ruleNote?: string;
  href: string;
  action: string;
};

const LEVEL_ORDER: AlertLevel[] = ["act", "dispute", "update", "watch"];

export type DisputeEvent = { id: string; platform: PlatformId; daysAgo: number; text: string };

/**
 * The rules engine. Plain comparisons against the rules library; one alert per
 * metric at most, sorted by how urgent it is.
 */
export function evaluateAlerts(input: {
  metrics: Metric[];
  values: Record<string, number>;
  modes: Record<PlatformId, Mode>;
  screenshotAge: Record<PlatformId, number>;
  disputes: DisputeEvent[];
}): Alert[] {
  const alerts: Alert[] = [];

  for (const m of input.metrics) {
    const value = input.values[m.id] ?? m.value;
    const name = `${PLATFORMS[m.platform].name} ${m.label.toLowerCase()}`;
    const gap = gapToLine(m, value);
    const src = sourceOf(m, input.modes[m.platform], input.screenshotAge[m.platform]);

    if (m.rule.kind === "deactivation" && gap !== null && gap <= m.margin) {
      alerts.push({
        id: `${m.id}-near`,
        platform: m.platform,
        level: "act",
        title:
          gap < 0
            ? `${name} is ${formatValue(m, value)}, below the ${formatValue(m, m.rule.threshold!)} minimum.`
            : `${name} is ${formatValue(m, value)}, ${formatGap(m, gap)} above the ${formatValue(m, m.rule.threshold!)} minimum.`,
        body: m.outlook ?? "Check your standing before your next shift.",
        ruleNote: `Rule last checked ${m.rule.lastChecked}.${m.rule.caveat ? ` ${m.rule.caveat}` : ""}`,
        href: "/demo/standing",
        action: "See your standing",
      });
      continue;
    }

    if (m.rule.kind === "priority" && gap !== null && gap <= m.margin) {
      alerts.push({
        id: `${m.id}-priority`,
        platform: m.platform,
        level: "watch",
        title: `${name} is ${formatValue(m, value)}, close to ${formatValue(m, m.rule.threshold!)}.`,
        body: m.rule.summary,
        ruleNote: `Rule last checked ${m.rule.lastChecked}.`,
        href: "/demo/standing",
        action: "See your standing",
      });
      continue;
    }

    if (src.stale && m.rule.kind !== "not-used") {
      alerts.push({
        id: `${m.platform}-stale`,
        platform: m.platform,
        level: "update",
        title: `Your ${PLATFORMS[m.platform].name} numbers are ${src.daysAgo} days old.`,
        body: "Send a fresh screenshot of your ratings screen so your standing stays accurate.",
        href: "/demo/connections",
        action: "Send a screenshot",
      });
      continue;
    }

    if (m.rule.kind !== "not-used") {
      const weekAgo = m.history[m.history.length - 8];
      const change = m.better === "higher" ? weekAgo - value : value - weekAgo;
      const step = m.unit === "stars" ? 0.05 : 2;
      if (change >= step) {
        alerts.push({
          id: `${m.id}-trend`,
          platform: m.platform,
          level: "watch",
          title: `${name} ${m.better === "higher" ? "fell" : "rose"} ${formatGap(m, change)} this week, to ${formatValue(m, value)}.`,
          body: m.rule.summary,
          href: "/demo/standing",
          action: "See your standing",
        });
      }
    }
  }

  for (const d of input.disputes) {
    alerts.push({
      id: `dispute-${d.id}`,
      platform: d.platform,
      level: "dispute",
      title: `${dayLabel(d.daysAgo)}'s ${PLATFORMS[d.platform].name} ${d.platform === "doordash" ? "unassigned order" : "cancellation"} can be disputed.`,
      body: `${d.text} The trip record is in your evidence log.`,
      href: "/demo/evidence",
      action: "Open the evidence log",
    });
  }

  // One alert per app and kind, so a worker isn't flooded.
  const seen = new Set<string>();
  return alerts
    .filter((a) => {
      const key = `${a.platform}-${a.level}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
}
