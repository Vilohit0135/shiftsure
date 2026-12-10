"use client";

import Link from "next/link";
import { PLATFORMS } from "@/lib/demo/core";
import { evaluateAlerts, type AlertLevel, type DisputeEvent, type Metric } from "@/lib/demo/standing";
import { useDemoState } from "./DemoState";
import { Pill, type Tone } from "./ui";

const LEVEL: Record<AlertLevel, { tone: Tone; label: string; border: string }> = {
  act: { tone: "warn", label: "Close to a line", border: "border-lane" },
  dispute: { tone: "info", label: "Can be disputed", border: "border-asphalt" },
  update: { tone: "neutral", label: "Out of date", border: "border-asphalt-soft" },
  watch: { tone: "neutral", label: "Worth watching", border: "border-curb" },
};

export function AlertsList({ metrics, disputes }: { metrics: Metric[]; disputes: DisputeEvent[] }) {
  const { apps, modes, screenshotAge, values } = useDemoState();
  const alerts = evaluateAlerts({ metrics, values, modes, screenshotAge, disputes }).filter((a) =>
    apps.includes(a.platform),
  );

  if (alerts.length === 0) {
    return (
      <p className="rounded-lg bg-paint px-5 py-4 text-asphalt-soft">
        Nothing needs your attention. Every number is clear of its line.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {alerts.map((a) => {
        const level = LEVEL[a.level];
        return (
          <li key={a.id} className={`rounded-lg border-l-[6px] bg-paint px-5 py-4 ${level.border}`}>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone={level.tone}>{level.label}</Pill>
              <span className="text-sm font-semibold text-asphalt-soft">{PLATFORMS[a.platform].name}</span>
            </div>
            <p className="mt-2 font-bold leading-snug">{a.title}</p>
            <p className="mt-1 max-w-[70ch] leading-relaxed text-asphalt-soft">{a.body}</p>
            {a.ruleNote && <p className="mt-2 text-sm text-asphalt-soft">{a.ruleNote}</p>}
            <Link href={a.href} className="mt-3 inline-block font-semibold text-sign-dark underline underline-offset-4">
              {a.action}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
