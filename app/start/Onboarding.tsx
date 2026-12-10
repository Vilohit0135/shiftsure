"use client";

// Sign-up as a new worker, on the example's made-up data. Nothing leaves the
// browser: no texts are sent, no account is connected, and no password is asked for.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { DAY_NAMES, DEMO_NOW, EXTRA_APPS, PLATFORMS, PLATFORM_IDS, areaName, dollars, type PlatformId } from "@/lib/demo/core";
import { incomePlan } from "@/lib/demo/plan";
import { METRICS, formatValue, gapToLine, type Mode } from "@/lib/demo/standing";
import { rankForSlot, workRecord } from "@/lib/demo/trips";
import { RISK, ScreenshotFlow } from "../demo/_components/Connections";
import { useDemoState } from "../demo/_components/DemoState";

const STEPS = ["Your account", "Your apps", "How they connect", "Connect", "Your history", "Alerts"] as const;
const DEMO_CODE = "246810";

const button = "rounded-md bg-sign px-5 py-2.5 font-bold text-paint hover:bg-sign-dark disabled:cursor-not-allowed disabled:opacity-50";
const quiet = "rounded-md px-4 py-2.5 font-bold hover:bg-concrete";
const field = "mt-1 block w-full rounded-md border-2 border-curb bg-paint px-3 py-2";

