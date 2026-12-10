"use client";

import { useState } from "react";
import { buildLetter, type AppealData } from "@/lib/demo/appeal";
import { PLATFORMS, PLATFORM_IDS, areaName, dayLabel, longDate, timeLabel, type PlatformId } from "@/lib/demo/core";
import { APPEAL_CHANNEL, REASONS, type Reason } from "@/lib/demo/laws";
import type { AppealDraft } from "@/lib/ai";
import { useDemoState } from "./DemoState";
import { AiBadge, postJson } from "./useClaude";

export function AppealFlow({ data }: { data: AppealData }) {
  const { name, apps } = useDemoState();
  const [platform, setPlatform] = useState<PlatformId | null>(null);
  const [daysAgo, setDaysAgo] = useState(0);
  const [reason, setReason] = useState<Reason>("No reason given");
  const [message, setMessage] = useState("");
  const [built, setBuilt] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<AppealDraft | null>(null);
  const [writing, setWriting] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);

  const reset = () => {
    setPlatform(null);
    setBuilt(false);
    setCopied(false);
    setDraft(null);
    setDraftError(null);
    setMessage("");
    setReason("No reason given");
    setDaysAgo(0);
  };

  if (!platform) {
    return (
      <div className="rounded-lg bg-paint px-5 py-5">
        <h2 className="text-xl font-extrabold">Which app deactivated you?</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {PLATFORM_IDS.filter((p) => apps.includes(p)).map((p) => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className="rounded-md border-2 border-asphalt px-4 py-3 text-left font-bold hover:bg-concrete"
            >
              {PLATFORMS[p].name}
              <span className="block text-sm font-normal text-asphalt-soft">{PLATFORMS[p].work}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const d = data[platform];

  if (!built) {
    return (
      <form
        className="rounded-lg bg-paint px-5 py-5"
        onSubmit={(e) => {
          e.preventDefault();
          setBuilt(true);
        }}
      >
        <h2 className="text-xl font-extrabold">Three questions about your {PLATFORMS[platform].name} deactivation</h2>
        <div className="mt-5 grid max-w-2xl gap-5">
          <label className="block">
            <span className="font-semibold">When were you deactivated?</span>
            <select
              value={daysAgo}
              onChange={(e) => setDaysAgo(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-2 border-curb bg-paint px-3 py-2"
            >
              {Array.from({ length: 7 }, (_, i) => (
                <option key={i} value={i}>
                  {dayLabel(i)}, {longDate(i)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-semibold">What reason did {PLATFORMS[platform].name} give?</span>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as Reason)}
              className="mt-1 block w-full rounded-md border-2 border-curb bg-paint px-3 py-2"
            >
              {REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="font-semibold">Paste the message they sent you</span>
            <span className="block text-sm text-asphalt-soft">Optional, but it helps the letter answer it directly.</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="mt-1 block w-full rounded-md border-2 border-curb bg-paint px-3 py-2"
            />
          </label>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="submit" className="rounded-md bg-stop px-5 py-2.5 font-bold text-paint hover:opacity-90">
            Build my appeal pack
          </button>
          <button type="button" onClick={reset} className="rounded-md px-4 py-2.5 font-bold hover:bg-concrete">
            Choose another app
          </button>
        </div>
      </form>
    );
  }

  const letter = draft?.letter ?? buildLetter(platform, d, daysAgo, reason, message, name);

  async function writeWithClaude() {
    setWriting(true);
    setDraftError(null);
    try {
      setDraft(await postJson<AppealDraft>("/api/appeal", { platform, daysAgo, reason, message, name }));
      setCopied(false);
    } catch (e) {
      setDraftError(e instanceof Error ? e.message : "The letter couldn't be written.");
    } finally {
      setWriting(false);
    }
  }
  const noticeDeadline = d.law.id === "seattle" ? longDate(daysAgo - 90) : null;

  return (
    <div className="space-y-6">
      <div className="rounded-lg border-l-[6px] border-stop bg-stop-pale px-5 py-4">
        <p className="font-bold text-stop">Example only, not legal advice</p>
        <p className="mt-1 max-w-[70ch] leading-relaxed">
          This pack shows what Shiftsure would prepare. The templates and the legal summaries still
          need a lawyer&apos;s review. You review everything and send it yourself.
        </p>
      </div>

      <section className="rounded-lg bg-paint px-5 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">1. Your cover letter</h2>
          <div className="flex flex-wrap gap-2">
            {!draft && (
              <button
                onClick={writeWithClaude}
                disabled={writing}
                className="rounded-md bg-sign px-4 py-2 font-bold text-paint hover:bg-sign-dark disabled:opacity-60"
              >
                {writing ? "Claude is writing…" : "Write it with Claude"}
              </button>
            )}
            <button
              onClick={() => {
                navigator.clipboard?.writeText(letter).then(() => setCopied(true));
              }}
              className="rounded-md bg-asphalt px-4 py-2 font-bold text-paint hover:bg-asphalt-soft"
            >
              {copied ? "Copied" : "Copy the letter"}
            </button>
          </div>
        </div>
        <div className="mt-2 space-y-1">
          {draft ? (
            <AiBadge
              source={draft.source}
              notice={draft.notice ?? "Written by Claude from your record, your evidence and your local law. Check every fact before you send it."}
            />
          ) : (
            <p className="text-sm text-asphalt-soft">
              The template letter. Claude can rewrite it to answer {PLATFORMS[platform].name}&apos;s message directly.
            </p>
          )}
          {draftError && <p className="text-sm font-semibold text-stop">{draftError}</p>}
          {draft?.statedReason && (
            <p className="text-sm">
              <span className="font-semibold">What their message says:</span> {draft.statedReason}
            </p>
          )}
        </div>
        <pre className="mt-4 max-w-[75ch] whitespace-pre-wrap rounded-md bg-concrete px-5 py-4 font-sans leading-relaxed">
          {letter}
        </pre>
        {draft && draft.toCheck.length > 0 && (
          <div className="mt-4 max-w-[75ch] rounded-md border-l-[6px] border-lane bg-lane-pale px-4 py-3">
            <p className="font-bold">Check before you send</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {draft.toCheck.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="rounded-lg bg-paint px-5 py-5">
        <h2 className="text-xl font-extrabold">2. Your evidence</h2>
        <p className="mt-1 text-asphalt-soft">
          From your evidence log: the last 30 days of problem trips on {PLATFORMS[platform].name}, with
          your notes. Attach these to the appeal.
        </p>
        {d.evidence.length ? (
          <ul className="mt-4 divide-y divide-curb">
            {d.evidence.map((t) => (
              <li key={t.id} className="py-3">
                <p className="font-semibold">
                  {longDate(t.daysAgo)}, {timeLabel(t.hour, t.minute)}, {areaName(t.area)}:{" "}
                  {t.status === "cancelled" ? "cancelled" : "unassigned"}
                  {t.waitMinutes ? ` after a ${t.waitMinutes}-minute wait` : ""}
                </p>
                {t.disputable && <p className="text-asphalt-soft">{t.disputable}</p>}
                {t.note && <p className="text-sm text-asphalt-soft">Your note: &ldquo;{t.note}&rdquo;</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4">No problem trips in the last 30 days. Your clean record is evidence too.</p>
        )}
        <p className="mt-3 text-sm text-asphalt-soft">
          Also attached: a summary of {d.trips90} completed {PLATFORMS[platform].kind === "rides" ? "rides" : "orders"} in the
          last 90 days and your current {d.ratingLabel.toLowerCase()}.
        </p>
      </section>

      <section className="rounded-lg bg-paint px-5 py-5">
        <h2 className="text-xl font-extrabold">3. Your rights</h2>
        <p className="mt-1 font-semibold">{d.law.name}</p>
        <p className="text-asphalt-soft">
          {d.law.covers} {d.law.inForce}
        </p>
        <ul className="mt-3 max-w-[72ch] list-disc space-y-1.5 pl-5 leading-relaxed">
          {d.law.rights.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="mt-3 font-semibold">{d.law.deadline}</p>
        <p className="mt-2 text-sm text-asphalt-soft">Still to confirm with a lawyer: {d.law.toConfirm}</p>
      </section>

      <section className="rounded-lg bg-paint px-5 py-5">
        <h2 className="text-xl font-extrabold">4. What to do next</h2>
        <ol className="mt-3 max-w-[72ch] list-decimal space-y-2 pl-5 leading-relaxed">
          <li>
            <span className="font-semibold">Send the letter and evidence today.</span> {APPEAL_CHANNEL[platform]}
          </li>
          {d.law.id === "seattle" ? (
            <li>
              <span className="font-semibold">Ask for the records behind the decision</span> in the same message. The
              letter already does this.
            </li>
          ) : (
            <li>
              <span className="font-semibold">Ask for the written reason and policy</span> if the message didn&apos;t
              include them. The letter already does this.
            </li>
          )}
          <li>
            <span className="font-semibold">Note your deadline.</span>{" "}
            {noticeDeadline
              ? `Ask for reconsideration by ${noticeDeadline} at the latest.`
              : "The appeal deadline under Washington law still needs confirming, so send your appeal now."}
          </li>
          <li>
            <span className="font-semibold">No answer in 14 days?</span> Contact the {d.law.help}. They can explain
            your options. A list of lawyers and worker groups will be in the app.
          </li>
          <li>
            <span className="font-semibold">Tell Shiftsure how it went.</span> Outcomes improve the templates for
            everyone.
          </li>
        </ol>
      </section>

      <button onClick={reset} className="rounded-md border-2 border-asphalt px-4 py-2 font-bold hover:bg-paint">
        Start a different appeal
      </button>
    </div>
  );
}
