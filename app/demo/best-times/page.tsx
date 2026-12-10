import type { Metadata } from "next";
import { DAY_NAMES, PLATFORMS, PLATFORM_IDS, dollars, hourLabel, type PlatformId } from "@/lib/demo/core";
import { MIN_HOURS_FOR_PATTERN, bestTimesGrid, topSlots, type BestTimeCell } from "@/lib/demo/trips";
import { BestTimesHeatmap } from "../_components/BestTimesHeatmap";
import { PageHeader, Section } from "../_components/ui";

export const metadata: Metadata = { title: "Best times: Shiftsure example" };

export default function BestTimesPage() {
  const grids = Object.fromEntries(PLATFORM_IDS.map((p) => [p, bestTimesGrid(p)])) as Record<
    PlatformId,
    BestTimeCell[]
  >;
  const top = topSlots(6);

  return (
    <>
      <PageHeader title="Your best times">
        What you earned per hour online, by day and hour, over your last 90 days of trips. It
        includes tips and counts every hour you had the app on, busy or not. Empty squares are
        times you haven&apos;t worked that app enough for a fair number.
      </PageHeader>

      <BestTimesHeatmap grids={grids} minHours={MIN_HOURS_FOR_PATTERN} />

      <Section title="Your strongest hours across all apps">
        <ol className="divide-y divide-curb rounded-lg bg-paint">
          {top.map((s, i) => (
            <li key={`${s.platform}-${s.dow}-${s.hour}`} className="flex items-baseline gap-4 px-5 py-3">
              <span className="w-5 text-right font-extrabold text-asphalt-soft">{i + 1}</span>
              <span className="flex-1">
                <span className="font-bold">{PLATFORMS[s.platform].name}</span>, {DAY_NAMES[s.dow]}s at{" "}
                {hourLabel(s.hour)}
              </span>
              <span className="text-lg font-extrabold">{dollars(s.perHour)}/hr</span>
              <span className="hidden w-32 text-right text-sm text-asphalt-soft sm:inline">{s.hours} hours of trips</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-asphalt-soft">
          These are gross earnings. Gas, wear and waiting between apps aren&apos;t taken out yet.
        </p>
      </Section>
    </>
  );
}
