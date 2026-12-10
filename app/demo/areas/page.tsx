import type { Metadata } from "next";
import { AreaExplorer } from "../_components/AreaExplorer";
import { PageHeader } from "../_components/ui";

export const metadata: Metadata = { title: "Busy areas: Shiftsure example" };

export default function AreasPage() {
  return (
    <>
      <PageHeader title="Where it's usually busy">
        How busy each part of Seattle usually is for each kind of work, at the day and time you
        pick. This is a pattern from past weeks, not a live map: Uber, Lyft, DoorDash and
        Instacart don&apos;t share live demand with anyone.
      </PageHeader>

      <AreaExplorer />

      <div className="mt-8 max-w-[72ch] space-y-3 rounded-lg border-l-[6px] border-asphalt-soft bg-paint px-5 py-4 text-sm leading-relaxed text-asphalt-soft">
        <p className="font-bold text-asphalt">Where these patterns will come from</p>
        <p>
          In this example they come from a model. In Shiftsure, rides will start from public trip
          records where cities publish them, as NYC and Chicago do, and every kind of work will use
          pooled, anonymous trips from Shiftsure workers once enough people in a city join. Until
          then, each figure is labeled as an estimate.
        </p>
        <p>
          The app split stays coarse on purpose: Uber and Lyft share one rides pattern until we
          have enough trips from each to tell them apart.
        </p>
      </div>
    </>
  );
}
