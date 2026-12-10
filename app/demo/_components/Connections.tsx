"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { EXTRA_APPS, PLATFORMS, PLATFORM_IDS, type PlatformId } from "@/lib/demo/core";
import { LAST_SYNC, METRICS, STALE_AFTER_DAYS, sentWhen, type Metric } from "@/lib/demo/standing";
import type { ScreenshotResult } from "@/lib/ai";
import { useDemoState } from "./DemoState";
import { Pill } from "./ui";
import { AiBadge, postJson } from "./useClaude";

export const RISK: Record<PlatformId, string> = {
  uber: "Uber's account rules name sharing your login with a third party as a problem. We found no reports of Uber deactivating drivers for read-only earnings apps, but the rule is there.",
  lyft: "Lyft's terms say you must be the only one using your account. In 2025 Lyft reportedly warned drivers that connected earnings apps could get them deactivated. We suggest screenshots for Lyft.",
  doordash: "DoorDash's deactivation policy lists automated collection of data from its platform as abuse. A connection reads your data automatically while signed in as you.",
  instacart: "Instacart's shopper rules don't mention outside apps, but a connection still signs in to your account as you.",
};

// Small differences from the stored numbers, as if the worker's screen had moved on.
const SAMPLE_DELTA: Record<string, number> = { "ic-rating": 0.03, "dd-completion": 1, "lyft-rating": -0.01 };

type Step = "idle" | "reading" | "review" | "saved";

function readFile(f: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(new Error("That file couldn't be opened."));
    r.readAsDataURL(f);
  });
}

export function ScreenshotFlow({ platform, metrics }: { platform: PlatformId; metrics: Metric[] }) {
  const { confirmScreenshot, values } = useDemoState();
  const [step, setStep] = useState<Step>("idle");
  const [fileName, setFileName] = useState<string | null>(null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ScreenshotResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();

  // The sample screenshot: numbers from sample data, no AI call.
  useEffect(() => {
    if (step !== "reading" || fileName) return;
    const t = setTimeout(() => {
      setDraft(
        Object.fromEntries(
          metrics.map((m) => {
            const v = (values[m.id] ?? m.value) + (SAMPLE_DELTA[m.id] ?? 0);
            return [m.id, m.unit === "stars" ? v.toFixed(2) : String(Math.round(v))];
          }),
        ),
      );
      setStep("review");
    }, 1200);
    return () => clearTimeout(t);
  }, [step, fileName, metrics, values]);

  async function readReal(f: File) {
    setFileName(f.name);
    setResult(null);
    setError(null);
    setStep("reading");
    try {
      if (f.size > 5 * 1024 * 1024) throw new Error("That screenshot is over 5 MB.");
      const imageBase64 = await readFile(f);
      const res = await postJson<ScreenshotResult>("/api/read-screenshot", { imageBase64, mediaType: f.type, platform });
      setResult(res);
      setDraft(
        Object.fromEntries(
          metrics.map((m) => {
            const v = res.values.find((x) => x.metricId === m.id);
            return [m.id, v ? String(v.value) : ""];
          }),
        ),
      );
      setStep("review");
    } catch (e) {
      setError(e instanceof Error ? e.message : "The screenshot couldn't be read.");
      setStep("idle");
    }
  }

  if (step === "reading") {
    return (
      <p className="font-semibold" role="status">
        {fileName ? `Claude is reading the numbers in ${fileName}…` : "Reading the numbers…"}
      </p>
    );
  }

  if (step === "review") {
    const filled = metrics.filter((m) => draft[m.id] !== "" && draft[m.id] !== undefined);
    const valid = filled.length > 0 && filled.every((m) => !Number.isNaN(Number(draft[m.id])));
    const wrongApp = result && result.app !== platform && result.app !== "unclear";
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          confirmScreenshot(platform, Object.fromEntries(filled.map((m) => [m.id, Number(draft[m.id])])));
          setStep("saved");
        }}
      >
        <p className="font-semibold">Check these against your screen, then confirm.</p>
        {result ? (
          <div className="mt-2 space-y-1">
            <AiBadge
              source={result.source}
              notice={result.notice ?? `Claude read ${result.values.length} of ${metrics.length} numbers from ${fileName}. Leave a box empty if it isn't on your screen.`}
            />
            {wrongApp && (
              <p className="text-sm font-semibold text-stop">
                This looks like a {result.app === "other" ? "different app's" : `${PLATFORMS[result.app as PlatformId].name}`} screen, not {PLATFORMS[platform].name}. Check before you confirm.
              </p>
            )}
            {result.note && <p className="text-sm text-asphalt-soft">{result.note}</p>}
          </div>
        ) : (
          <p className="mt-1 text-sm text-asphalt-soft">Sample screenshot: these numbers come from sample data.</p>
        )}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {metrics.map((m) => (
            <label key={m.id} className="block">
              <span className="text-sm font-semibold">{m.label}</span>
              <span className="mt-1 flex items-center gap-2">
                <input
                  type="number"
                  inputMode="decimal"
                  step={m.unit === "stars" ? 0.01 : 1}
                  min={0}
                  max={m.unit === "stars" ? 5 : 100}
                  value={draft[m.id] ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, [m.id]: e.target.value }))}
                  className="w-28 rounded-md border-2 border-curb bg-paint px-3 py-1.5 font-bold"
                />
                <span className="text-sm text-asphalt-soft">{m.unit === "stars" ? "stars" : "%"}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={!valid}
            className="rounded-md bg-sign px-4 py-2 font-bold text-paint hover:bg-sign-dark disabled:opacity-50"
          >
            Confirm numbers
          </button>
          <button type="button" onClick={() => setStep("idle")} className="rounded-md px-4 py-2 font-bold hover:bg-concrete">
            Start over
          </button>
        </div>
      </form>
    );
  }

  return (
    <div>
      {step === "saved" && (
        <p className="mb-3 font-semibold text-sign-dark" role="status">
          Numbers confirmed. Your{" "}
          <Link href="/demo/standing" className="underline underline-offset-4">
            standing
          </Link>{" "}
          is up to date.
        </p>
      )}
      {error && (
        <p className="mb-3 font-semibold text-stop" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label
          htmlFor={inputId}
          className="cursor-pointer rounded-md bg-asphalt px-4 py-2 font-bold text-paint hover:bg-asphalt-soft focus-within:outline focus-within:outline-3 focus-within:outline-lane"
        >
          Send a screenshot
          <input
            id={inputId}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) readReal(f);
            }}
          />
        </label>
        <button
          type="button"
          onClick={() => {
            setFileName(null);
            setResult(null);
            setError(null);
            setStep("reading");
          }}
          className="rounded-md border-2 border-asphalt px-4 py-[6px] font-bold hover:bg-concrete"
        >
          Use a sample screenshot
        </button>
      </div>
      <p className="mt-2 text-sm text-asphalt-soft">
        A screenshot of your ratings screen. Claude reads the numbers; you confirm them. The image
        isn&apos;t stored.
      </p>
    </div>
  );
}

