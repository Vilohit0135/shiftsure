import type { Metadata } from "next";
import { PLATFORMS, areaName, cents, dayLabel, timeLabel } from "@/lib/demo/core";
import { disputableTrips, recentTrips, type Trip } from "@/lib/demo/trips";
import { PageHeader, Pill, Section } from "../_components/ui";
import { OnlyMyApp } from "../_components/Worker";

export const metadata: Metadata = { title: "Evidence log: Shiftsure example" };

function statusPill(t: Trip) {
  if (t.status === "completed") return <Pill tone="good">Completed</Pill>;
  if (t.status === "cancelled") return <Pill tone="warn">Cancelled</Pill>;
  return <Pill tone="warn">Unassigned</Pill>;
}

export default function EvidencePage() {
  const flagged = disputableTrips();
  const trips = recentTrips(7);

  return (
    <>
      <PageHeader title="Evidence log">
        Every trip, with its time, start and end area, pay and status, saved as you work. Add
        notes and photos to anything that went wrong. If you&apos;re deactivated, this is what
        your appeal is built from.
      </PageHeader>

      <Section title="Can be disputed">
        <ul className="space-y-3">
          {flagged.map((t) => (
            <OnlyMyApp key={t.id} platform={t.platform}>
            <li className="rounded-lg border-l-[6px] border-asphalt bg-paint px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold">{PLATFORMS[t.platform].name}</span>
                <span className="text-asphalt-soft">
                  {dayLabel(t.daysAgo)}, {timeLabel(t.hour, t.minute)}, {areaName(t.area)}
                </span>
                {statusPill(t)}
              </div>
              <p className="mt-2 max-w-[70ch] leading-relaxed">{t.disputable}</p>
              {t.note && (
                <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-asphalt-soft">
                  Your note: &ldquo;{t.note}&rdquo;
                </p>
              )}
              <p className="mt-2 text-sm text-asphalt-soft">
                Waited {t.waitMinutes} minutes. Trip record, times and area saved.
              </p>
            </li>
            </OnlyMyApp>
          ))}
        </ul>
      </Section>

      <Section title="Last 7 days" aside="Trips and orders on your apps">
        <div className="overflow-x-auto rounded-lg bg-paint">
          <table className="w-full min-w-[720px] text-left">
            <thead className="border-b border-curb text-sm text-asphalt-soft">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">When</th>
                <th scope="col" className="px-5 py-3 font-semibold">App</th>
                <th scope="col" className="px-5 py-3 font-semibold">From and to</th>
                <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Pay</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Tip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-curb">
              {trips.map((t) => (
                <OnlyMyApp key={t.id} platform={t.platform}>
                <tr className={t.disputable ? "bg-lane-pale" : undefined}>
                  <td className="whitespace-nowrap px-5 py-2.5">
                    {dayLabel(t.daysAgo)}, {timeLabel(t.hour, t.minute)}
                  </td>
                  <td className="px-5 py-2.5 font-semibold">{PLATFORMS[t.platform].name}</td>
                  <td className="px-5 py-2.5">
                    {t.area === t.dropArea ? areaName(t.area) : `${areaName(t.area)} to ${areaName(t.dropArea)}`}
                  </td>
                  <td className="px-5 py-2.5">{statusPill(t)}</td>
                  <td className="px-5 py-2.5 text-right">{t.pay ? cents(t.pay) : "None"}</td>
                  <td className="px-5 py-2.5 text-right">{t.tip ? cents(t.tip) : "None"}</td>
                </tr>
                </OnlyMyApp>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-asphalt-soft">
          Locations are kept as areas, not exact addresses or routes, unless you attach more to an
          appeal yourself.
        </p>
      </Section>
    </>
  );
}
