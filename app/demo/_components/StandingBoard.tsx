"use client";

import Link from "next/link";
import { PLATFORMS, PLATFORM_IDS, shortDate } from "@/lib/demo/core";
import {
  formatGap,
  formatValue,
  gapToLine,
  sourceOf,
  type Metric,
} from "@/lib/demo/standing";
import { useDemoState } from "./DemoState";
import { Pill, type Tone } from "./ui";

function ruleStatus(m: Metric, value: number): { tone: Tone; text: string } {
  const gap = gapToLine(m, value);
  switch (m.rule.kind) {
    case "deactivation":
      if (gap! < 0) return { tone: "risk", text: `${formatGap(m, gap!)} below the minimum` };
      if (gap! <= m.margin) return { tone: "warn", text: `${formatGap(m, gap!)} above the minimum` };
      return { tone: "good", text: `${formatGap(m, gap!)} above the minimum` };
    case "priority":
      return gap! <= m.margin
        ? { tone: "warn", text: `Close to the ${formatValue(m, m.rule.threshold!)} priority line` }
        : { tone: "good", text: `Above the ${formatValue(m, m.rule.threshold!)} priority line` };
    case "unpublished":
      return { tone: "neutral", text: "No published minimum" };
    case "not-used":
      return { tone: "neutral", text: "Not used for deactivation" };
  }
}

/** A 30-day line with the platform's line drawn across it when there is one. */
function Trend({ m, value }: { m: Metric; value: number }) {
  const data = [...m.history.slice(0, -1), value];
  const w = 220;
  const h = 56;
  const pad = 6;
  const candidates = [...data, ...(m.rule.threshold !== undefined ? [m.rule.threshold] : [])];
  let lo = Math.min(...candidates);
  let hi = Math.max(...candidates);
  const minSpan = m.unit === "stars" ? 0.2 : 6;
  if (hi - lo < minSpan) {
    const mid = (hi + lo) / 2;
    lo = mid - minSpan / 2;
    hi = mid + minSpan / 2;
  }
  const x = (i: number) => pad + (i * (w - 2 * pad)) / (data.length - 1);
  const y = (v: number) => h - pad - ((v - lo) * (h - 2 * pad)) / (hi - lo);
  const points = data.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const last = data.length - 1;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-14 w-full max-w-[220px]"
      role="img"
      aria-label={`Last 30 days: from ${formatValue(m, data[0])} to ${formatValue(m, value)}`}
    >
      {m.rule.threshold !== undefined && (
        <line
          x1={pad}
          x2={w - pad}
          y1={y(m.rule.threshold)}
          y2={y(m.rule.threshold)}
          stroke={m.rule.kind === "deactivation" ? "var(--color-stop)" : "var(--color-asphalt-soft)"}
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
      )}
      <polyline points={points} fill="none" stroke="var(--color-asphalt)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx={x(last)} cy={y(data[last])} r="4" fill="var(--color-asphalt)" stroke="var(--color-paint)" strokeWidth="2" />
      {data.map((v, i) => (
        <rect key={i} x={x(i) - (w - 2 * pad) / (data.length - 1) / 2} y={0} width={(w - 2 * pad) / (data.length - 1)} height={h} fill="transparent">
          <title>{`${shortDate(last - i)}: ${formatValue(m, v)}`}</title>
        </rect>
      ))}
    </svg>
  );
}

export function StandingBoard({ metrics }: { metrics: Metric[] }) {
  const { apps, modes, screenshotAge, values } = useDemoState();

  return (
    <div className="space-y-10">
      {PLATFORM_IDS.filter((p) => apps.includes(p)).map((p) => {
        const list = metrics.filter((m) => m.platform === p);
        const mode = modes[p];
        return (
          <section key={p} aria-labelledby={`h-${p}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id={`h-${p}`} className="text-2xl font-extrabold tracking-tight">
                  {PLATFORMS[p].name}
                </h2>
                <Pill tone="neutral">{mode === "automatic" ? "Connected automatically" : "By screenshot"}</Pill>
              </div>
              <Link href="/demo/connections" className="text-sm font-semibold text-sign-dark underline underline-offset-4">
                {mode === "automatic" ? "Change how this app connects" : "Send a screenshot"}
              </Link>
            </div>
            <ul className="divide-y divide-curb rounded-lg bg-paint">
              {list.map((m) => {
                const value = values[m.id] ?? m.value;
                const status = ruleStatus(m, value);
                const src = sourceOf(m, mode, screenshotAge[p]);
                return (
                  <li key={m.id} className="grid gap-4 px-5 py-5 md:grid-cols-[minmax(0,1.4fr)_auto_minmax(0,220px)] md:items-center">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <h3 className="text-lg font-bold">{m.label}</h3>
                        <span className="text-sm text-asphalt-soft">{m.window}</span>
                      </div>
                      <p className="mt-1 max-w-[62ch] leading-relaxed text-asphalt-soft">{m.rule.summary}</p>
                      {m.rule.caveat && <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-asphalt-soft">{m.rule.caveat}</p>}
                      {m.outlook && m.value === value && (
                        <p className="mt-2 max-w-[62ch] font-semibold leading-relaxed">{m.outlook}</p>
                      )}
                      <p className="mt-2 text-sm text-asphalt-soft">
                        {src.label}, {src.detail.charAt(0).toLowerCase() + src.detail.slice(1)}
                        {src.stale && <span className="font-semibold text-stop"> (out of date)</span>}. Rule from{" "}
                        {m.rule.source}, checked {m.rule.lastChecked}.
                      </p>
                    </div>
                    <div className="md:text-right">
                      <p className="text-4xl font-extrabold leading-none tracking-tight">{formatValue(m, value)}</p>
                      <div className="mt-2">
                        <Pill tone={status.tone}>{status.text}</Pill>
                      </div>
                    </div>
                    <Trend m={m} value={value} />
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