export function Onboarding() {
  const router = useRouter();
  const demo = useDemoState();
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  // Step 1
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [city, setCity] = useState("seattle");
  const [agreed, setAgreed] = useState(false);
  // Step 2
  const [apps, setApps] = useState<PlatformId[]>([]);
  const [otherApps, setOtherApps] = useState<string[]>([]);
  // Step 3
  const [modes, setModes] = useState<Record<PlatformId, Mode>>(demo.modes);
  const [consent, setConsent] = useState<Partial<Record<PlatformId, boolean>>>({});
  // Step 4
  const [connected, setConnected] = useState<Partial<Record<PlatformId, boolean>>>({});
  const markConnected = useCallback((p: PlatformId) => setConnected((c) => ({ ...c, [p]: true })), []);
  // Step 6
  const [alerts, setAlerts] = useState({ push: true, text: false, quiet: true });

  useEffect(() => {
    heading.current?.focus();
  }, [step]);

  const digits = phone.replace(/\D/g, "");
  const phoneOk = digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
  const go = (n: number) => {
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  function finish() {
    demo.saveProfile({ name: name.trim(), phone, apps, otherApps, alerts });
    router.push("/demo");
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <Progress step={step} />
      <div className="mt-6 rounded-lg bg-paint px-5 py-6 sm:px-8 sm:py-8">
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-extrabold tracking-tight outline-none">
          {[
            "Create your account",
            "Which apps do you drive for?",
            "How should each app connect?",
            "Connect your apps",
            "Building your dashboard",
            "How should we reach you?",
          ][step]}
        </h1>

        {step === 0 && (
          <form
            className="mt-6 grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!codeSent) {
                if (phoneOk && name.trim()) setCodeSent(true);
                return;
              }
              if (code === DEMO_CODE && agreed) {
                demo.reset();
                go(1);
              }
            }}
          >
            <label className="block">
              <span className="font-semibold">First name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" className={field} />
            </label>
            <label className="block">
              <span className="font-semibold">Mobile number</span>
              <span className="block text-sm text-asphalt-soft">We sign you in with a code, so there&apos;s no password to remember.</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setCodeSent(false);
                }}
                placeholder="(206) 555-0142"
                autoComplete="tel"
                className={field}
              />
            </label>
            <label className="block">
              <span className="font-semibold">Where do you drive?</span>
              <select value={city} onChange={(e) => setCity(e.target.value)} className={field}>
                <option value="seattle">Seattle area</option>
                <option value="other">Somewhere else</option>
              </select>
              {city === "other" && (
                <span className="mt-2 block rounded-md bg-lane-pale px-3 py-2 text-sm">
                  Shiftsure starts in Seattle, where local law gives app workers appeal rights. Elsewhere you&apos;d join the
                  waiting list. This example continues with Seattle data.
                </span>
              )}
            </label>

            {codeSent && (
              <>
                <label className="block">
                  <span className="font-semibold">The 6-digit code we texted you</span>
                  <span className="block text-sm text-asphalt-soft">
                    This example doesn&apos;t send texts. Use <span className="font-bold text-asphalt">{DEMO_CODE}</span>.
                  </span>
                  <input
                    inputMode="numeric"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    autoComplete="one-time-code"
                    className={`${field} max-w-48 text-lg font-bold tracking-[0.3em]`}
                  />
                  {code.length === 6 && code !== DEMO_CODE && (
                    <span className="mt-1 block text-sm font-semibold text-stop">That code doesn&apos;t match. Use {DEMO_CODE}.</span>
                  )}
                </label>
                <label className="flex items-start gap-3">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 h-5 w-5 accent-[var(--color-sign)]" />
                  <span className="leading-relaxed">
                    I agree to the terms and privacy policy.
                    <span className="block text-sm text-asphalt-soft">
                      In short: your data is yours, we never sell it, and you can delete it any time. (Example; the real
                      documents need a lawyer.)
                    </span>
                  </span>
                </label>
              </>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" disabled={codeSent ? code !== DEMO_CODE || !agreed : !phoneOk || !name.trim()} className={button}>
                {codeSent ? "Verify and continue" : "Text me a code"}
              </button>
              {!codeSent && phone && !phoneOk && <span className="text-sm text-stop">Enter a 10-digit US number.</span>}
            </div>
          </form>
        )}

        {step === 1 && (
          <div className="mt-6">
            <p className="text-asphalt-soft">Pick every app you work on. You can add more later.</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {PLATFORM_IDS.map((p) => {
                const on = apps.includes(p);
                return (
                  <label
                    key={p}
                    className={`flex cursor-pointer items-start gap-3 rounded-md border-2 px-4 py-3 ${on ? "border-sign bg-sign-pale" : "border-curb"}`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => setApps((a) => (on ? a.filter((x) => x !== p) : PLATFORM_IDS.filter((x) => x === p || a.includes(x))))}
                      className="mt-1 h-5 w-5 accent-[var(--color-sign)]"
                    />
                    <span>
                      <span className="block font-bold">{PLATFORMS[p].name}</span>
                      <span className="text-sm text-asphalt-soft">{PLATFORMS[p].work}</span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="mt-6 font-semibold">Others, tracked by screenshot</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {EXTRA_APPS.map((a) => {
                const on = otherApps.includes(a);
                return (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setOtherApps((o) => (on ? o.filter((x) => x !== a) : [...o, a]))}
                    className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${on ? "border-sign bg-sign-pale" : "border-curb hover:border-asphalt"}`}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-asphalt-soft">
              The example&apos;s made-up trips cover Uber, Lyft, DoorDash and Instacart. Pick at least one of them to see
              your dashboard filled in.
            </p>
            <Nav back={() => go(0)} next={() => go(2)} disabled={!apps.length} />
          </div>
        )}

        {step === 2 && (
          <div className="mt-6">
            <p className="max-w-[62ch] leading-relaxed text-asphalt-soft">
              <span className="font-semibold text-asphalt">Automatic:</span> sign in once through Argyle, a data connection
              service, and your numbers update on their own. <span className="font-semibold text-asphalt">Manual:</span> send
              a screenshot once a week, about two minutes, and nothing touches your account. You can switch any time.
            </p>
            <div className="mt-5 space-y-4">
              {apps.map((p) => (
                <fieldset key={p} className="rounded-md border-2 border-curb px-4 py-4">
                  <legend className="px-1 text-lg font-extrabold">{PLATFORMS[p].name}</legend>
                  <div className="flex flex-wrap gap-2">
                    {(["automatic", "manual"] as const).map((m) => (
                      <label
                        key={m}
                        className={`cursor-pointer rounded-md px-4 py-2 font-bold focus-within:outline focus-within:outline-3 focus-within:outline-lane ${
                          modes[p] === m ? "bg-asphalt text-paint" : "bg-concrete hover:bg-curb"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`onb-${p}`}
                          className="sr-only"
                          checked={modes[p] === m}
                          onChange={() => setModes((x) => ({ ...x, [p]: m }))}
                        />
                        {m === "automatic" ? "Automatic" : "Manual"}
                        {p === "lyft" && m === "manual" && <span className="ml-2 text-xs font-semibold opacity-80">Suggested</span>}
                      </label>
                    ))}
                  </div>
                  {modes[p] === "automatic" ? (
                    <div className="mt-3 rounded-md bg-lane-pale px-3 py-3 text-sm leading-relaxed">
                      <p>{RISK[p]}</p>
                      <label className="mt-2 flex items-start gap-2 font-semibold">
                        <input
                          type="checkbox"
                          checked={!!consent[p]}
                          onChange={(e) => setConsent((c) => ({ ...c, [p]: e.target.checked }))}
                          className="mt-0.5 h-4 w-4 accent-[var(--color-sign)]"
                        />
                        I understand Argyle will sign in to my {PLATFORMS[p].name} account as me, to read my data only. I can
                        disconnect any time.
                      </label>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-asphalt-soft">
                      Weekly screenshots of your {PLATFORMS[p].name} ratings screen. Shiftsure reads the numbers; you confirm them.
                    </p>
                  )}
                </fieldset>
              ))}
            </div>
            <Nav
              back={() => go(1)}
              next={() => {
                apps.forEach((p) => demo.setMode(p, modes[p]));
                go(3);
              }}
              disabled={apps.some((p) => modes[p] === "automatic" && !consent[p])}
              hint={apps.some((p) => modes[p] === "automatic" && !consent[p]) ? "Tick the box under each automatic app, or switch it to manual." : undefined}
            />
          </div>
        )}

        {step === 3 && (
          <div className="mt-6 space-y-4">
            {apps.map((p) =>
              modes[p] === "automatic" ? (
                <ConnectCard key={p} platform={p} done={!!connected[p]} onDone={markConnected} />
              ) : (
                <section key={p} className="rounded-md border-2 border-curb px-4 py-4">
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-lg font-extrabold">{PLATFORMS[p].name}: send your first screenshot</h2>
                    {demo.screenshotAge[p] === 0 && <span className="font-semibold text-sign-dark">Done</span>}
                  </div>
                  {demo.screenshotAge[p] === 0 ? (
                    <p className="text-asphalt-soft">Numbers confirmed. We&apos;ll remind you next week.</p>
                  ) : (
                    <ScreenshotFlow platform={p} metrics={METRICS.filter((m) => m.platform === p)} />
                  )}
                </section>
              ),
            )}
            <p className="text-sm text-asphalt-soft">
              For your full history, Shiftsure also walks you through requesting each app&apos;s personal data download.
              Uber&apos;s usually arrives within a day.
            </p>
            <Nav
              back={() => go(2)}
              next={() => go(4)}
              nextLabel={apps.every((p) => (modes[p] === "automatic" ? connected[p] : demo.screenshotAge[p] === 0)) ? "Continue" : "Skip the rest for now"}
            />
          </div>
        )}

        {step === 4 && <History apps={apps} onNext={() => go(5)} onBack={() => go(3)} />}

        {step === 5 && (
          <div className="mt-6">
            <div className="space-y-3">
              <Toggle checked={alerts.push} onChange={(v) => setAlerts((a) => ({ ...a, push: v }))} title="Notifications in your browser">
                On Android, and on iPhone once you add Shiftsure to your home screen.
              </Toggle>
              <Toggle checked={alerts.text} onChange={(v) => setAlerts((a) => ({ ...a, text: v }))} title="Text messages">
                I agree to receive alert texts from Shiftsure at {phone || "my number"}. Up to 4 a day. Message and data rates
                may apply. Reply STOP to cancel, HELP for help. Not required to use Shiftsure.
              </Toggle>
              <Toggle checked={alerts.quiet} onChange={(v) => setAlerts((a) => ({ ...a, quiet: v }))} title="Quiet hours, 11 PM to 7 AM">
                Except when an account is put on hold. That can&apos;t wait.
              </Toggle>
            </div>
            <p className="mt-4 text-sm text-asphalt-soft">
              At most one alert a day per app, except account changes and things you can dispute.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={finish} className={button}>
                Open my dashboard
              </button>
              <button type="button" onClick={() => go(4)} className={quiet}>
                Back
              </button>
            </div>
          </div>
        )}
      </div>
      <p className="mt-4 text-center text-sm text-asphalt-soft">
        Example sign-up. Nothing leaves your browser, no texts are sent and no account is connected.{" "}
        <Link href="/demo" className="underline underline-offset-4">
          Skip to the finished example
        </Link>
      </p>
    </div>
  );
}

