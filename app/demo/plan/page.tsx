import type { Metadata } from "next";
import Link from "next/link";
import { DAY_SHORT, PLATFORMS, dollars, hourLabel } from "@/lib/demo/core";
import { incomePlan, usualWeek, type Block, type PlanStep } from "@/lib/demo/plan";
import { PlanNote } from "../_components/Worker";
import { PageHeader, Pill, Section } from "../_components/ui";

export const metadata: Metadata = { title: "Weekly plan: Shiftsure example" };

// The week runs from 8 AM to 3 AM the next morning.
const FIRST = 8;
const LAST = 27;
const SPAN = LAST - FIRST;

const KIND: Record<PlanStep["kind"], { label: string; tone: "good" | "info" | "warn" }> = {
  switch: { label: "Switch apps", tone: "good" },
  move: { label: "Move hours", tone: "good" },
  keep: { label: "Keep", tone: "info" },
  protect: { label: "Stay safe", tone: "warn" },
};

function Row({ label, blocks, planned }: { label: string; blocks: Block[]; planned?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 shrink-0 text-sm text-asphalt-soft">{label}</span>
      <div className="relative h-8 flex-1 rounded bg-concrete">
        {blocks.map((b) => (
          <div
            key={`${b.start}-${b.end}`}
            className={`absolute inset-y-0.5 flex items-center overflow-hidden rounded px-1.5 text-xs font-semibold whitespace-nowrap ${
              planned && b.changed ? "bg-sign text-paint" : "bg-asphalt text-paint"
            }`}
            style={{
              left: `calc(${(100 * (Math.max(b.start, FIRST) - FIRST)) / SPAN}% + 1px)`,
              width: `calc(${(100 * (Math.min(b.end, LAST) - Math.max(b.start, FIRST))) / SPAN}% - 2px)`,
            }}
            title={`${hourLabel(b.start % 24)} to ${hourLabel(b.end % 24)}: ${b.apps.map((a) => PLATFORMS[a].name).join(" + ")}`}
          >
            {b.apps.map((a) => PLATFORMS[a].name).join(" + ")}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PlanPage() {
  const plan = incomePlan();
  const usual = usualWeek();
  const hoursPlanned = plan.week.flat().reduce((s, b) => s + (b.end - b.start), 0);
  const hoursUsual = usual.flat().reduce((s, b) => s + (b.end - b.start), 0);

  return (
    <>
      <PageHeader title="Your plan for next week">
        The same number of hours, rearranged using what your own trips say each hour and each app
        pays you, and checked against your standing on every app.
      </PageHeader>

      <PlanNote planApps={[...new Set(plan.week.flat().flatMap((b) => b.apps))]} />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-paint px-5 py-4">
          <p className="text-sm text-asphalt-soft">Your usual week</p>
          <p className="text-3xl font-extrabold">{dollars(plan.baseline.earnings)}</p>
          <p className="text-sm text-asphalt-soft">Average of the last 90 days</p>
        </div>
        <div className="rounded-lg bg-sign px-5 py-4 text-paint">
          <p className="text-sm">With this plan</p>
          <p className="text-3xl font-extrabold">{dollars(plan.planned)}</p>
          <p className="text-sm">
            +{dollars(plan.gain)} a week, about {Math.round(plan.percent)}% more
          </p>
        </div>
        <div className="rounded-lg bg-paint px-5 py-4">
          <p className="text-sm text-asphalt-soft">Hours on the road</p>
          <p className="text-3xl font-extrabold">{hoursPlanned === hoursUsual ? "No change" : `${hoursPlanned} h`}</p>
          <p className="text-sm text-asphalt-soft">{hoursUsual} scheduled hours a week, before days off</p>
        </div>
      </div>

      <Section title="What changes, and why">
        <ol className="space-y-3">
          {plan.steps.map((s) => (
            <li key={s.kind} className="rounded-lg bg-paint px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Pill tone={KIND[s.kind].tone}>{KIND[s.kind].label}</Pill>
                {s.gain !== null && <span className="text-lg font-extrabold text-sign-dark">+{dollars(s.gain)} a week</span>}
              </div>
              <h3 className="mt-2 text-lg font-extrabold leading-snug">{s.title}</h3>
              <p className="mt-1 max-w-[70ch] leading-relaxed">{s.detail}</p>
              <p className="mt-2 text-sm text-asphalt-soft">{s.basis}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Your week, before and after" aside="8 AM to 3 AM. Green marks a change.">
        <div className="space-y-4 rounded-lg bg-paint px-5 py-5">
          {plan.week.map((planned, dow) => (
            <div key={dow} className="grid gap-1">
              <p className="font-bold">{DAY_SHORT[dow]}</p>
              <Row label="Usual" blocks={usual[dow]} />
              <Row label="Planned" blocks={planned} planned />
            </div>
          ))}
        </div>
      </Section>

      <Section title="How the plan is made">
        <div className="max-w-[70ch] space-y-3 leading-relaxed">
          <p>
            Plain code does the arithmetic: earnings per hour for each app, each day and each hour,
            from your last 90 days of trips. A change goes in the plan only if your own trips
            support it, and the plan says when a figure is borrowed from similar hours.
          </p>
          <p>
            Your standing comes first. The plan never asks you to accept more on an app where a
            number is close to its line. Claude explains the plan and answers questions about it,
            using only these numbers.{" "}
            <Link href="/demo/ask" className="font-semibold underline underline-offset-4">
              Ask about your plan
            </Link>
            .
          </p>
          <p className="text-sm text-asphalt-soft">
            This example tests two changes: one app swap and one free evening. The real planner would
            test every hour against every app you run.
          </p>
        </div>
      </Section>
    </>
  );
}
