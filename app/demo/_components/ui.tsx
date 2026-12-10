// Small shared pieces for the example dashboard.

export function PageHeader({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      {children && <p className="mt-3 max-w-[68ch] leading-relaxed text-asphalt-soft">{children}</p>}
    </header>
  );
}

export function Section({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
        {aside && <div className="text-sm text-asphalt-soft">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

export type Tone = "good" | "warn" | "risk" | "neutral" | "info";

const TONE: Record<Tone, string> = {
  good: "bg-sign-pale text-sign-dark",
  warn: "bg-lane-pale text-asphalt",
  risk: "bg-stop-pale text-stop",
  neutral: "bg-concrete text-asphalt-soft",
  info: "bg-concrete text-asphalt",
};

const MARK: Record<Tone, string> = {
  good: "bg-sign",
  warn: "bg-lane",
  risk: "bg-stop",
  neutral: "bg-asphalt-soft",
  info: "bg-asphalt",
};

/** A status label: colour plus a shape plus words, never colour alone. */
export function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-sm font-semibold ${TONE[tone]}`}>
      <span className={`h-2 w-2 ${tone === "risk" ? "rotate-45" : "rounded-full"} ${MARK[tone]}`} aria-hidden="true" />
      {children}
    </span>
  );
}
