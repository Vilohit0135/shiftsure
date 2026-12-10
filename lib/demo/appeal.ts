// The appeal pack's data and its template letter. The template is the fallback
// when Claude isn't available, and the floor Claude's draft is checked against.

import { PLATFORMS, PLATFORM_IDS, WORKER, longDate, timeLabel, type PlatformId } from "./core";
import { REASON_RESPONSE, lawFor, type Law, type Reason } from "./laws";
import { METRICS, formatValue } from "./standing";
import { recentTrips, workRecord, type Trip } from "./trips";

export type AppealData = Record<
  PlatformId,
  {
    since: string;
    trips90: number;
    ratingLabel: string;
    rating: string;
    evidence: Trip[];
    law: Law;
  }
>;

export function buildLetter(p: PlatformId, d: AppealData[PlatformId], daysAgo: number, reason: Reason, message: string, signer = WORKER.name) {
  const name = PLATFORMS[p].name;
  const work = PLATFORMS[p].kind === "rides" ? "rides" : "orders";
  const disputed = d.evidence.filter((t) => t.disputable);
  const lawAsk =
    d.law.id === "seattle"
      ? `Under Seattle's App-Based Worker Deactivation Rights Ordinance, I ask for the records you used to make this decision, and for a person to review it.`
      : `Under Washington State law, I ask for the reason in writing and the specific policy you say I broke.`;

  return [
    `To the ${name} appeals team,`,
    ``,
    `I am appealing the deactivation of my ${name} account on ${longDate(daysAgo)}.`,
    message.trim() ? `Your message said: "${message.trim()}"` : null,
    ``,
    `I have worked on ${name} since ${d.since} and completed ${d.trips90} ${work} in the last 90 days. My ${d.ratingLabel.toLowerCase()} is ${d.rating}.`,
    ``,
    REASON_RESPONSE[reason],
    disputed.length
      ? `\nI have attached the records for ${disputed.length === 1 ? "one trip" : `${disputed.length} trips`} that should not count against me. ${disputed.map((t) => `On ${longDate(t.daysAgo)} at ${timeLabel(t.hour, t.minute)}, ${t.disputable!.charAt(0).toLowerCase()}${t.disputable!.slice(1)}`).join(" ")}`
      : null,
    ``,
    lawAsk,
    ``,
    `Please reinstate my account. I can send more information if you need it.`,
    ``,
    signer,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

/** Everything the appeal pack needs, per app, from the worker's own records. */
export function appealData(): AppealData {
  return Object.fromEntries(
    PLATFORM_IDS.map((p) => {
      const rating = METRICS.find((m) => m.platform === p && m.unit === "stars")!;
      const record = workRecord(p);
      return [
        p,
        {
          since: record.since,
          trips90: record.tripsLast90,
          ratingLabel: rating.label,
          rating: formatValue(rating, rating.value),
          evidence: recentTrips(30, p).filter((t) => t.status !== "completed"),
          law: lawFor(p),
        },
      ];
    }),
  ) as AppealData;
}
