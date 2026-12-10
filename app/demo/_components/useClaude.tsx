"use client";

import { useEffect, useState } from "react";

/** Whether this server runs the AI features on Claude (true), in demo mode (false), or hasn't said yet (null). */
export function useClaudeStatus() {
  const [claude, setClaude] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    fetch("/api/status")
      .then((r) => r.json())
      .then((d: { claude: boolean }) => live && setClaude(d.claude))
      .catch(() => live && setClaude(false));
    return () => {
      live = false;
    };
  }, []);
  return claude;
}

/** POSTs JSON and returns the parsed body, or throws with the server's message. */
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({ error: "The server sent an answer that couldn't be read." }));
  if (!res.ok || data.error) throw new Error(data.error ?? `Request failed (${res.status}).`);
  return data as T;
}

export function AiBadge({ source, notice }: { source: "claude" | "demo"; notice?: string }) {
  return (
    <p className="text-sm text-asphalt-soft">
      <span
        className={`mr-2 inline-block rounded px-1.5 py-0.5 text-xs font-bold ${
          source === "claude" ? "bg-asphalt text-paint" : "bg-concrete text-asphalt"
        }`}
      >
        {source === "claude" ? "Claude" : "Demo mode"}
      </span>
      {notice ?? (source === "claude" ? "Written by Claude from your numbers. Check it before you act on it." : "")}
    </p>
  );
}
