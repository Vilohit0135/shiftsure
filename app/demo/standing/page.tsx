import type { Metadata } from "next";
import { METRICS } from "@/lib/demo/standing";
import { StandingBoard } from "../_components/StandingBoard";
import { PageHeader } from "../_components/ui";

export const metadata: Metadata = { title: "Standing: Shiftsure example" };

export default function StandingPage() {
  return (
    <>
      <PageHeader title="Your standing">
        Every number the platforms use to judge your account, next to the line they publish. Only
        DoorDash publishes deactivation numbers; where a platform doesn&apos;t, we say so rather
        than guess. On each trend, a dashed red line is a deactivation minimum and a dashed grey line is a priority level.
      </PageHeader>
      <StandingBoard metrics={METRICS} />
    </>
  );
}
