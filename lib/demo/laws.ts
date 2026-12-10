// Deactivation rights for the example city. Drawn from the feasibility
// research (reports/Shiftsure data and permissions feasibility.md).
// Every entry must be confirmed by a lawyer before real use.

import { PLATFORMS, type PlatformId } from "./core";

export type Law = {
  id: string;
  name: string;
  covers: string;
  inForce: string;
  rights: string[];
  deadline: string;
  help: string;
  toConfirm: string;
};

export const LAWS: Record<"seattle" | "washington", Law> = {
  seattle: {
    id: "seattle",
    name: "Seattle App-Based Worker Deactivation Rights Ordinance",
    covers: "App-based workers in Seattle other than rideshare drivers, such as food and grocery delivery workers.",
    inForce: "In force since January 1, 2025.",
    rights: [
      "The company must have a reasonable written deactivation policy, and a person must review each deactivation.",
      "You should get 14 days' notice before a deactivation, unless it is for egregious misconduct.",
      "You can ask for the records the company used to deactivate you.",
      "You can ask the company to reconsider.",
    ],
    deadline: "You have at least 90 days from the notice to ask for reconsideration.",
    help: "Seattle Office of Labor Standards",
    toConfirm: "Which companies are covered, the company's deadline to decide, and your right to sue.",
  },
  washington: {
    id: "washington",
    name: "Washington State rideshare driver law (ESHB 2076)",
    covers: "Uber and Lyft drivers across Washington, including Seattle.",
    inForce: "In force since January 1, 2023.",
    rights: [
      "The company must give you the reason in writing and name the policy it says you broke.",
      "You can appeal a deactivation that lasts 3 days or more.",
      "The Driver Resource Center can represent you in the appeal.",
      "Allegations of assault, discrimination, harassment or fraud are handled separately and can't be appealed this way.",
    ],
    deadline: "Appeal deadlines still need to be confirmed.",
    help: "Driver Resource Center",
    toConfirm: "The appeal deadlines and how an appeal is filed.",
  },
};

export function lawFor(platform: PlatformId): Law {
  return PLATFORMS[platform].kind === "rides" ? LAWS.washington : LAWS.seattle;
}

/** Where each platform takes appeals, as far as the research could confirm. */
export const APPEAL_CHANNEL: Record<PlatformId, string> = {
  uber: "The Review Center in the Uber Driver app, where you can add photos, audio or video.",
  lyft: "Lyft's deactivation appeals team, through Help in the Lyft Driver app.",
  doordash: "The appeal link in DoorDash's deactivation message, or Dasher support.",
  instacart: "A reply with your evidence to Instacart's Trust & Safety email.",
};

export const REASONS = [
  "Low rating",
  "Completion or cancellation rate",
  "Customer complaint",
  "Safety report",
  "Fraud or account integrity",
  "No reason given",
] as const;

export type Reason = (typeof REASONS)[number];

/** What the cover letter answers, per stated reason. */
export const REASON_RESPONSE: Record<Reason, string> = {
  "Low rating":
    "My rating has stayed well within the range of active workers on this platform, and the record below shows consistent service.",
  "Completion or cancellation rate":
    "Some of the orders counted against me could not be completed for reasons outside my control. The trip records below show the wait times involved.",
  "Customer complaint":
    "I dispute the complaint. The trip records below show the times, route and delivery details for the trips in question.",
  "Safety report":
    "I take safety seriously and dispute the report. I ask for the specific trip and details so I can respond to them.",
  "Fraud or account integrity":
    "I have not used any tool that acts on my account, shared it or changed my location. I ask for the specific activity you found so I can respond to it.",
  "No reason given":
    "I have not been told why my account was deactivated. I ask for the specific reason and the policy you say I broke.",
};
