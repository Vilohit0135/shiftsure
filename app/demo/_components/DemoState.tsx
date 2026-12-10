"use client";

// Example-wide state: the worker's profile from onboarding, how each app
// connects, when its last screenshot was sent, and numbers the worker
// confirmed from a screenshot. Saved in this browser only, so a visitor can
// sign up, leave and come back. Nothing is sent to a server.

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { PLATFORM_IDS, WORKER, type PlatformId } from "@/lib/demo/core";
import { DEFAULT_MODES, DEFAULT_SCREENSHOT_AGE, type Mode } from "@/lib/demo/standing";

export type Profile = {
  name: string;
  phone: string;
  apps: PlatformId[];
  otherApps: string[];
  alerts: { push: boolean; text: boolean; quiet: boolean };
};

type Stored = {
  profile: Profile | null;
  modes: Record<PlatformId, Mode>;
  screenshotAge: Record<PlatformId, number>;
  values: Record<string, number>;
};

const KEY = "shiftsure-example-v1";
const DEFAULTS: Stored = { profile: null, modes: DEFAULT_MODES, screenshotAge: DEFAULT_SCREENSHOT_AGE, values: {} };

let cache: Stored | null = null;
const listeners = new Set<() => void>();

function read(): Stored {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Stored>) : {};
    cache = { ...DEFAULTS, ...parsed, modes: { ...DEFAULT_MODES, ...parsed.modes } };
  } catch {
    cache = DEFAULTS;
  }
  return cache;
}

function write(next: Stored) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private browsing or storage full: keep it in memory.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

type DemoState = Stored & {
  /** The worker's first name: from onboarding, or the example worker's. */
  name: string;
  /** The apps the worker added; all four until they onboard. */
  apps: PlatformId[];
  setMode: (p: PlatformId, m: Mode) => void;
  confirmScreenshot: (p: PlatformId, values: Record<string, number>) => void;
  saveProfile: (p: Profile) => void;
  addApp: (p: PlatformId) => void;
  reset: () => void;
};

const Ctx = createContext<DemoState | null>(null);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(subscribe, read, () => DEFAULTS);

  const state = useMemo<DemoState>(
    () => ({
      ...stored,
      name: stored.profile?.name || WORKER.name,
      apps: stored.profile?.apps.length ? stored.profile.apps : PLATFORM_IDS,
      setMode: (p, m) => write({ ...read(), modes: { ...read().modes, [p]: m } }),
      confirmScreenshot: (p, v) =>
        write({ ...read(), screenshotAge: { ...read().screenshotAge, [p]: 0 }, values: { ...read().values, ...v } }),
      saveProfile: (profile) => write({ ...read(), profile }),
      addApp: (p) => {
        const s = read();
        if (s.profile && !s.profile.apps.includes(p)) write({ ...s, profile: { ...s.profile, apps: [...s.profile.apps, p] } });
      },
      reset: () => write(DEFAULTS),
    }),
    [stored],
  );

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export function useDemoState() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useDemoState must be used inside DemoStateProvider");
  return s;
}

/** The worker's first name, for server-rendered pages. */
export function WorkerName() {
  return <>{useDemoState().name}</>;
}
