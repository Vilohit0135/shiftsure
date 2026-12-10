import { VALID_PLATFORMS, readScreenshot } from "@/lib/ai";
import type { PlatformId } from "@/lib/demo/core";
import { badRequest, readJson, withFallback } from "@/lib/route-helpers";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const;

export async function POST(request: Request) {
  const body = await readJson<{ imageBase64?: string; mediaType?: string; platform?: string }>(request);
  if (!body?.imageBase64) return badRequest("Choose a screenshot first.");
  if (!body.platform || !VALID_PLATFORMS.includes(body.platform)) return badRequest("Unknown app.");
  const mediaType = TYPES.find((t) => t === body.mediaType);
  if (!mediaType) return badRequest("Send a PNG, JPEG, WebP or GIF screenshot.");
  if (body.imageBase64.length * 0.75 > MAX_IMAGE_BYTES) return badRequest("That screenshot is over 5 MB.");
  const platform = body.platform as PlatformId;
  return withFallback((demo) => readScreenshot({ imageBase64: body.imageBase64!, mediaType, platform }, demo));
}