function PlatformCard({ platform }: { platform: PlatformId }) {
  const { modes, setMode, screenshotAge } = useDemoState();
  const [confirming, setConfirming] = useState(false);
  const mode = modes[platform];
  const metrics = METRICS.filter((m) => m.platform === platform);
  const needScreenshot = mode === "automatic" ? metrics.filter((m) => !m.fromConnection) : metrics;
  const age = screenshotAge[platform];
  const stale = age > STALE_AFTER_DAYS;
  const groupName = `mode-${platform}`;

  return (
    <section className="rounded-lg bg-paint px-5 py-5" aria-labelledby={`c-${platform}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id={`c-${platform}`} className="text-2xl font-extrabold tracking-tight">
            {PLATFORMS[platform].name}
          </h2>
          <p className="text-asphalt-soft">{PLATFORMS[platform].work}</p>
        </div>
        <fieldset className="flex rounded-md bg-concrete p-1">
          <legend className="sr-only">How {PLATFORMS[platform].name} connects</legend>
          {(["automatic", "manual"] as const).map((m) => (
            <label
              key={m}
              className={`cursor-pointer rounded px-4 py-1.5 font-bold focus-within:outline focus-within:outline-3 focus-within:outline-lane ${
                (confirming ? m === "automatic" : mode === m) ? "bg-asphalt text-paint" : "hover:bg-paint"
              }`}
            >
              <input
                type="radio"
                name={groupName}
                value={m}
                checked={confirming ? m === "automatic" : mode === m}
                onChange={() => {
                  if (m === "automatic" && mode !== "automatic") setConfirming(true);
                  else {
                    setConfirming(false);
                    setMode(platform, m);
                  }
                }}
                className="sr-only"
              />
              {m === "automatic" ? "Automatic" : "Manual"}
            </label>
          ))}
        </fieldset>
      </div>

      {confirming && (
        <div className="mt-5 rounded-lg border-l-[6px] border-lane bg-lane-pale px-5 py-4">
          <p className="font-bold">Before you connect {PLATFORMS[platform].name}</p>
          <p className="mt-1 max-w-[68ch] leading-relaxed">
            You&apos;ll sign in to {PLATFORMS[platform].name} on Argyle&apos;s screen, and Argyle
            will sign in as you every few hours to read your trips and ratings. Shiftsure never
            sees your password and never acts on your account.
          </p>
          <p className="mt-2 max-w-[68ch] leading-relaxed">{RISK[platform]}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setMode(platform, "automatic");
                setConfirming(false);
              }}
              className="rounded-md bg-asphalt px-4 py-2 font-bold text-paint hover:bg-asphalt-soft"
            >
              I understand, connect {PLATFORMS[platform].name}
            </button>
            <button onClick={() => setConfirming(false)} className="rounded-md px-4 py-2 font-bold hover:bg-paint">
              Keep using screenshots
            </button>
          </div>
          <p className="mt-3 text-sm text-asphalt-soft">
            In this example nothing is connected. A real connection would open Argyle&apos;s sign-in screen.
          </p>
        </div>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div>
          {mode === "automatic" ? (
            <>
              <p className="flex flex-wrap items-center gap-2 font-semibold">
                <Pill tone="good">Connected</Pill> Last synced {LAST_SYNC}
              </p>
              <p className="mt-3 leading-relaxed text-asphalt-soft">
                Reads your trips, pay and tips, plus{" "}
                {metrics
                  .filter((m) => m.fromConnection)
                  .map((m) => m.label.toLowerCase())
                  .join(", ")}
                . Which numbers each app returns is still being confirmed with Argyle.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-asphalt-soft">{RISK[platform]}</p>
            </>
          ) : (
            <>
              <p className="flex flex-wrap items-center gap-2 font-semibold">
                <Pill tone={stale ? "warn" : "neutral"}>{stale ? "Out of date" : "By screenshot"}</Pill>
                Last screenshot {sentWhen(age)}
              </p>
              <p className="mt-3 leading-relaxed text-asphalt-soft">
                Nothing signs in to your {PLATFORMS[platform].name} account. Send a screenshot of
                your ratings screen once a week, or when we tell you a number is close to a line.
              </p>
            </>
          )}
        </div>

        <div className="lg:border-l lg:border-curb lg:pl-6">
          {needScreenshot.length > 0 ? (
            <>
              <p className="mb-3 font-semibold">
                {mode === "automatic" ? "Not returned by the connection, so from your screenshot: " : "From your screenshot: "}
                <span className="font-normal text-asphalt-soft">
                  {needScreenshot.map((m) => m.label.toLowerCase()).join(", ")}
                </span>
              </p>
              <ScreenshotFlow platform={platform} metrics={needScreenshot} />
            </>
          ) : (
            <p className="text-asphalt-soft">The connection returns every number we track for this app.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function NotAdded({ platform }: { platform: PlatformId }) {
  const { addApp } = useDemoState();
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-dashed border-curb px-5 py-4">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight">{PLATFORMS[platform].name}</h2>
        <p className="text-asphalt-soft">Not added. You told us you don&apos;t drive for {PLATFORMS[platform].name}.</p>
      </div>
      <button
        type="button"
        onClick={() => addApp(platform)}
        className="rounded-md border-2 border-asphalt px-4 py-[6px] font-bold hover:bg-paint"
      >
        Add {PLATFORMS[platform].name}
      </button>
    </section>
  );
}

export function Connections() {
  const [reminder, setReminder] = useState(true);
  const { apps, profile } = useDemoState();
  return (
    <div className="space-y-5">
      {PLATFORM_IDS.filter((p) => apps.includes(p)).map((p) => (
        <PlatformCard key={p} platform={p} />
      ))}
      {PLATFORM_IDS.filter((p) => !apps.includes(p)).map((p) => (
        <NotAdded key={p} platform={p} />
      ))}

      <section className="grid gap-6 rounded-lg bg-paint px-5 py-5 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-extrabold">Weekly reminder</h2>
          <label className="mt-3 flex items-start gap-3">
            <input
              type="checkbox"
              checked={reminder}
              onChange={(e) => setReminder(e.target.checked)}
              className="mt-1 h-5 w-5 accent-[var(--color-sign)]"
            />
            <span className="leading-relaxed">
              Remind me on Sundays at 10 AM to send screenshots for my manual apps.
              <span className="block text-sm text-asphalt-soft">
                By text or notification. Takes about two minutes.
              </span>
            </span>
          </label>
        </div>
        <div>
          <h2 className="text-lg font-extrabold">Other apps</h2>
          <p className="mt-3 leading-relaxed text-asphalt-soft">
            {profile?.otherApps.length
              ? `You added ${profile.otherApps.join(", ")}. They're tracked by screenshot: Shiftsure reads any ratings or earnings screen. Their sample data isn't part of this example yet.`
              : `${EXTRA_APPS.join(", ")} can be tracked by screenshot. Shiftsure reads any ratings or earnings screen. Adding them isn't part of this example yet.`}
          </p>
        </div>
      </section>
    </div>
  );
}

