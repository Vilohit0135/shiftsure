"use client";

import { GuideSign } from "@/components/GuideSign";
import { DAY_NAMES, PLATFORMS, areaName, dollars, hourLabel, type PlatformId } from "@/lib/demo/core";
import { gapToLine, type DisputeEvent, type Metric } from "@/lib/demo/standing";
import type { SlotRanking } from "@/lib/demo/trips";
import { AlertsList } from "./AlertsList";
import { useDemoState } from "./DemoState";
import { Pill, Section } from "./ui";

type Summary = { platform: PlatformId; hours: number; earnings: number; trips: number; perHour: number };

function basisText(r: SlotRanking) {
  return r.basis === "history"
    ? `From ${r.sampleHours} hours of your trips`
    : "Estimate: you rarely work this app at this time";
}

/** The Today page body, filtered to the apps this worker added at sign-up. */
export function TodayView({
  dow,
  shiftHours,
  ranking: allRanking,
  tonight,
  summary: allSummary,
  metrics,
  disputes,
}: {
  dow: number;
  shiftHours: number[];
  ranking: SlotRanking[];
  tonight: { hour: number; ranking: SlotRanking[] }[];
  summary: Summary[];
  metrics: Metric[];
  disputes: DisputeEvent[];
}) {
  const { apps, values } = useDemoState();
  const mine = (p: PlatformId) => apps.includes(p);

  const ranking = allRanking.filter((r) => mine(r.platform));
  const summary = allSummary.filter((e) => mine(e.platform));
  const total = summary.reduce((s, e) => s + e.earnings, 0);
  const [best] = ranking;
  const pair = ranking.filter((r) => r.basis === "history").slice(0, 2);

  // Where earning more and staying safe meet: is one of tonight's two apps close to a line?
  const atRisk = metrics
    .filter((m) => mine(m.platform))
    .map((m) => ({ ...m, value: values[m.id] ?? m.value }))
    .filter((m) => {
      const gap = gapToLine(m);
      return m.rule.kind === "deactivation" && gap !== null && gap <= m.margin;
    })
    .find((m) => pair.some((p) => p.platform === m.platform));
  const other = atRisk && pair.length === 2 ? pair.find((p) => p.platform !== atRisk.platform) : undefined;
  const declinesFree =
    atRisk && metrics.some((m) => m.platform === atRisk.platform && m.id.endsWith("accept") && m.rule.kind === "not-used");
  const until = hourLabel(shiftHours[shiftHours.length - 1] + 1);

  if (!best) return null;

  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <GuideSign
            animate
            app={PLATFORMS[best.platform].name}
            area={areaName(best.bestArea)}
            rate={`About ${dollars(best.perHour)} an hour for you`}
            basis={`${DAY_NAMES[dow]}s ${hourLabel(shiftHours[0])} to ${until}. ${basisText(best)}.`}
          />
          {atRisk && other && (
            <div className="mt-4 rounded-lg border-l-[6px] border-lane bg-paint px-5 py-4">
              <p className="font-bold leading-snug">
                Running {PLATFORMS[other.platform].name} and {PLATFORMS[atRisk.platform].name} together?
              </p>
              <p className="mt-1 leading-relaxed text-asphalt-soft">
                Your {PLATFORMS[atRisk.platform].name} {atRisk.label.toLowerCase()} is {atRisk.value}%,
                close to its {atRisk.rule.threshold}% minimum.
                {declinesFree
                  ? ` Decline ${PLATFORMS[atRisk.platform].name} offers you can't finish rather than accepting and unassigning. Declines don't count toward deactivation there; unassigned orders do.`
                  : ` Only accept ${PLATFORMS[atRisk.platform].name} offers you're sure you can finish.`}
              </p>
            </div>
          )}
        </div>

        <div className="rounded-lg bg-paint px-5 py-5">
          <h2 className="text-lg font-extrabold">
            Your apps, {hourLabel(shiftHours[0])} to {until}
          </h2>
          <ol className="mt-4 divide-y divide-curb">
            {ranking.map((r, i) => (
              <li key={r.platform} className="flex items-start gap-4 py-3">
                <span className="mt-0.5 w-5 text-right font-extrabold text-asphalt-soft">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="font-bold">{PLATFORMS[r.platform].name}</span>
                    <span className="text-lg font-extrabold">{dollars(r.perHour)}/hr</span>
                  </div>
                  <p className="text-sm text-asphalt-soft">Busiest usually: {areaName(r.bestArea)}</p>
                  <div className="mt-1">
                    {r.basis === "history" ? <Pill tone="good">Your trips</Pill> : <Pill tone="neutral">Estimate</Pill>}
                    {atRisk?.platform === r.platform && (
                      <span className="ml-2">
                        <Pill tone="warn">Close to a line</Pill>
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-asphalt-soft">
            Estimates use typical pay for the app and how busy the city usually is. They get
            replaced by your own numbers once you&apos;ve worked that app at that time.
          </p>
        </div>
      </div>

      <Section title="Needs your attention">
        <AlertsList metrics={metrics} disputes={disputes} />
      </Section>

      <Section title="Tonight, hour by hour" aside="Best app for each hour, from your trips where you have them">
        <div className="overflow-x-auto rounded-lg bg-paint">
          <table className="w-full min-w-[560px] text-left">
            <thead className="border-b border-curb text-sm text-asphalt-soft">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Hour</th>
                <th scope="col" className="px-5 py-3 font-semibold">Best app</th>
                <th scope="col" className="px-5 py-3 font-semibold">Then</th>
                <th scope="col" className="px-5 py-3 font-semibold">Usually busiest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-curb">
              {tonight.map(({ hour, ranking: hr }) => {
                const [first, second] = hr.filter((r) => mine(r.platform));
                return (
                  <tr key={hour}>
                    <th scope="row" className="px-5 py-3 font-bold">
                      {hourLabel(hour)}
                    </th>
                    <td className="px-5 py-3">
                      <span className="font-bold">{PLATFORMS[first.platform].name}</span> {dollars(first.perHour)}/hr
                      {first.basis === "estimate" && <span className="text-sm text-asphalt-soft"> (estimate)</span>}
                    </td>
                    <td className="px-5 py-3">
                      {second ? (
                        <>
                          {PLATFORMS[second.platform].name} {dollars(second.perHour)}/hr
                          {second.basis === "estimate" && <span className="text-sm text-asphalt-soft"> (estimate)</span>}
                        </>
                      ) : (
                        <span className="text-asphalt-soft">Only one app added</span>
                      )}
                    </td>
                    <td className="px-5 py-3">{areaName(first.bestArea)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Last 4 weeks" aside={`${dollars(total)} across your apps, before expenses`}>
        <div className="overflow-x-auto rounded-lg bg-paint">
          <table className="w-full min-w-[520px] text-left">
            <thead className="border-b border-curb text-sm text-asphalt-soft">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">App</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Earned</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Hours online</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Trips</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Per hour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-curb">
              {summary.map((e) => (
                <tr key={e.platform}>
                  <th scope="row" className="px-5 py-3 font-bold">
                    {PLATFORMS[e.platform].name}
                  </th>
                  <td className="px-5 py-3 text-right">{dollars(e.earnings)}</td>
                  <td className="px-5 py-3 text-right">{e.hours}</td>
                  <td className="px-5 py-3 text-right">{e.trips}</td>
                  <td className="px-5 py-3 text-right font-bold">{dollars(e.perHour)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-asphalt-soft">
          Hours count once per app, so an hour with two apps open counts for both.
        </p>
      </Section>
    </>
  );
}
