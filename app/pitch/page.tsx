import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/GuideSign";
import { dollars } from "@/lib/demo/core";
import { incomePlan } from "@/lib/demo/plan";
import { MileMarker, RoadStrip } from "../_landing/parts";
import { MarketModel } from "./MarketModel";

export const metadata: Metadata = {
  title: "Shiftsure: investor pitch",
  description: "An AI copilot for gig workers who run several apps: earn more from their own data, and never lose an account unprepared.",
};

const CHAPTERS = [
  { id: "problem", title: "The problem" },
  { id: "product", title: "The product" },
  { id: "ai", title: "How AI drives it" },
  { id: "built", title: "Built and working" },
  { id: "market", title: "Market" },
  { id: "model", title: "Business model" },
  { id: "competition", title: "Competition" },
  { id: "moat", title: "Moat" },
  { id: "plan", title: "Plan" },
  { id: "risks", title: "Risks" },
  { id: "ask", title: "The ask" },
] as const;

const SOURCES = {
  multiapp: {
    label: "Boston University Platform Strategy Symposium, 2025 (paper 165)",
    href: "https://questromworld.bu.edu/platformstrategy/wp-content/uploads/sites/49/2025/07/PlatStrat2025_paper_165.pdf",
  },
  waiting: {
    label: "Cornell ILR, Seattle Uber and Lyft driver study, 2020, funded by Uber and Lyft",
    href: "https://news.cornell.edu/node/319632",
  },
  appeals: {
    label: "AALDEF survey of NYC drivers, reported by Documented, October 2025; Lyft disputes it",
    href: "https://documentedny.com/2025/10/29/majority-uber-lyft-drivers-deactivated-report-aaldef/",
  },
  gridwise: { label: "Gridwise website, self-reported user count", href: "https://gridwise.io" },
  shifttracker: { label: "ShiftTracker website: earnings heatmaps and multi-app comparison", href: "https://shifttrackerapp.com/faq" },
  gigledger: { label: "GigLedger website: earnings, mileage and tax tracking", href: "https://gigledger.org/" },
  mystro: { label: "Mystro Driver, App Store listing: filters that accept and decline offers", href: "https://apps.apple.com/us/app/mystro-driver/id1524407919" },
  reinstara: { label: "Reinstara: how it works (appeals written from the deactivation notice)", href: "https://reinstara.com/how-it-works" },
};

const LAWS = [
  { when: "Jan 2023", where: "Washington State", what: "Rideshare drivers get the reason in writing and can appeal." },
  { when: "Sep 2024", where: "Massachusetts", what: "Uber and Lyft drivers get a written reason and an appeal, under a settlement." },
  { when: "Dec 2024", where: "Minnesota", what: "Rideshare drivers get notice and at least 30 days to appeal." },
  { when: "Jan 2025", where: "Seattle", what: "App workers get 14 days' notice, a human review and 90 days to challenge." },
  { when: "May 2025", where: "Colorado", what: "Rideshare companies must publish deactivation policies and give reasons." },
  { when: "Jan 2027", where: "New York City", what: "Just-cause protection for delivery workers is due, and challenged in court." },
];

type Status = "working" | "next" | "later";

const AI_JOBS: { job: string; does: string; status: Status; href?: string }[] = [
  {
    job: "Reads screenshots",
    does: "Reads the numbers on any app's ratings screen. The worker confirms each one. Covers any app from day one, with no parser per app.",
    status: "working",
    href: "/demo/connections",
  },
  {
    job: "Answers questions",
    does: "\"Can I decline this order?\" Answers from the worker's own numbers and the platform's rules, and lists the facts each answer rests on.",
    status: "working",
    href: "/demo/ask",
  },
  {
    job: "Writes appeals",
    does: "Reads the platform's deactivation message and writes a letter that answers it, with the worker's record, evidence and local rights.",
    status: "working",
    href: "/demo/appeal",
  },
  {
    job: "Explains the weekly plan",
    does: "Code finds the hours and apps that pay more; Claude explains the trade-offs in a sentence a driver can read between orders.",
    status: "working",
    href: "/demo/ask",
  },
  {
    job: "Reads data downloads",
    does: "Turns each platform's personal data download (CSV, JSON, PDF) into trip history, so a new worker starts with months of data.",
    status: "next",
  },
  {
    job: "Watches the rules",
    does: "An agent checks every platform's help pages and every new law weekly, and proposes changes to the rules library for a person to approve.",
    status: "next",
  },
  {
    job: "Logs evidence by voice",
    does: "\"Waited 15 minutes at the restaurant.\" A voice note becomes a dated note on the right trip.",
    status: "later",
  },
  {
    job: "Learns from appeal outcomes",
    does: "Which letters get accounts back, by platform and stated reason, fed back into the next appeal.",
    status: "later",
  },
];