function Progress({ step }: { step: number }) {
  return (
    <div>
      <p className="text-sm font-semibold text-asphalt-soft">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>
      <ol className="mt-2 grid grid-cols-6 gap-1.5" aria-hidden="true">
        {STEPS.map((s, i) => (
          <li key={s} className={`h-2 rounded-sm ${i < step ? "bg-sign" : i === step ? "bg-lane" : "bg-curb"}`} />
        ))}
      </ol>
    </div>
  );
}

function Nav({ back, next, disabled, nextLabel = "Continue", hint }: { back: () => void; next: () => void; disabled?: boolean; nextLabel?: string; hint?: string }) {
  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={next} disabled={disabled} className={button}>
          {nextLabel}
        </button>
        <button type="button" onClick={back} className={quiet}>
          Back
        </button>
      </div>
      {hint && <p className="mt-2 text-sm text-asphalt-soft">{hint}</p>}
    </div>
  );
}

function Toggle({ checked, onChange, title, children }: { checked: boolean; onChange: (v: boolean) => void; title: string; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-md border-2 border-curb px-4 py-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 accent-[var(--color-sign)]" />
      <span>
        <span className="block font-bold">{title}</span>
        <span className="text-sm leading-relaxed text-asphalt-soft">{children}</span>
      </span>
    </label>
  );
}

