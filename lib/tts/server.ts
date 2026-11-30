import "server-only";
import { Communicate } from "edge-tts-universal";
import { AudioCache } from "./cache";
import { TtsUpstreamError } from "./errors";
import { FALLBACK_VOICE, VOICE } from "./voices";

export { TtsUpstreamError } from "./errors";

// Survives across requests within one server instance (module scope).
const cache = new AudioCache(48 * 1024 * 1024);
// Requests already in progress: two callers asking for the same text share one synthesis.
const inFlight = new Map<string, Promise<Buffer>>();

/** One attempt gives up quickly so the next one (or the browser voice) can take over. */
const ATTEMPT_TIMEOUT_MS = 6_000;
/** Main voice, the main voice once more, then the backup voice. */
const ATTEMPTS = [VOICE, VOICE, FALLBACK_VOICE];

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`speech service timed out after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function attempt(text: string, voice: string): Promise<Buffer> {
  const collect = async () => {
    const chunks: Buffer[] = [];
    for await (const chunk of new Communicate(text, { voice, connectionTimeout: 4000 }).stream()) {
      if (chunk.type === "audio" && chunk.data) chunks.push(Buffer.from(chunk.data));
    }
    return Buffer.concat(chunks);
  };
  const audio = await withTimeout(collect(), ATTEMPT_TIMEOUT_MS);
  if (audio.length === 0) throw new Error("empty audio");
  return audio;
}

async function synthesizeWithRetries(text: string): Promise<Buffer> {
  let lastError: unknown;
  for (const voice of ATTEMPTS) {
    try {
      return await attempt(text, voice);
    } catch (error) {
      lastError = error;
    }
  }
  throw new TtsUpstreamError("speech service failed", { cause: lastError });
}

/** Synthesizes `text` with the app voice (cached; retries, then a backup voice, on failure). */
export async function synthesize(text: string): Promise<{ audio: Buffer; type: string; cached: boolean }> {
  const hit = cache.get(text);
  if (hit) return { audio: hit, type: "audio/mpeg", cached: true };

  let pending = inFlight.get(text);
  if (!pending) {
    pending = synthesizeWithRetries(text).finally(() => inFlight.delete(text));
    inFlight.set(text, pending);
  }
  const audio = await pending;
  cache.set(text, audio);
  return { audio, type: "audio/mpeg", cached: false };
}