const STATUS_LABEL: Record<Status, string> = { working: "Working in the example", next: "Next, in the build", later: "After launch" };

type Cell = { mark: "yes" | "no" | "some"; text: string };
const y = (text = "Yes"): Cell => ({ mark: "yes", text });
const n = (text = "None found"): Cell => ({ mark: "no", text });
const s = (text: string): Cell => ({ mark: "some", text });

const COMPETITION: { row: string; cells: [Cell, Cell, Cell, Cell, Cell] }[] = [
  { row: "Best times per app, from the worker's own trips", cells: [y("Yes, heatmaps"), n(), n(), n("No data"), y()] },
  { row: "City-wide demand from pooled trips", cells: [s("Gridwise"), n(), n(), n("No"), s("Once a city has users")] },
  { row: "Standing against each platform's rules", cells: [n(), n(), n(), n("No data"), y()] },
  { row: "A warning before a deactivation line", cells: [n(), n(), n(), n("No"), y()] },
  { row: "Advice that weighs pay against account risk", cells: [n(), n("Filters on pay only"), n(), s("Only if pasted in"), y()] },
  { row: "Evidence kept while you work", cells: [s("Trips and miles, for taxes"), n(), n("Starts from the notice"), n("No"), y("Every trip, from day one")] },
  { row: "An appeal answering the platform's message", cells: [n(), n(), y("Yes, after deactivation"), s("Generic, no evidence"), y("Within the hour, with proof")] },
];

export default function PitchPage() {
  const plan = incomePlan();
  return (
    <div className="flex flex-1 flex-col">
      <Cover gain={plan.gain} percent={plan.percent} />
      <Contents />
      <main className="flex-1">
        <Problem />
        <Product gain={plan.gain} />
        <Ai />
        <Built />
        <Market />
        <Model />
        <Competition />
        <Moat />
        <Plan />
        <Risks />
        <Ask />
      </main>
      <Footer />
    </div>
  );
}

function Chapter({ id, title, lead }: { id: (typeof CHAPTERS)[number]["id"]; title: string; lead?: React.ReactNode }) {
  const n = CHAPTERS.findIndex((c) => c.id === id) + 1;
  return (
    <div className="max-w-3xl">
      <p className="flex items-center gap-3 text-sm font-semibold text-asphalt-soft">
        <span className="guide-sign inline-block p-[3px]" aria-hidden="true">
          <span className="guide-sign-inner block border-2 px-2 py-0.5 text-base font-extrabold leading-tight">{n}</span>
        </span>
        <span>
          {n} of {CHAPTERS.length}
        </span>
      </p>
      <h2 id={id} className="mt-3 scroll-mt-20 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {lead && <div className="mt-5 max-w-[64ch] space-y-3 text-lg leading-relaxed text-asphalt-soft">{lead}</div>}
    </div>
  );
}

function Block({ children, tint = false }: { children: React.ReactNode; tint?: boolean }) {
  return (
    <section className={tint ? "border-y border-curb bg-paint" : ""}>
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-24">{children}</div>
    </section>
  );
}

function Cover({ gain, percent }: { gain: number; percent: number }) {
  return (
    <section className="bg-asphalt text-paint">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-6 sm:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Shiftsure home">
            <Wordmark className="text-xl text-paint" />
          </Link>
          <Link href="/demo" className="rounded-md bg-paint px-4 py-2 text-sm font-bold text-asphalt hover:bg-concrete">
            Open the example
          </Link>
        </div>
        <p className="mt-16 text-paint/70">Investor pitch, December 2026</p>
        <h1 className="mt-4 max-w-[20ch] text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-[4.2rem]">
          An AI copilot for people who drive for four apps at once.
        </h1>
        <p className="mt-8 max-w-[62ch] text-xl leading-relaxed text-paint/80">
          US drivers and delivery workers switch between Uber, Lyft, DoorDash and Instacart
          every shift, and any one of them can cut off their income without warning.
          Shiftsure uses AI to turn each worker&apos;s own data into a plan for every shift, a
          warning before every line, and an appeal within the hour if an account is lost.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/start" className="rounded-md bg-lane px-5 py-3 font-bold text-asphalt hover:opacity-90">
            Sign up as a worker
          </Link>
          <a href="#ai" className="rounded-md border-2 border-paint px-5 py-[10px] font-bold hover:bg-paint hover:text-asphalt">
            How AI drives it
          </a>
        </div>
        <p className="mt-10 max-w-[60ch] text-paint/70">
          In the example, the plan finds <span className="font-bold text-paint">+{dollars(gain)} a week</span> (about{" "}
          {Math.round(percent)}%) for a Seattle driver, with the same hours, from 90 days of trips.
        </p>
      </div>
      <RoadStrip />
    </section>
  );
}

