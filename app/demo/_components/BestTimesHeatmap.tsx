"use client";

import { useState } from "react";
import { useDemoState } from "./DemoState";
import { DAY_NAMES, DAY_SHORT, PLATFORMS, PLATFORM_IDS, dollars, hourLabel, type PlatformId } from "@/lib/demo/core";
import type { BestTimeCell } from "@/lib/demo/trips";

const DAYS = [1, 2, 3, 4, 5, 6, 0]; // Monday first
const HOURS = Array.from({ length: 21 }, (_, i) => 6 + i); // 6 AM to 2 AM

// One hue, light to dark. Same scale for every app, so colours compare across tabs.
const LIGHT = [0xe1, 0xee, 0xe5];
const DARK = [0x07, 0x4d, 0x29];
const SCALE_MIN = 10;
const SCALE_MAX = 50;

function shade(v: number) {
  const t = Math.min(1, Math.max(0, (v - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)));
  const c = LIGHT.map((l, i) => Math.round(l + (DARK[i] - l) * t));
  return { bg: `rgb(${c.join(",")})`, dark: t > 0.5 };
}

export function BestTimesHeatmap({
  grids,
  minHours,
}: {
  grids: Record<PlatformId, BestTimeCell[]>;
  minHours: number;
}) {
  const { apps } = useDemoState();
  const [picked, setPlatform] = useState<PlatformId>("uber");
  const [focus, setFocus] = useState<BestTimeCell | null>(null);
  // The worker may not have added the app picked by default.
  const platform = apps.includes(picked) ? picked : apps[0];
  const grid = grids[platform];
  const cell = (dow: number, hour: number) => grid.find((c) => c.dow === dow && c.hour === hour % 24)!;
  const worked = grid.filter((c) => c.perHour !== null);
  const best = worked.length ? worked.reduce((a, b) => (b.perHour! > a.perHour! ? b : a)) : null;

  const describe = (c: BestTimeCell) =>
    c.perHour === null
      ? `${DAY_NAMES[c.dow]} ${hourLabel(c.hour)}: ${c.hours === 0 ? "you haven't worked this app then" : `only ${c.hours} hour${c.hours === 1 ? "" : "s"} of trips, not enough to judge`}`
      : `${DAY_NAMES[c.dow]} ${hourLabel(c.hour)}: ${dollars(c.perHour)} an hour, from ${c.hours} hours online`;

  return (
    <div>
      <div role="tablist" aria-label="App" className="flex flex-wrap gap-2">
        {PLATFORM_IDS.filter((p) => apps.includes(p)).map((p) => (
          <button
            key={p}
            role="tab"
            aria-selected={p === platform}
            onClick={() => {
              setPlatform(p);
              setFocus(null);
            }}
            className={`rounded-md px-4 py-2 font-bold ${p === platform ? "bg-asphalt text-paint" : "bg-paint hover:bg-sign-pale"}`}
          >
            {PLATFORMS[p].name}
          </button>
        ))}
      </div>

      <p className="mt-4 min-h-[1.5em] font-semibold" aria-live="polite">
        {focus
          ? describe(focus)
          : best
            ? `Your best ${PLATFORMS[platform].name} hour: ${DAY_NAMES[best.dow]}s at ${hourLabel(best.hour)}, ${dollars(best.perHour!)} an hour.`
            : `No ${PLATFORMS[platform].name} trips yet.`}
      </p>

      <div className="mt-3 overflow-x-auto rounded-lg bg-paint p-3">
        <table className="border-separate border-spacing-[2px] text-xs">
          <caption className="sr-only">
            Earnings per hour on {PLATFORMS[platform].name} by day and hour, from your last 90 days
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-10" />
              {HOURS.map((h) => (
                <th key={h} scope="col" className="w-10 pb-1 text-center font-semibold text-asphalt-soft">
                  {h % 3 === 0 ? hourLabel(h).replace(" ", " ") : ""}
                  {h % 3 !== 0 && <span className="sr-only">{hourLabel(h)}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((d) => (
              <tr key={d}>
                <th scope="row" className="pr-2 text-left text-sm font-semibold">
                  {DAY_SHORT[d]}
                </th>
                {HOURS.map((h) => {
                  // Hours after midnight belong to the next calendar day.
                  const c = cell(h >= 24 ? (d + 1) % 7 : d, h);
                  const s = c.perHour !== null ? shade(c.perHour) : null;
                  return (
                    <td
                      key={h}
                      tabIndex={0}
                      onMouseEnter={() => setFocus(c)}
                      onFocus={() => setFocus(c)}
                      onMouseLeave={() => setFocus(null)}
                      aria-label={describe(c)}
                      className={`h-9 w-10 rounded-[3px] text-center font-semibold ${s ? "" : "no-data bg-concrete"} ${s?.dark ? "text-paint" : "text-asphalt"}`}
                      style={s ? { background: s.bg } : undefined}
                    >
                      {c.perHour !== null ? `$${Math.round(c.perHour)}` : ""}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-asphalt-soft">
        <div className="flex items-center gap-2">
          <span>{dollars(SCALE_MIN)} an hour or less</span>
          <span
            className="h-3 w-32 rounded-sm"
            style={{ background: `linear-gradient(to right, rgb(${LIGHT.join(",")}), rgb(${DARK.join(",")}))` }}
            aria-hidden="true"
          />
          <span>{dollars(SCALE_MAX)} or more</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="no-data inline-block h-3 w-6 rounded-sm bg-concrete" aria-hidden="true" />
          <span>Fewer than {minHours} hours of your trips</span>
        </div>
      </div>
    </div>
  );
}
