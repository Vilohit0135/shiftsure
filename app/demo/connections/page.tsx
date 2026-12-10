import type { Metadata } from "next";
import { Connections } from "../_components/Connections";
import { PageHeader } from "../_components/ui";

export const metadata: Metadata = { title: "Connections: Shiftsure example" };

export default function ConnectionsPage() {
  return (
    <>
      <PageHeader title="How your apps connect">
        Pick, for each app, whether Shiftsure reads your numbers automatically or from screenshots
        you send. Automatic is no effort but signs in as you; manual takes about two minutes a
        week and never touches your account. Switch any time.
      </PageHeader>
      <Connections />
    </>
  );
}
