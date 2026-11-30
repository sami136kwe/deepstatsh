import { z } from "zod";
import { jsonError, parseJson, requireApiUser } from "@/lib/api";
import { speakable } from "@/lib/tts/segment";
import { synthesize, TtsUpstreamError } from "@/lib/tts/server";

export const runtime = "nodejs";
export const maxDuration = 30;

const bodySchema = z.object({ text: z.string().trim().min(1).max(900) });

/** One audio segment in, one audio file out. Signed-in users only (it spends server time). */
export async function POST(request: Request) {
  const auth = await requireApiUser();
  if (!auth.ok) return auth.response;
  const body = await parseJson(request, bodySchema);
  if (!body.ok) return body.response;

  const text = speakable(body.data.text);
  if (!text) return jsonError(400, "empty_text");

  const started = performance.now();
  try {
    const { audio, type, cached } = await synthesize(text);
    const ms = Math.round(performance.now() - started);
    console.log(`[tts] ${text.length} chars -> ${audio.length} bytes in ${ms} ms${cached ? " (cache)" : ""}`);
    return new Response(new Uint8Array(audio), {
      headers: {
        "Content-Type": type,
        "Content-Length": String(audio.length),
        "Cache-Control": "private, max-age=86400",
        // Visible in the browser's Network tab (Timing) to see where the time goes.
        "Server-Timing": `synth;dur=${ms};desc="${cached ? "cache" : "edge"}"`,
      },
    });
  } catch (error) {
    if (error instanceof TtsUpstreamError) {
      console.error(`[tts] failed after ${Math.round(performance.now() - started)} ms:`, error.cause ?? error.message);
      return jsonError(502, "tts_unavailable");
    }
    throw error;
  }
}
