import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/GuideSign";
import { DemoNav } from "./_components/DemoNav";
import { ExampleBanner, WorkerCard, WorkerLine } from "./_components/Worker";

export const metadata: Metadata = {
  title: "Example dashboard: Shiftsure",
};

export default function DemoLayout({ children }: LayoutProps<"/demo">) {
  return (
    <>
      <ExampleBanner />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10">
        <aside className="lg:sticky lg:top-6 lg:w-52 lg:shrink-0 lg:self-start">
          <Link href="/" className="mb-6 hidden lg:block">
            <Wordmark className="text-lg" />
          </Link>
          <WorkerCard />
          <div className="mb-3 flex items-center justify-between lg:hidden">
            <Link href="/">
              <Wordmark className="text-lg" />
            </Link>
            <WorkerLine />
          </div>
          <DemoNav />
        </aside>
        <main className="min-w-0 flex-1 pb-16">{children}</main>
      </div>
    </>
  );
}
