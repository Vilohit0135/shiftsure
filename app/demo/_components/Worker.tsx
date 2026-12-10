"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PLATFORMS, WORKER, type PlatformId } from "@/lib/demo/core";
import { useDemoState } from "./DemoState";

export function ExampleBanner() {
  const { profile, name } = useDemoState();
  return (
    <div className="bg-lane px-5 py-2 text-center text-sm font-semibold text-asphalt">
      {profile ? (
        <>
          Your account, filled with made-up trip data. It&apos;s Thursday, December 10, 5:30 PM in Seattle,
          and you&apos;re about to start a shift.
        </>
      ) : (
        <>
          Example with made-up data. It&apos;s Thursday, December 10, 5:30 PM in Seattle, and {name} is about to
          start a shift.{" "}
          <Link href="/start" className="underline underline-offset-4">
            Sign up as a new worker instead
          </Link>
        </>
      )}
    </div>
  );
}

export function WorkerCard() {
  const { name, apps, profile, reset } = useDemoState();
  const router = useRouter();
  return (
    <div className="mb-5 hidden rounded-md bg-paint px-3 py-3 text-sm lg:block">
      <p className="font-bold">{name}</p>
      <p className="text-asphalt-soft">
        {WORKER.city}, Washington
      </p>
      <p className="text-asphalt-soft">{apps.map((p) => PLATFORMS[p].name).join(", ")}</p>
      {profile?.otherApps.length ? (
        <p className="text-asphalt-soft">By screenshot: {profile.otherApps.join(", ")}</p>
      ) : null}
      <button
        type="button"
        onClick={() => {
          reset();
          router.push("/start");
        }}
        className="mt-2 font-semibold underline underline-offset-4"
      >
        {profile ? "Start over" : "Sign up as a new worker"}
      </button>
    </div>
  );
}

export function WorkerLine() {
  const { name } = useDemoState();
  return (
    <span className="text-sm text-asphalt-soft">
      {name}, {WORKER.city}
    </span>
  );
}

/** Shows its children only if the worker added this app at sign-up. */
export function OnlyMyApp({ platform, children }: { platform: PlatformId; children: React.ReactNode }) {
  const { apps } = useDemoState();
  return apps.includes(platform) ? children : null;
}

/** Says so when the example plan uses apps this worker didn't add. */
export function PlanNote({ planApps }: { planApps: PlatformId[] }) {
  const { apps, profile } = useDemoState();
  const missing = planApps.filter((p) => !apps.includes(p));
  if (!profile || missing.length === 0) return null;
  return (
    <p className="mb-6 rounded-lg border-l-[6px] border-lane bg-lane-pale px-5 py-4 leading-relaxed">
      This plan comes from the example worker&apos;s week, which includes{" "}
      {missing.map((p) => PLATFORMS[p].name).join(" and ")}. Yours is built from your own trips once
      Shiftsure has two weeks of them.
    </p>
  );
}
