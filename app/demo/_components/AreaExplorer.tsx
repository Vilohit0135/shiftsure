"use client";

import { useState } from "react";
import { AREAS, DAY_NAMES, DAY_SHORT, DEMO_NOW, areaName, hourLabel, type WorkKind } from "@/lib/demo/core";
import { areaLevels, levelName } from "@/lib/demo/demand";

const KINDS: { kind: WorkKind; title: string; apps: string }[] = [
  { kind: "rides", title: "Rides", apps: "Uber, Lyft" },
  { kind: "delivery", title: "Food", apps: "DoorDash" },
  { kind: "grocery", title: "Grocery", apps: "Instacart" },
];

const DAYS = [1, 2, 3, 4, 5, 6, 0];

export function AreaExplorer() {
  const [dow, setDow] = useState(DEMO_NOW.dow);
  const [hour, setHour] = useState(18);
  const levels = KINDS.map((k) => ({ ...k, levels: areaLevels(k.kind, dow, hour) }));

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-lg bg-paint px-5 py-5 lg:flex-row lg:items-end lg:gap-10">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-asphalt-soft">Day</legend>
          <div className="flex flex-wrap gap-1">
            {DAYS.map((d) => (
              <button
                key={d}
                onClick={() => setDow(d)}
                aria-pressed={d === dow}
                className={`rounded-md px-3 py-1.5 font-bold ${d === dow ? "bg-asphalt text-paint" : "bg-concrete hover:bg-sign-pale"}`}
              >
                {DAY_SHORT[d]}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex-1">
          <label htmlFor="hour" className="mb-2 block text-sm font-semibold text-asphalt-soft">
            Time: <span className="text-base font-extrabold text-asphalt">{hourLabel(hour)}</span>
          </label>
          <input
            id="hour"
            type="range"
            min={0}
            max={23}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
            className="w-full accent-[var(--color-sign)]"
          />
          <div className="flex justify-between text-xs text-asphalt-soft" aria-hidden="true">
            <span>12 AM</span>
            <span>6 AM</span>
            <span>12 PM</span>
            <span>6 PM</span>
            <span>11 PM</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {levels.map((k) => {
          const top = [...k.levels].sort((a, b) => b.level - a.level)[0];
          return (
            <div key={k.kind} className="rounded-lg border-t-[6px] border-sign bg-paint px-5 py-4">
              <p className="text-sm font-semibold text-asphalt-soft">
                {k.title} ({k.apps})
              </p>
              <p className="mt-1 text-xl font-extrabold leading-tight">
                {top.level < 20 ? "Quiet everywhere" : `Head to ${areaName(top.area)}`}
              </p>
              <p className="mt-1 text-sm text-asphalt-soft">
                {DAY_NAMES[dow]}s around {hourLabel(hour)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg bg-paint">
        <table className="w-full min-w-[640px] text-left">
          <caption className="sr-only">
            How busy each area usually is on {DAY_NAMES[dow]}s around {hourLabel(hour)}
          </caption>
          <thead className="border-b border-curb text-sm text-asphalt-soft">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Area</th>
              {KINDS.map((k) => (
                <th key={k.kind} scope="col" className="px-5 py-3 font-semibold">
                  {k.title} <span className="font-normal">({k.apps})</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-curb">
            {AREAS.map((a) => (
              <tr key={a.id}>
                <th scope="row" className="px-5 py-3 font-bold">
                  {a.name}
                </th>
                {levels.map((k) => {
                  const level = k.levels.find((l) => l.area === a.id)!.level;
                  return (
                    <td key={k.kind} className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 w-24 shrink-0 rounded-sm bg-concrete" aria-hidden="true">
                          <div className="h-full rounded-sm bg-sign" style={{ width: `${Math.max(3, Math.min(100, level))}%` }} />
                        </div>
                        <span className="text-sm">{levelName(level)}</span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
