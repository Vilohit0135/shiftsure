import Link from "next/link";
import { GuideSign, SignArrow, Wordmark } from "@/components/GuideSign";
import { DAY_NAMES, DEMO_NOW, EXTRA_APPS, PLATFORMS, areaName, dollars } from "@/lib/demo/core";
import { incomePlan } from "@/lib/demo/plan";
import { rankForSlot } from "@/lib/demo/trips";
import { Posts } from "./_landing/parts";

export default function Home() {
  // The same suggestion and plan the example dashboard shows.
  const [best] = rankForSlot(DEMO_NOW.dow, [17, 18, 19]);
  const plan = incomePlan();
  const gains = plan.steps.filter((s) => s.gain !== null);

  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Wordmark className="text-xl" />
        <nav className="flex items-center gap-5 text-sm font-semibold sm:gap-7">
          <a href="#features" className="hidden hover:underline md:inline">
            Features
          </a>
          <Link
            href="/pitch"
            className="inline-flex items-center gap-1.5 rounded-md border-[3px] border-asphalt bg-lane px-4 py-1.5 text-base font-extrabold text-asphalt shadow-[4px_4px_0_var(--color-asphalt)] transition-transform hover:-translate-y-0.5 hover:shadow-[5px_6px_0_var(--color-asphalt)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Pitch
            <SignArrow className="h-4 w-4" />
          </Link>
          <Link href="/demo" className="rounded-md bg-asphalt px-4 py-2 text-paint hover:bg-asphalt-soft">
            See the example
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:pt-14">
          <div className="lg:pt-6">
            <h1 className="max-w-[17ch] text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-[4rem]">
              Open the right app, in the right place. Keep every account safe.
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-asphalt-soft">
              For drivers and delivery workers who run Uber, Lyft, DoorDash and Instacart side by
              side. Shiftsure&apos;s AI learns from your own trips when each app pays you best, plans
              your week, warns you before a number can get you deactivated, and writes your appeal
              if it happens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/start" className="rounded-md bg-sign px-5 py-3 font-bold text-paint hover:bg-sign-dark">
                Sign up as a worker
              </Link>
              <Link
                href="/pitch"
                className="inline-flex items-center gap-2 rounded-md border-[3px] border-asphalt bg-lane px-5 py-[9px] font-extrabold text-asphalt shadow-[4px_4px_0_var(--color-asphalt)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Read the pitch
                <SignArrow className="h-4 w-4" />
              </Link>
              <Link href="/demo" className="rounded-md border-2 border-asphalt px-5 py-[10px] font-bold hover:bg-paint">
                See a finished account
              </Link>
            </div>
            <p className="mt-6 text-sm text-asphalt-soft">
              Proof of concept on made-up data for a Seattle driver. Sign-up takes about two minutes
              and nothing leaves your browser.
            </p>
          </div>

          <div className="mx-auto w-full max-w-md">
            <GuideSign
              animate
              app={PLATFORMS[best.platform].name}
              area={areaName(best.bestArea)}
              rate={`About ${dollars(best.perHour)} an hour for you`}
              basis={`${DAY_NAMES[DEMO_NOW.dow]}s 5 to 8 PM, from your last 90 days of trips`}
            />
            <Posts />
            <div className="relative z-10 -mt-12 rounded-lg border-l-[6px] border-lane bg-paint px-5 py-4 shadow-[0_1px_0_var(--color-curb)]">
              <p className="font-bold">Your DoorDash completion rate is 91%.</p>
              <p className="mt-1 text-sm leading-relaxed text-asphalt-soft">
                The minimum is 90%. Running it alongside Uber tonight? Decline DoorDash offers you
                can&apos;t finish rather than accepting and unassigning.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-6 border-y border-curb bg-paint">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="max-w-[26ch] text-3xl font-extrabold leading-tight tracking-tight">
              One app for every app you drive for
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              <FeatureGroup color="bg-sign" title="Earn more">
                <Feature title="Which app to open now" href="/demo">
                  Your apps ranked for the next few hours, from what each one has paid you.
                </Feature>
                <Feature title="Your best times" href="/demo/best-times">
                  Earnings per hour for each app, by day and hour, from your own trips.
                </Feature>
                <Feature title="A plan for next week" href="/demo/plan">
                  The same hours, moved to where they pay more.
                </Feature>
              </FeatureGroup>
              <FeatureGroup color="bg-lane" title="Stay safe">
                <Feature title="Standing on every app" href="/demo/standing">
                  Each number next to the platform&apos;s published minimum, with a warning before
                  you get close.
                </Feature>
                <Feature title="An evidence log" href="/demo/evidence">
                  Trips, waits and notes saved as you work, with disputable ones flagged.
                </Feature>
                <Feature title="An appeal within the hour" href="/demo/appeal">
                  A letter written to answer the platform&apos;s message, your evidence, and your
                  rights under local law.
                </Feature>
              </FeatureGroup>
              <FeatureGroup color="bg-asphalt" title="Just ask">
                <Feature title="Answers from your numbers" href="/demo/ask">
                  &ldquo;Can I decline this order?&rdquo; Claude answers from your standing and
                  trips, and shows what each answer rests on.
                </Feature>
                <Feature title="Screenshots read for you" href="/demo/connections">
                  Send a screenshot of any app&apos;s ratings screen. AI reads the numbers; you
                  confirm them.
                </Feature>
              </FeatureGroup>
            </div>
          </div>
        </section>

        {/* The income plan */}
        <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start">
            <div>
              <h2 className="max-w-[20ch] text-3xl font-extrabold leading-tight tracking-tight">
                A plan to earn more, built from your real trips
              </h2>
              <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-asphalt-soft">
                Most workers already drive enough hours. The gain is in where those hours go.
              </p>
              <ol className="mt-8 space-y-6">
                <PlanStep n={1} title="Bring your numbers in">
                  Connect an app, or send a screenshot once a week. Your trips, pay and ratings come
                  from your own account, never guessed.
                </PlanStep>
                <PlanStep n={2} title="See what each hour really pays">
                  For every app, every day and every hour, from at least three weeks of your trips.
                </PlanStep>
                <PlanStep n={3} title="Get a plan for next week">
                  Weak hours move to stronger ones, and the app that pays less gives way to the one
                  that pays more. Each change shows the trips behind it.
                </PlanStep>
                <PlanStep n={4} title="Stay inside every line">
                  The plan never asks you to take more work on an app where a number is close to its
                  minimum. One deactivation costs more than any shift.
                </PlanStep>
              </ol>
            </div>

            <div className="rounded-lg bg-paint">
              <div className="rounded-t-lg bg-sign px-6 py-6 text-paint">
                <p className="text-sm font-semibold text-paint/80">Sam&apos;s plan, from 90 days of trips</p>
                <p className="mt-2 text-5xl font-extrabold tracking-tight">+{dollars(plan.gain)}</p>
                <p className="mt-1 text-lg font-semibold">
                  a week, about {Math.round(plan.percent)}% more, with the same hours
                </p>
              </div>
              <ul className="divide-y divide-curb">
                {gains.map((s) => (
                  <li key={s.kind} className="flex items-baseline justify-between gap-4 px-6 py-4">
                    <span className="font-semibold leading-snug">{s.title}</span>
                    <span className="shrink-0 font-extrabold text-sign-dark">+{dollars(s.gain!)}</span>
                  </li>
                ))}
                <li className="px-6 py-4">
                  <span className="font-semibold">Plus:</span>{" "}
                  <span className="text-asphalt-soft">
                    keep the late Friday hours, and protect the DoorDash completion rate while
                    running two apps.
                  </span>
                </li>
              </ul>
              <div className="border-t border-curb px-6 py-4">
                <Link href="/demo/plan" className="font-bold underline underline-offset-4">
                  Open Sam&apos;s weekly plan
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Two ways in */}
        <section className="bg-asphalt text-paint">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
            <h2 className="text-2xl font-extrabold tracking-tight">Two ways to bring your numbers in, chosen app by app</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="border-l-[6px] border-sign pl-5">
                <p className="text-xl font-extrabold">Automatic</p>
                <p className="mt-2 leading-relaxed text-paint/85">
                  Sign in to an app once through Argyle, a data connection service. No work after
                  that, and Shiftsure never sees your password. Platforms say only you may use your
                  account, so we explain the risk before you connect.
                </p>
              </div>
              <div className="border-l-[6px] border-lane pl-5">
                <p className="text-xl font-extrabold">Manual</p>
                <p className="mt-2 leading-relaxed text-paint/85">
                  Send screenshots once a week, about two minutes. Nothing signs in to your account.
                  Works for {EXTRA_APPS.slice(0, 3).join(", ")} and more from day one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Never */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight">What Shiftsure never does</h2>
          <ul className="mt-6 grid max-w-4xl gap-x-12 gap-y-3 leading-relaxed sm:grid-cols-2">
            <Never>Accept, decline or cancel anything on your account.</Never>
            <Never>Store your platform passwords.</Never>
            <Never>Sell your data, or share it with platforms, insurers or lenders.</Never>
            <Never>Give legal advice. You review and send every appeal yourself.</Never>
          </ul>
        </section>
      </main>

      <footer className="border-t border-curb">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-asphalt-soft sm:flex-row sm:items-start sm:justify-between sm:px-8">
          <div>
            <Wordmark className="text-base text-asphalt" />
            <p className="mt-3">
              <Link href="/pitch" className="font-semibold text-asphalt underline underline-offset-4">
                Read the investor pitch
              </Link>
            </p>
          </div>
          <p className="max-w-[64ch]">
            Proof of concept. Shiftsure provides information and document preparation for workers.
            It isn&apos;t legal advice and doesn&apos;t act as anyone&apos;s representative.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureGroup({ color, title, children }: { color: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-3 text-xl font-extrabold">
        <span className={`h-3 w-8 rounded-sm ${color}`} aria-hidden="true" />
        {title}
      </h3>
      <dl className="mt-6 space-y-6">{children}</dl>
    </div>
  );
}

function Feature({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-lg font-bold">
        <Link href={href} className="hover:underline hover:underline-offset-4">
          {title}
        </Link>
      </dt>
      <dd className="mt-1 max-w-[42ch] leading-relaxed text-asphalt-soft">{children}</dd>
    </div>
  );
}

function PlanStep({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-asphalt text-lg font-extrabold text-paint">
        {n}
      </span>
      <div>
        <p className="text-lg font-bold leading-tight">{title}</p>
        <p className="mt-1 max-w-[52ch] leading-relaxed text-asphalt-soft">{children}</p>
      </div>
    </li>
  );
}

function Never({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-[0.6em] h-[3px] w-5 shrink-0 bg-stop" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}
