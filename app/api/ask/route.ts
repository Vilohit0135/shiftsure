import { askCopilot } from "@/lib/ai";
import type { WorkerState } from "@/lib/demo/context";
import { badRequest, readJson, withFallback } from "@/lib/route-helpers";

export async function POST(request: Request) {
  const body = await readJson<{ question?: string; state?: WorkerState }>(request);
  const name = typeof body?.state?.name === "string" ? body.state.name.replace(/[^\p{L} '-]/gu, "").slice(0, 40).trim() : undefined;
  const question = body?.question?.trim();
  if (!question) return badRequest("Type a question first.");
  if (question.length > 500) return badRequest("Keep the question under 500 characters.");
  // Only numbers the worker confirmed in this session; anything else is ignored.
  const values = Object.fromEntries(
    Object.entries(body?.state?.values ?? {}).filter(([, v]) => typeof v === "number" && Number.isFinite(v)),
  );
  return withFallback((demo) => askCopilot({ question, state: { name, modes: body?.state?.modes, values } }, demo));
}
