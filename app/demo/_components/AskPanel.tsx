"use client";

import Link from "next/link";
import { useState } from "react";
import type { CopilotAnswer } from "@/lib/ai";
import { useDemoState } from "./DemoState";
import { Pill, type Tone } from "./ui";
import { AiBadge, postJson, useClaudeStatus } from "./useClaude";

const SUGGESTED = [
  "Which app should I open right now?",
  "Can I decline the next DoorDash order?",
  "How do I earn more next week without working longer?",
  "What should I do if Lyft deactivates me?",
];

const SOURCE_TONE: Record<CopilotAnswer["facts"][number]["source"], Tone> = {
  "your trips": "good",
  "your standing": "info",
  "platform rule": "neutral",
  "local law": "neutral",
  estimate: "warn",
};

type Turn = { question: string; answer?: CopilotAnswer; error?: string };

export function AskPanel() {
  const { modes, values, name } = useDemoState();
  const claude = useClaudeStatus();
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    setBusy(true);
    setQuestion("");
    setTurns((t) => [{ question: text }, ...t]);
    try {
      const answer = await postJson<CopilotAnswer>("/api/ask", { question: text, state: { name, modes, values } });
      setTurns((t) => [{ question: text, answer }, ...t.slice(1)]);
    } catch (e) {
      setTurns((t) => [{ question: text, error: e instanceof Error ? e.message : "Something went wrong." }, ...t.slice(1)]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
        className="rounded-lg bg-paint px-5 py-5"
      >
        <label htmlFor="ask" className="text-lg font-extrabold">
          Ask about your apps, your hours or your standing
        </label>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            id="ask"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={500}
            placeholder="Should I take Uber or DoorDash tonight?"
            className="flex-1 rounded-md border-2 border-curb bg-paint px-3 py-2"
          />
          <button
            type="submit"
            disabled={busy || !question.trim()}
            className="rounded-md bg-sign px-5 py-2 font-bold text-paint hover:bg-sign-dark disabled:opacity-50"
          >
            {busy ? "Thinking…" : "Ask"}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTED.map((s) => (
            <button
              key={s}
              type="button"
              disabled={busy}
              onClick={() => ask(s)}
              className="rounded-full border-2 border-curb px-3 py-1 text-sm font-semibold hover:border-asphalt disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-asphalt-soft">
          {claude === null
            ? ""
            : claude
              ? "Answers come from Claude, using only your numbers."
              : "Claude isn't set up on this server, so answers are prepared demo answers built from the same numbers."}
        </p>
      </form>

      <div className="mt-6 space-y-4" aria-live="polite">
        {turns.map((t, i) => (
          <article key={turns.length - i} className="rounded-lg bg-paint px-5 py-5">
            <p className="font-bold text-asphalt-soft">{t.question}</p>
            {!t.answer && !t.error && <p className="mt-2 font-semibold">Reading your numbers…</p>}
            {t.error && <p className="mt-2 font-semibold text-stop">{t.error}</p>}
            {t.answer && (
              <>
                <p className="mt-2 max-w-[68ch] text-lg leading-relaxed">{t.answer.answer}</p>
                {t.answer.facts.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {t.answer.facts.map((f) => (
                      <li key={f.text} className="flex flex-wrap items-baseline gap-2">
                        <Pill tone={SOURCE_TONE[f.source]}>{f.source}</Pill>
                        <span>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {t.answer.caveat && <p className="mt-3 text-sm text-asphalt-soft">{t.answer.caveat}</p>}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <AiBadge source={t.answer.source} notice={t.answer.notice} />
                  {t.answer.nextStep && (
                    <Link
                      href={t.answer.nextStep.href}
                      className="rounded-md bg-asphalt px-4 py-2 font-bold text-paint hover:bg-asphalt-soft"
                    >
                      {t.answer.nextStep.label}
                    </Link>
                  )}
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
