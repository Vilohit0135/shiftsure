import type { Metadata } from "next";
import { AskPanel } from "../_components/AskPanel";
import { PageHeader, Section } from "../_components/ui";

export const metadata: Metadata = { title: "Ask Shiftsure: Shiftsure example" };

export default function AskPage() {
  return (
    <>
      <PageHeader title="Ask Shiftsure">
        Ask in your own words. Claude answers from your trips, your standing on every app, the
        platforms&apos; published rules and your local law, and shows which fact each answer rests on.
      </PageHeader>
      <AskPanel />
      <Section title="What it can and can't see">
        <ul className="max-w-[70ch] list-disc space-y-1.5 pl-5 leading-relaxed">
          <li>It sees your numbers, computed by plain code from your own records. It doesn&apos;t make them up.</li>
          <li>It can&apos;t see live demand or surge in any app, or a platform&apos;s internal risk score. No app shares those.</li>
          <li>It gives information, not legal advice.</li>
        </ul>
      </Section>
    </>
  );
}
