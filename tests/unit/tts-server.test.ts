import { beforeEach, describe, expect, it, vi } from "vitest";

const calls: string[] = [];
let failures = 0;

vi.mock("server-only", () => ({}));
vi.mock("edge-tts-universal", () => ({
  Communicate: class {
    constructor(
      private text: string,
      private options: { voice: string },
    ) {}
    async *stream() {
      calls.push(this.options.voice);
      if (calls.length <= failures) throw new Error("service down");
      yield { type: "audio", data: new Uint8Array([1, 2, 3]) };
    }
  },
}));

const { synthesize } = await import("@/lib/tts/server");
const { FALLBACK_VOICE, VOICE } = await import("@/lib/tts/voices");

describe("speech with retries", () => {
  beforeEach(() => {
    calls.length = 0;
    failures = 0;
  });

  it("uses the main voice and then serves the same text from the cache", async () => {
    const first = await synthesize("Hello there. One.");
    expect(first.cached).toBe(false);
    expect(calls).toEqual([VOICE]);
    const again = await synthesize("Hello there. One.");
    expect(again.cached).toBe(true);
    expect(calls).toHaveLength(1);
  });

  it("tries the main voice twice, then the backup voice, before giving up", async () => {
    failures = 2;
    const result = await synthesize("Second text here.");
    expect(result.audio.length).toBe(3);
    expect(calls).toEqual([VOICE, VOICE, FALLBACK_VOICE]);
  });

  it("fails cleanly when every attempt fails (the browser voice then takes over)", async () => {
    failures = 3;
    await expect(synthesize("Third text here.")).rejects.toThrow("speech service failed");
  });
});