function Contents() {
  return (
    <nav aria-label="Pitch contents" className="sticky top-0 z-20 border-b border-curb bg-concrete/95 backdrop-blur">
      <ol className="mx-auto flex w-full max-w-6xl gap-x-5 overflow-x-auto px-5 py-3 text-sm font-semibold sm:px-8">
        {CHAPTERS.map((c, i) => (
          <li key={c.id} className="shrink-0">
            <a href={`#${c.id}`} className="text-asphalt-soft hover:text-asphalt">
              <span className="tabular-nums">{i + 1}</span> {c.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Problem() {
  return (
    <Block>
      <Chapter
        id="problem"
        title="Workers run several apps to earn enough. Every app can cut them off."
        lead={
          <p>
            A multi-app worker makes the same two decisions every shift: which app to open, and
            what they can afford to turn down. Get the first wrong and they wait. Get the second
            wrong and an account, and a share of their income, is gone.
          </p>
        }
      />
      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
        <Evidence value="2 in 3" source={SOURCES.multiapp}>
          drivers on one large platform also worked other apps more often than not, switching when
          pay changed.
        </Evidence>
        <Evidence value="28%" unit="of time" source={SOURCES.waiting}>
          is spent waiting for a request by the typical Seattle driver. Knowing which app to open,
          and where, is money.
        </Evidence>
        <Evidence value="90%+" source={SOURCES.appeals}>
          of surveyed NYC drivers who appealed a deactivation stayed locked out.
        </Evidence>
        <Evidence value="1 of 4" unit="platforms" source={{ label: "Platform help pages, checked December 2026" }}>
          publishes the numbers it deactivates on. Only DoorDash does; Uber, Lyft and Instacart
          leave workers guessing.
        </Evidence>
      </div>

      <h3 className="mt-20 text-2xl font-extrabold tracking-tight">Why now: deactivation rights keep arriving</h3>
      <ol className="relative mt-8 max-w-4xl border-l-[6px] border-asphalt pl-8">
        {LAWS.map((l) => (
          <li key={l.where} className="relative pb-6 last:pb-0">
            <span
              className={`absolute -left-[45px] top-1 h-6 w-6 rounded-full border-[5px] border-concrete ${l.when === "Jan 2027" ? "bg-lane" : "bg-sign"}`}
              aria-hidden="true"
            />
            <p className="font-extrabold">
              {l.when}, {l.where}
              {l.when === "Jan 2027" && <span className="ml-2 font-semibold text-asphalt-soft">(pending)</span>}
            </p>
            <p className="mt-1 max-w-[70ch] text-asphalt-soft">{l.what}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-[70ch] leading-relaxed text-asphalt-soft">
        Each law sets a deadline the worker must meet with evidence. Every new one makes a prepared
        appeal worth more.
      </p>
    </Block>
  );
}

function Product({ gain }: { gain: number }) {
  return (
    <Block tint>
      <Chapter
        id="product"
        title="Earn more every shift. Stay safe on every app."
        lead={
          <p>
            Earnings apps track pay. Nothing we found tracks a worker&apos;s standing against each
            platform&apos;s rules. Shiftsure does both, so its advice can weigh one against the other.
          </p>
        }
      />
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        <Pillar color="bg-sign" title="Earn more" items={[
          "Which app to open for the next few hours, from what each has paid this worker",
          "Best times per app, by day and hour",
          `A weekly plan: same hours, more pay (+${dollars(gain)} a week in the example)`,
        ]} />
        <Pillar color="bg-lane" title="Stay safe" items={[
          "Standing on every app against its published minimum",
          "Alerts before a number crosses a line, and when something can be disputed",
          "An evidence log, and an appeal pack within the hour",
        ]} />
        <Pillar color="bg-asphalt" title="Just ask" items={[
          "Questions answered in plain words from the worker's own numbers",
          "Screenshots read for any app",
          "Every answer shows the facts it rests on",
        ]} />
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <figure className="rounded-lg border-2 border-curb px-6 py-6">
          <figcaption className="text-sm font-semibold text-asphalt-soft">Advice from earnings alone</figcaption>
          <blockquote className="mt-3 text-xl font-bold leading-snug text-asphalt-soft">
            Uber pays you best Downtown tonight. Keep DoorDash on too, so you&apos;re never waiting.
          </blockquote>
        </figure>
        <figure className="rounded-lg bg-sign px-6 py-6 text-paint">
          <figcaption className="text-sm font-semibold text-paint/80">Shiftsure: earnings and standing together</figcaption>
          <blockquote className="mt-3 text-xl font-bold leading-snug">
            Uber pays you best Downtown tonight. Keep DoorDash on too, but your completion rate is 1
            point above the line: decline any order you can&apos;t finish. Don&apos;t accept and drop it.
          </blockquote>
        </figure>
      </div>
    </Block>
  );
}

function Ai() {
  const flow = [
    { who: "AI", title: "Read", text: "Screenshots, data downloads, trip records and platform messages, in whatever format each app uses." },
    { who: "Code", title: "Compute", text: "Earnings per hour per app, standing against each rule, alerts and the weekly plan. Every number is plain arithmetic." },
    { who: "AI", title: "Advise", text: "Answers, plan explanations and appeal letters, written from those numbers and citing them." },
    { who: "Worker", title: "Decide", text: "Confirms every reading, reviews every letter, and makes every move. Shiftsure never acts on the account." },
  ];
  return (
    <Block>
      <Chapter
        id="ai"
        title="AI does the reading and the writing. Code does the math."
        lead={
          <>
            <p>
              Before large language models, this product needed a parser for every app&apos;s
              screens and files, rebuilt each time a layout changed, and a lawyer for every
              letter. Claude replaces both: one model reads any app&apos;s screen, answers in the
              worker&apos;s words, and writes an appeal tailored to the platform&apos;s message.
            </p>
            <p>
              What makes it trustworthy is where the AI stops. Thresholds, earnings and alerts are
              plain code, so a number is never invented, and every AI answer has to show the facts
              it used.
            </p>
          </>
        }
      />

      <ol className="mt-12 grid gap-3 md:grid-cols-4">
        {flow.map((f, i) => (
          <li
            key={f.title}
            className={`relative rounded-lg px-5 py-5 ${f.who === "AI" ? "bg-asphalt text-paint" : f.who === "Code" ? "bg-paint" : "bg-sign text-paint"}`}
          >
            <p className={`text-sm font-semibold ${f.who === "Code" ? "text-asphalt-soft" : "text-paint/75"}`}>
              {i + 1}. {f.who === "AI" ? "Claude" : f.who === "Code" ? "Plain code" : "The worker"}
            </p>
            <p className="mt-1 text-2xl font-extrabold">{f.title}</p>
            <p className={`mt-2 leading-relaxed ${f.who === "Code" ? "text-asphalt-soft" : "text-paint/85"}`}>{f.text}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-2xl font-extrabold tracking-tight">What the AI does</h3>
      <div className="mt-6 overflow-x-auto rounded-lg bg-paint">
        <table className="w-full min-w-[680px] text-left">
          <thead className="border-b border-curb text-sm text-asphalt-soft">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Job</th>
              <th scope="col" className="px-5 py-3 font-semibold">What Claude does</th>
              <th scope="col" className="px-5 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-curb align-top">
            {AI_JOBS.map((j) => (
              <tr key={j.job}>
                <th scope="row" className="px-5 py-4 font-bold">
                  {j.href ? (
                    <Link href={j.href} className="underline underline-offset-4">
                      {j.job}
                    </Link>
                  ) : (
                    j.job
                  )}
                </th>
                <td className="max-w-[60ch] px-5 py-4 leading-relaxed">{j.does}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded px-2 py-0.5 text-sm font-semibold ${
                      j.status === "working" ? "bg-sign-pale text-sign-dark" : j.status === "next" ? "bg-lane-pale" : "bg-concrete text-asphalt-soft"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 ${j.status === "working" ? "rounded-full bg-sign" : j.status === "next" ? "bg-lane" : "rotate-45 bg-asphalt-soft"}`}
                      aria-hidden="true"
                    />
                    {STATUS_LABEL[j.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        <Point title="It shows its work">
          Each answer lists the facts it used and where they came from: the worker&apos;s trips,
          their standing, a platform rule, local law, or an estimate.
        </Point>
        <Point title="It can't invent a number">
          Claude only sees a brief of numbers that code computed. It is told to say what is missing
          rather than guess, and it never claims live demand or a platform&apos;s internal score.
        </Point>
        <Point title="It costs cents">
          We estimate $0.10 to $0.50 per worker a month for reading and writing, against a $10
          price. The pilot measures the real figure.
        </Point>
      </div>
    </Block>
  );
}

function Built() {
  const pages = [
    { href: "/demo", title: "Today", text: "Which app to open, where, and what to watch tonight." },
    { href: "/demo/ask", title: "Ask Shiftsure", text: "Claude answers from the worker's numbers.", ai: true },
    { href: "/demo/plan", title: "Weekly plan", text: "Same hours, rearranged for more pay." },
    { href: "/demo/standing", title: "Standing", text: "Every number against every published line." },
    { href: "/demo/best-times", title: "Best times", text: "Earnings per hour, per app, by day and hour." },
    { href: "/demo/connections", title: "Connections", text: "Automatic or manual per app; Claude reads screenshots.", ai: true },
    { href: "/demo/evidence", title: "Evidence log", text: "Trips with disputable ones flagged." },
    { href: "/demo/appeal", title: "Appeal", text: "Claude writes the letter; the pack adds evidence and rights.", ai: true },
  ];
  return (
    <Block tint>
      <Chapter
        id="built"
        title="Not a deck. A working product."
        lead={
          <p>
            Sign up as a worker and go from a phone number to a full dashboard in about two
            minutes, on 90 days of made-up trips for a Seattle driver. The AI features call Claude
            when an API key is set, and fall back to prepared answers when it isn&apos;t.
          </p>
        }
      />
      <Link
        href="/start"
        className="mt-10 flex flex-col gap-4 rounded-lg bg-sign px-6 py-6 text-paint hover:bg-sign-dark sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          <span className="block text-2xl font-extrabold">Start as a new worker</span>
          <span className="mt-1 block max-w-[64ch] leading-relaxed text-paint/85">
            Phone sign-up, pick your apps, choose automatic or manual for each, connect them or send a
            screenshot for Claude to read, watch your history load, set your alerts, then land on your own
            dashboard.
          </span>
        </span>
        <span className="shrink-0 rounded-md bg-paint px-5 py-3 text-center font-bold text-sign-dark">Sign up</span>
      </Link>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="block h-full rounded-lg border-2 border-curb px-5 py-4 hover:border-asphalt">
              <span className="flex items-center justify-between gap-2">
                <span className="text-lg font-extrabold">{p.title}</span>
                {p.ai && <span className="rounded bg-asphalt px-1.5 py-0.5 text-xs font-bold text-paint">Claude</span>}
              </span>
              <span className="mt-1 block leading-relaxed text-asphalt-soft">{p.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Block>
  );
}

function Market() {
  return (
    <Block>
      <Chapter
        id="market"
        title="Size it yourself"
        lead={
          <>
            <p>
              The buyer is a worker who runs two or more apps and depends on them for income. Our
              model is bottom-up: workers, times the share on two or more apps, times the share who
              pay, times the price.
            </p>
            <p>We haven&apos;t borrowed a headline number. Move the inputs to your own assumptions.</p>
          </>
        }
      />
      <div className="mt-12">
        <MarketModel />
      </div>
      <p className="mt-4 text-sm text-asphalt-soft">
        Earnings apps show workers adopt tools like this: Gridwise says it has over 1 million
        workers (self-reported). How many pay is not public.
      </p>
    </Block>
  );
}

function Model() {
  const costs = [
    { item: "AI: reading screenshots, answers and appeals", cost: "$0.10 to $0.50" },
    { item: "Text messages", cost: "$0.05 to $0.30" },
    { item: "Hosting and storage", cost: "Under $0.25" },
  ];
  return (
    <Block tint>
      <Chapter
        id="model"
        title="$10 a month, and most of it is margin"
        lead={
          <p>
            A monthly subscription at a planned $10. Manual mode costs about
            a dollar a worker to run, so the business works even if account connections prove
            expensive.
          </p>
        }
      />
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="guide-sign self-start">
          <div className="guide-sign-inner px-6 py-6">
            <p className="text-5xl font-extrabold tracking-tight">89%+</p>
            <p className="mt-1 text-lg font-semibold">gross margin in manual mode</p>
            <p className="mt-4 text-sm leading-relaxed text-paint/85">
              $10 a month against at most about $1.05 of running cost, from the estimates in the
              table. Automatic mode adds Argyle&apos;s per-connection fee, not yet quoted.
            </p>
          </div>
        </div>
        <div className="overflow-x-auto rounded-lg border-2 border-curb">
          <table className="w-full text-left">
            <caption className="sr-only">Estimated running cost per active worker per month</caption>
            <thead className="border-b border-curb text-sm text-asphalt-soft">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Cost per active worker, per month</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-curb">
              {costs.map((c) => (
                <tr key={c.item}>
                  <th scope="row" className="px-5 py-3 font-semibold">{c.item}</th>
                  <td className="px-5 py-3 text-right">{c.cost}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="px-5 py-3 font-semibold">Argyle connections, automatic mode only</th>
                <td className="px-5 py-3 text-right font-extrabold text-stop">Not quoted yet</td>
              </tr>
            </tbody>
          </table>
          <p className="border-t border-curb px-5 py-3 text-sm leading-relaxed text-asphalt-soft">
            Rough planning estimates. Rule for going ahead: data costs under about a third of the
            price, roughly $3.30 a worker a month. If connections cost more, only paying workers get
            them and free users stay on screenshots.
          </p>
        </div>
      </div>
    </Block>
  );
}

function Competition() {
  const heads = [
    "Earnings trackers (Gridwise, ShiftTracker, GigLedger)",
    "Multi-app automation (Mystro)",
    "Appeal writers (Reinstara)",
    "General AI chatbots",
    "Shiftsure",
  ];
  const last = heads.length - 1;
  return (
    <Block>
      <Chapter
        id="competition"
        title="Others track pay, automate apps or write letters. No one joins them up."
        lead={
          <p>
            Our search turned up five products that touch part of this. Each solves one piece. None
            tracks a worker&apos;s standing against each platform&apos;s rules, and that is the piece
            that ties earning more to keeping the account.
          </p>
        }
      />
      <div className="mt-12 overflow-x-auto rounded-lg bg-paint">
        <table className="w-full min-w-[960px] text-left">
          <thead className="border-b border-curb">
            <tr>
              <th scope="col" className="px-5 py-4"><span className="sr-only">Capability</span></th>
              {heads.map((h, i) => (
                <th key={h} scope="col" className={`px-5 py-4 align-bottom font-extrabold ${i === last ? "bg-sign-pale" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-curb">
            {COMPETITION.map((r) => (
              <tr key={r.row}>
                <th scope="row" className="px-5 py-3.5 font-semibold">{r.row}</th>
                {r.cells.map((c, i) => (
                  <td key={i} className={`px-5 py-3.5 ${i === last ? "bg-sign-pale" : ""}`}>
                    <Mark cell={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-asphalt-soft">
        &ldquo;None found&rdquo; means our research turned up no such feature; we haven&apos;t tested
        each product. Sources at the end of the page. To verify before sharing outside the team.
      </p>

      <h3 className="mt-16 text-2xl font-extrabold">Why Shiftsure stands out</h3>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Point title="Earnings and standing in one place">
          Earnings trackers tell a worker what they made. Shiftsure tells them which app to open
          next and what it will do to their standing on every app, because it is the only one of
          these that knows each platform&apos;s rules.
        </Point>
        <Point title="Proof gathered before it's needed">
          Appeal writers like Reinstara start once the worker is deactivated, from the notice and
          whatever the worker can remember. Shiftsure has been keeping the evidence log since day
          one, so the letter cites real trips, times and waits.
        </Point>
        <Point title="Advice that won't cost the account">
          Mystro accepts and declines offers on the worker&apos;s behalf, filtering on pay. Shiftsure
          never touches the account. It advises, and its plan checks standing before it suggests
          taking on more.
        </Point>
        <Point title="Before, during and after a deactivation">
          The others each cover one moment: the shift, the tax return, or the appeal. Shiftsure
          covers all of them for the same worker, so every week of use makes the warning earlier
          and the appeal stronger.
        </Point>
      </div>
    </Block>
  );
}

function Moat() {
  return (
    <Block tint>
      <Chapter
        id="moat"
        title="What gets harder to copy every month"
        lead={<p>The AI model is available to anyone. These are not.</p>}
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Point title="The rules library">
          Every platform&apos;s published standards and every jurisdiction&apos;s deactivation law,
          each with a source and a last-checked date, kept current by an agent and a person. It is
          the brief every AI answer is built on.
        </Point>
        <Point title="Appeal outcomes">
          Which letters get accounts back, by platform, city and stated reason. We found no one else tracking
          this, and each appeal makes the next one better.
        </Point>
        <Point title="Trust by design">
          A mode that never signs in to the account, no passwords, no data sales, and AI that shows
          its work. Workers who fear deactivation choose the tool that can&apos;t cause one.
        </Point>
        <Point title="Pooled patterns">
          As workers join a city, their combined trips show where and when each app is busy, which
          makes every worker&apos;s plan better. Labelled as estimates until a city has enough users.
        </Point>
      </div>
    </Block>
  );
}

function Plan() {
  const phases = [
    { weeks: "Weeks 1 to 2", title: "Feasibility check", text: "Argyle sandbox and a written price, a lawyer's review of the local laws, and 20 drivers trying the screenshot flow. Go or stop." },
    { weeks: "Weeks 3 to 8", title: "Build", text: "Sign-up, connections and screenshots, standing and alerts, the weekly plan, the copilot, the evidence log and the appeal pack." },
    { weeks: "Weeks 9 to 10", title: "Pilot", text: "50 to 100 Seattle drivers from forums and driver groups, for two weeks." },
  ];
  const measures = [
    ["Weekly active share of connected workers", "60% or more"],
    ["Alerts that lead to an action", "25% or more"],
    ["Appeals sent within 24 hours of deactivation", "80% or more"],
    ["Paying after a free first month", "15% or more"],
    ["Screenshot numbers confirmed without a correction", "95% or more (proposed)"],
  ];
  return (
    <Block>
      <Chapter
        id="plan"
        title="Ten weeks to a pilot, after a two-week check"
        lead={
          <p>
            Seattle first: it has a deactivation law for delivery workers, Washington has one for
            rideshare, and both are in the example already.
          </p>
        }
      />
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {phases.map((p, i) => (
          <li key={p.title} className="rounded-lg bg-paint px-6 py-5">
            <div className="flex items-baseline gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-asphalt text-lg font-extrabold text-paint">
                {i + 1}
              </span>
              <div>
                <p className="text-lg font-extrabold leading-tight">{p.title}</p>
                <p className="text-sm text-asphalt-soft">{p.weeks}</p>
              </div>
            </div>
            <p className="mt-3 leading-relaxed text-asphalt-soft">{p.text}</p>
          </li>
        ))}
      </ol>
      <h3 className="mt-14 text-2xl font-extrabold tracking-tight">Pilot targets</h3>
      <div className="mt-5 overflow-x-auto rounded-lg bg-paint">
        <table className="w-full text-left">
          <tbody className="divide-y divide-curb">
            {measures.map(([m, t]) => (
              <tr key={m}>
                <th scope="row" className="px-5 py-3 font-semibold">{m}</th>
                <td className="px-5 py-3 text-right font-extrabold">{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-asphalt-soft">Starting assumptions, to be reset with real data.</p>
    </Block>
  );
}

function Risks() {
  const risks = [
    ["A platform objects to connections", "Screenshots and data downloads need no connection. Each app has its own off switch, used the day a platform objects."],
    ["Connections cost too much", "Connect only paying workers; free users stay on screenshots."],
    ["The AI reads a number wrong", "The worker confirms every number before it counts. We track how often they correct one."],
    ["The AI says something untrue", "It only sees numbers computed by code, must cite them, and is told to say what's missing instead of guessing."],
    ["Platform rules change without notice", "A weekly check of every rule, with a last-checked date on every alert."],
    ["Seen as legal advice", "Document preparation only, lawyer-reviewed templates, and referrals to lawyers and worker groups."],
  ];
  return (
    <Block tint>
      <Chapter id="risks" title="Risks, and how the plan handles them" />
      <dl className="mt-12 grid max-w-5xl gap-x-12 gap-y-6 md:grid-cols-2">
        {risks.map(([t, d]) => (
          <div key={t} className="border-l-[6px] border-lane pl-5">
            <dt className="text-lg font-bold">{t}</dt>
            <dd className="mt-1 leading-relaxed text-asphalt-soft">{d}</dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

function Ask() {
  const asks = [
    { title: "Approve the two-week feasibility check", text: "It answers the questions that decide everything: what each app returns, and what the data costs." },
    { title: "Fund the ten-week build", text: "A team of about four: two engineers, a half-time designer and a product lead, plus a contract employment lawyer." },
    { title: "Open doors for the pilot", text: "Introductions to a driver group, or an earnings app open to a partnership, in Seattle." },
  ];
  return (
    <Block>
      <Chapter id="ask" title="The ask" />
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {asks.map((a, i) => (
          <li key={a.title} className="rounded-lg border-t-[6px] border-sign bg-paint px-6 py-5">
            <p className="text-sm font-semibold text-asphalt-soft">Ask {i + 1}</p>
            <p className="mt-1 text-xl font-extrabold leading-snug">{a.title}</p>
            <p className="mt-2 leading-relaxed text-asphalt-soft">{a.text}</p>
          </li>
        ))}
      </ol>
      <div className="guide-sign mt-12">
        <div className="guide-sign-inner flex flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <p className="text-3xl font-extrabold leading-tight">See it for yourself</p>
            <p className="mt-2 max-w-[56ch] text-paint/85">
              Sign up as a worker, connect your apps, then ask the copilot a question, open the
              weekly plan, or build an appeal. It takes about five minutes.
            </p>
          </div>
          <Link href="/start" className="shrink-0 rounded-md bg-paint px-5 py-3 text-center font-bold text-sign-dark hover:bg-sign-pale">
            Sign up as a worker
          </Link>
        </div>
      </div>
    </Block>
  );
}

function Footer() {
  return (
    <footer className="border-t border-curb">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 text-sm text-asphalt-soft sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Link href="/">
            <Wordmark className="text-base text-asphalt" />
          </Link>
          <p className="max-w-[70ch]">
            Proof of concept. Shiftsure provides information and document preparation for workers.
            It isn&apos;t legal advice and doesn&apos;t act as anyone&apos;s representative.
          </p>
        </div>
        <div className="mt-8">
          <p className="font-semibold text-asphalt">Sources</p>
          <ul className="mt-2 space-y-1">
            {Object.values(SOURCES).map((src) => (
              <li key={src.href}>
                <a href={src.href} className="underline underline-offset-4 hover:text-asphalt">{src.label}</a>
              </li>
            ))}
            <li>Platform help pages and deactivation laws: Shiftsure feasibility research, December 2026, in the project repository.</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function Evidence({ value, unit, source, children }: { value: string; unit?: string; source: { label: string; href?: string }; children: React.ReactNode }) {
  return (
    <div className="flex gap-5">
      <MileMarker value={value} unit={unit} />
      <div>
        <p className="text-lg leading-relaxed">
          <span className="sr-only">{value} {unit} </span>
          {children}
        </p>
        <p className="mt-2 text-sm text-asphalt-soft">
          {source.href ? (
            <a href={source.href} className="underline underline-offset-4 hover:text-asphalt">{source.label}</a>
          ) : (
            source.label
          )}
        </p>
      </div>
    </div>
  );
}

function Pillar({ color, title, items }: { color: string; title: string; items: string[] }) {
  return (
    <div>
      <h3 className="flex items-center gap-3 text-xl font-extrabold">
        <span className={`h-3 w-8 rounded-sm ${color}`} aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-5 space-y-3 leading-relaxed">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-[0.6em] h-[3px] w-3 shrink-0 bg-asphalt" aria-hidden="true" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t-[6px] border-asphalt pt-4">
      <p className="text-xl font-extrabold">{title}</p>
      <p className="mt-2 leading-relaxed text-asphalt-soft">{children}</p>
    </div>
  );
}

function Mark({ cell }: { cell: Cell }) {
  if (cell.mark === "yes")
    return (
      <span className="inline-flex items-center gap-2 font-semibold text-sign-dark">
        <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        {cell.text}
      </span>
    );
  if (cell.mark === "some")
    return (
      <span className="inline-flex items-center gap-2 font-semibold">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-lane" aria-hidden="true" />
        {cell.text}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-2 text-asphalt-soft">
      <span className="h-[3px] w-3 shrink-0 bg-asphalt-soft" aria-hidden="true" />
      {cell.text}
    </span>
  );
}
