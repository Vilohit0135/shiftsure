import { DEMO_NOW } from "@/lib/demo/core";
import { METRICS } from "@/lib/demo/standing";
import { disputableTrips, earningsSummary, rankForSlot } from "@/lib/demo/trips";
import { WorkerName } from "./_components/DemoState";
import { TodayView } from "./_components/TodayView";
import { PageHeader } from "./_components/ui";

const SHIFT_HOURS = [17, 18, 19];
const TONIGHT = [17, 18, 19, 20, 21];

export default function TodayPage() {
  const dow = DEMO_NOW.dow;
  const disputes = disputableTrips().map((t) => ({
    id: t.id,
    platform: t.platform,
    daysAgo: t.daysAgo,
    text: t.disputable!,
  }));

  return (
    <>
      <PageHeader
        title={
          <>
            Good evening, <WorkerName />
          </>
        }
      >
        Here&apos;s where your apps usually pay you best for the next few hours, and anything
        that needs your attention before you go online.
      </PageHeader>

      <TodayView
        dow={dow}
        shiftHours={SHIFT_HOURS}
        ranking={rankForSlot(dow, SHIFT_HOURS)}
        tonight={TONIGHT.map((h) => ({ hour: h, ranking: rankForSlot(dow, [h]) }))}
        summary={earningsSummary(28)}
        metrics={METRICS}
        disputes={disputes}
      />
    </>
  );
}
