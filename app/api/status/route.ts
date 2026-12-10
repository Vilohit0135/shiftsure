import { connection } from "next/server";
import { claudeConfigured } from "@/lib/ai";

/** Tells the UI whether AI features run on Claude or in demo mode. */
export async function GET() {
  await connection();
  return Response.json({ claude: claudeConfigured() });
}
