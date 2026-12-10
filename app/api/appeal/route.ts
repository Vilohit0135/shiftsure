import { VALID_PLATFORMS, VALID_REASONS, draftAppeal } from "@/lib/ai";
import type { PlatformId } from "@/lib/demo/core";
import type { Reason } from "@/lib/demo/laws";
import { badRequest, readJson, withFallback } from "@/lib/route-helpers";

export async function POST(request: Request) {
  const body = await readJson<{ platform?: string; daysAgo?: number; reason?: string; message?: string; name?: string }>(request);
  const name = typeof body?.name === "string" ? body.name.replace(/[^\p{L} '-]/gu, "").slice(0, 40).trim() : undefined;
  if (!body?.platform || !VALID_PLATFORMS.includes(body.platform)) return badRequest("Unknown app.");
  if (!body.reason || !VALID_REASONS.includes(body.reason)) return badRequest("Unknown reason.");
  const daysAgo = Number(body.daysAgo);
  if (!Number.isInteger(daysAgo) || daysAgo < 0 || daysAgo > 30) return badRequest("Pick a date in the last 30 days.");
  const message = String(body.message ?? "");
  if (message.length > 4000) return badRequest("Paste just the deactivation message, under 4,000 characters.");
  return withFallback((demo) =>
    draftAppeal({ platform: body.platform as PlatformId, daysAgo, reason: body.reason as Reason, message, name }, demo),
  );
}
