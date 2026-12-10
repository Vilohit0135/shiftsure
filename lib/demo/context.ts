// The facts the copilot is allowed to use: one worker's own numbers, computed
// by plain code. Claude explains and plans from these; it never invents them.

import { DAY_NAMES, DAY_SHORT, DEMO_NOW, PLATFORMS, PLATFORM_IDS, WORKER, areaName, hourLabel } from "./core";
import { lawFor } from "./laws";
import { incomePlan } from "./plan";
import {
  DEFAULT_MODES,
  DEFAULT_SCREENSHOT_AGE,
  METRICS,
  evaluateAlerts,
  formatValue,
  gapToLine,
  type Mode,
} from "./standing";
import { bestTimesGrid, disputableTrips, earningsSummary, rankForSlot } from "./trips";
import type { PlatformId } from "./core";

export type WorkerState = {
  name?: string;
  modes?: Partial<Record<PlatformId, Mode>>;
  values?: Record<string, number>;
};

const money = (n: number) => `$${Math.round(n)}`;

/** A plain-text brief of everything the copilot may use. */
export function workerContext(state: WorkerState = {}): string {
  const values = state.values ?? {};
  const modes = { ...DEFAULT_MODES, ...state.modes };
  const lines: string[] = [];

  lines.push(
    `Worker: ${state.name || WORKER.name}, ${WORKER.city}, ${WORKER.state}. Now: ${DAY_NAMES[DEMO_NOW.dow]} ${hourLabel(DEMO_NOW.hour)}.`,
    `Apps: ${PLATFORM_IDS.map((p) => `${PLATFORMS[p].name} (${PLATFORMS[p].work}, since ${PLATFORMS[p].since}, ${modes[p]} mode)`).join("; ")}.`,
  );

  lines.push("", "STANDING (value, the platform's line, gap):");
  for (const m of METRICS) {
    const v = values[m.id] ?? m.value;
    const gap = gapToLine(m, v);
    const line =
      m.rule.kind === "deactivation" || m.rule.kind === "priority"
        ? `${m.rule.kind === "deactivation" ? "deactivation" : "priority-perk"} line ${m.rule.threshold}`
        : m.rule.kind === "not-used"
          ? "not used for deactivation"
          : "no published minimum";
    lines.push(
      `- ${PLATFORMS[m.platform].name} ${m.label}: ${formatValue(m, v)}; ${line}${gap !== null ? `; gap ${gap.toFixed(m.unit === "stars" ? 2 : 0)}` : ""}. Rule last checked ${m.rule.lastChecked}.${m.outlook ? ` ${m.outlook}` : ""}`,
    );
  }

  const alerts = evaluateAlerts({
    metrics: METRICS,
    values,
    modes,
    screenshotAge: DEFAULT_SCREENSHOT_AGE,
    disputes: disputableTrips().map((t) => ({ id: t.id, platform: t.platform, daysAgo: t.daysAgo, text: t.disputable! })),
  });
  lines.push("", "ALERTS:", ...alerts.map((a) => `- [${a.level}] ${a.title}: ${a.body}`));

  lines.push("", "LAST 4 WEEKS (from trips):");
  for (const s of earningsSummary(28))
    lines.push(`- ${PLATFORMS[s.platform].name}: ${money(s.earnings)} over ${Math.round(s.hours)} online hours (${money(s.perHour)}/hr), ${s.trips} trips`);

  lines.push("", "BEST AND WORST HOURS PER APP ($ per online hour, from at least 3 weeks of trips):");
  for (const p of PLATFORM_IDS) {
    const cells = bestTimesGrid(p).filter((c) => c.perHour !== null) as { dow: number; hour: number; perHour: number }[];
    if (!cells.length) continue;
    const sorted = [...cells].sort((a, b) => b.perHour - a.perHour);
    const fmt = (c: (typeof cells)[number]) => `${DAY_SHORT[c.dow]} ${hourLabel(c.hour)} ${money(c.perHour)}`;
    lines.push(`- ${PLATFORMS[p].name} best: ${sorted.slice(0, 5).map(fmt).join(", ")}; worst: ${sorted.slice(-3).map(fmt).join(", ")}`);
  }

  lines.push("", `TONIGHT (${DAY_NAMES[DEMO_NOW.dow]} 5 to 8 PM), apps ranked:`);
  for (const r of rankForSlot(DEMO_NOW.dow, [17, 18, 19]))
    lines.push(
      `- ${PLATFORMS[r.platform].name}: about ${money(r.perHour)}/hr (${r.basis === "history" ? `your history, ${r.sampleHours} hours` : "estimate: you haven't worked this app at this time"}), best area ${areaName(r.bestArea)}`,
    );

  const plan = incomePlan();
  lines.push(
    "",
    `WEEKLY PLAN: usual week ${money(plan.baseline.earnings)} over ${Math.round(plan.baseline.hours)} hours; planned ${money(plan.planned)} with the same hours (+${money(plan.gain)}, ${plan.percent.toFixed(1)}%).`,
    ...plan.steps.map((s) => `- ${s.title}: ${s.detail} (${s.basis}${s.gain ? `; +${money(s.gain)}/week` : ""})`),
  );

  lines.push("", "LOCAL LAW:");
  for (const p of PLATFORM_IDS) {
    const law = lawFor(p);
    lines.push(`- ${PLATFORMS[p].name}: ${law.name}. ${law.deadline}`);
  }

  lines.push(
    "",
    "NOT AVAILABLE: live demand or surge in any app, the platforms' internal risk scores, and the real reason for any deactivation.",
  );
  return lines.join("\n");
}
