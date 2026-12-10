import type { Metadata } from "next";
import { appealData } from "@/lib/demo/appeal";
import { AppealFlow } from "../_components/AppealFlow";
import { PageHeader } from "../_components/ui";

export const metadata: Metadata = { title: "Appeal: Shiftsure example" };

export default function AppealPage() {
  const data = appealData();

  return (
    <>
      <PageHeader title="I was deactivated">
        Answer three questions and get an appeal pack: a cover letter, your evidence, your rights
        under local law, and what to do next. Appeal as early as you can: some local laws set
        deadlines.
      </PageHeader>
      <AppealFlow data={data} />
    </>
  );
}
