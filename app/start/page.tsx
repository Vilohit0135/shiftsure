import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/GuideSign";
import { Onboarding } from "./Onboarding";

export const metadata: Metadata = { title: "Sign up: Shiftsure example" };

export default function StartPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/">
          <Wordmark className="text-xl" />
        </Link>
        <span className="text-sm font-semibold text-asphalt-soft">About 2 minutes</span>
      </header>
      <main className="flex-1">
        <Onboarding />
      </main>
    </div>
  );
}
