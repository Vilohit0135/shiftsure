"use client";

import { useState } from "react";

type Key = "workers" | "multi" | "pay" | "price";

const INPUTS: { key: Key; label: string; hint: string; min: number; max: number; step: number; format: (v: number) => string }[] = [
  {
    key: "workers",
    label: "US rideshare and delivery workers active in a month",
    hint: "Millions of people. Our assumption; to source before any raise.",
    min: 1,
    max: 8,
    step: 0.5,
    format: (v) => `${v}M`,
  },
  {
    key: "multi",
    label: "Share who run two or more apps",
    hint: "One study found 2 in 3 drivers on one platform worked other apps most of the time.",
    min: 20,
    max: 80,
    step: 5,
    format: (v) => `${v}%`,
  },
  {
    key: "pay",
    label: "Share of them who pay for Shiftsure",
    hint: "Percent who subscribe. The pilot measures paid conversion after a free month.",
    min: 1,
    max: 15,
    step: 0.5,
    format: (v) => `${v}%`,
  },
  {
    key: "price",
    label: "Price per month",
    hint: "The planned price is $10.",
    min: 5,
    max: 20,
    step: 1,
    format: (v) => `$${v}`,
  },
];

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function money(v: number) {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  return `$${whole.format(v)}`;
}

function people(v: number) {
  if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  return whole.format(v);
}

/** A bottom-up market model the reader can change. Every default is an assumption, and the page says so. */
export function MarketModel() {
  const [v, setV] = useState<Record<Key, number>>({ workers: 3, multi: 50, pay: 3, price: 10 });
  const multi = v.workers * 1e6 * (v.multi / 100);
  const paying = multi * (v.pay / 100);
  const yearly = paying * v.price * 12;

  return (
    <div className="grid gap-8 rounded-lg bg-paint px-6 py-6 sm:px-8 sm:py-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-6">
        {INPUTS.map((i) => (
          <label key={i.key} className="block">
            <span className="flex items-baseline justify-between gap-4">
              <span className="font-semibold">{i.label}</span>
              <span className="text-xl font-extrabold tabular-nums">{i.format(v[i.key])}</span>
            </span>
            <input
              type="range"
              min={i.min}
              max={i.max}
              step={i.step}
              value={v[i.key]}
              onChange={(e) => setV((prev) => ({ ...prev, [i.key]: Number(e.target.value) }))}
              className="mt-2 w-full accent-[var(--color-sign)]"
            />
            <span className="mt-1 block text-sm text-asphalt-soft">{i.hint}</span>
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-lg bg-asphalt px-6 py-6 text-paint">
        <dl className="space-y-5">
          <div>
            <dt className="text-sm text-paint/70">Multi-app workers</dt>
            <dd className="text-3xl font-extrabold tabular-nums">{people(multi)}</dd>
          </div>
          <div>
            <dt className="text-sm text-paint/70">Paying workers</dt>
            <dd className="text-3xl font-extrabold tabular-nums">{people(paying)}</dd>
          </div>
          <div>
            <dt className="text-sm text-paint/70">Revenue a year</dt>
            <dd className="text-5xl font-extrabold tabular-nums text-lane">{money(yearly)}</dd>
          </div>
        </dl>
        <p className="text-sm leading-relaxed text-paint/70">
          Workers, times the share on two or more apps, times the share who pay, times twelve months
          of the price. Consumer subscriptions only; partnerships are not counted.
        </p>
      </div>
    </div>
  );
}