/** A stand-in for Argyle's sign-in window. It never asks for a password: in the product, the worker signs in inside Argyle's own window. */
function ConnectCard({ platform, done, onDone }: { platform: PlatformId; done: boolean; onDone: (p: PlatformId) => void }) {
  const [phase, setPhase] = useState<"idle" | "window" | "reading">("idle");
  const record = workRecord(platform);
  const rating = METRICS.find((m) => m.platform === platform && m.unit === "stars")!;

  useEffect(() => {
    if (phase !== "reading") return;
    const t = setTimeout(() => {
      setPhase("idle");
      onDone(platform);
    }, 1600);
    return () => clearTimeout(t);
  }, [phase, onDone, platform]);

  return (
    <section className="rounded-md border-2 border-curb px-4 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold">{PLATFORMS[platform].name}</h2>
        {done ? (
          <span className="font-semibold text-sign-dark">
            Connected: {record.tripsAll} {PLATFORMS[platform].kind === "rides" ? "trips" : "orders"} in 90 days, {rating.label.toLowerCase()}{" "}
            {formatValue(rating, rating.value)}
          </span>
        ) : phase === "idle" ? (
          <button type="button" onClick={() => setPhase("window")} className="rounded-md bg-asphalt px-4 py-2 font-bold text-paint hover:bg-asphalt-soft">
            Connect {PLATFORMS[platform].name}
          </button>
        ) : null}
      </div>
      {phase === "window" && (
        <div className="mt-4 rounded-md border-2 border-asphalt bg-concrete px-4 py-4">
          <p className="text-sm font-semibold text-asphalt-soft">Argyle&apos;s secure window (simulated)</p>
          <p className="mt-2 leading-relaxed">
            In the product, Argyle&apos;s own window opens here and you sign in to {PLATFORMS[platform].name} there. Shiftsure
            never sees your password. Argyle shares your trips, pay and ratings, read-only.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => setPhase("reading")} className="rounded-md bg-sign px-4 py-2 font-bold text-paint hover:bg-sign-dark">
              Finish signing in (example)
            </button>
            <button type="button" onClick={() => setPhase("idle")} className="rounded-md px-4 py-2 font-bold hover:bg-paint">
              Cancel
            </button>
          </div>
        </div>
      )}
      {phase === "reading" && (
        <p className="mt-3 font-semibold" role="status">
          Reading 90 days of {PLATFORMS[platform].name} trips…
        </p>
      )}
    </section>
  );
}

/** The import, shown as it runs, then the first things the dashboard will say. */
function History({ apps, onNext, onBack }: { apps: PlatformId[]; onNext: () => void; onBack: () => void }) {
  const trips = apps.reduce((n, p) => n + workRecord(p).tripsAll, 0);
  const tracked = METRICS.filter((m) => apps.includes(m.platform));
  const tasks = [
    `Imported ${trips} trips and orders from the last 90 days`,
    `Checked ${tracked.length} numbers against each app's published rules, last checked December 8`,
    "Worked out what each app pays you, by day and hour",
    "Built your plan for next week",
  ];
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= tasks.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), 700);
    return () => clearTimeout(t);
  }, [shown, tasks.length]);

  const best = rankForSlot(DEMO_NOW.dow, [17, 18, 19]).find((r) => apps.includes(r.platform));
  const watch = METRICS.find((m) => {
    const g = gapToLine(m);
    return apps.includes(m.platform) && m.rule.kind === "deactivation" && g !== null && g <= m.margin;
  });
  const plan = incomePlan();
  const planFits = (["uber", "lyft", "doordash"] as PlatformId[]).every((p) => apps.includes(p));
  const ready = shown >= tasks.length;

  return (
    <div className="mt-6">
      <ul className="space-y-2" aria-live="polite">
        {tasks.map((t, i) => (
          <li key={t} className={`flex items-start gap-3 ${i < shown ? "" : "text-asphalt-soft opacity-50"}`}>
            <span className={`mt-1 h-4 w-4 shrink-0 rounded-sm ${i < shown ? "bg-sign" : "bg-curb"}`} aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
      </ul>

      {ready && (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {best && (
            <div className="rounded-md bg-sign px-4 py-4 text-paint">
              <p className="text-sm font-semibold text-paint/80">Tonight</p>
              <p className="mt-1 font-extrabold leading-snug">
                {PLATFORMS[best.platform].name} in {areaName(best.bestArea)}, about {dollars(best.perHour)} an hour
              </p>
              <p className="mt-1 text-sm text-paint/80">{DAY_NAMES[DEMO_NOW.dow]}s 5 to 8 PM</p>
            </div>
          )}
          <div className="rounded-md border-l-[6px] border-lane bg-concrete px-4 py-4">
            <p className="text-sm font-semibold text-asphalt-soft">To watch</p>
            <p className="mt-1 font-extrabold leading-snug">
              {watch
                ? `${PLATFORMS[watch.platform].name} ${watch.label.toLowerCase()} is ${formatValue(watch, watch.value)}, close to its ${watch.rule.threshold}% line`
                : "Nothing close to a line right now"}
            </p>
          </div>
          {planFits && (
            <div className="rounded-md bg-concrete px-4 py-4">
              <p className="text-sm font-semibold text-asphalt-soft">Next week</p>
              <p className="mt-1 font-extrabold leading-snug">+{dollars(plan.gain)} with the same hours</p>
              <p className="mt-1 text-sm text-asphalt-soft">About {Math.round(plan.percent)}% more</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onNext} disabled={!ready} className={button}>
          Continue
        </button>
        <button type="button" onClick={onBack} className={quiet}>
          Back
        </button>
      </div>
    </div>
  );
}
