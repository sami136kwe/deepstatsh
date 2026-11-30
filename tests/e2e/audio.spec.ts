import { expect, test } from "@playwright/test";
import { openPowerOfNow, signUp } from "./helpers";

/**
 * Read-aloud: playback starts quickly, the card's segments follow one another
 * without gaps (the next one is fetched while the current one plays) and the
 * sentence being read is highlighted.
 *
 * The speech service is replaced by a fake: /api/tts answers with a quiet WAV
 * (length follows the text length) after a 1.2 s delay.
 */
test("a card is read without long waits or gaps, with the sentence highlighted", async ({ page }, testInfo) => {
  await page.route("**/api/tts", async (route) => {
    const { text } = route.request().postDataJSON() as { text: string };
    const rate = 8000;
    const samples = Math.max(1, Math.round(text.length * 0.012 * rate));
    const data = Buffer.alloc(samples * 2);
    for (let i = 0; i < samples; i++) data.writeInt16LE(Math.round(Math.sin(i / 20) * 300), i * 2);
    const header = Buffer.alloc(44);
    header.write("RIFF", 0);
    header.writeUInt32LE(36 + data.length, 4);
    header.write("WAVEfmt ", 8);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(1, 22);
    header.writeUInt32LE(rate, 24);
    header.writeUInt32LE(rate * 2, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write("data", 36);
    header.writeUInt32LE(data.length, 40);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await route.fulfill({ status: 200, contentType: "audio/wav", body: Buffer.concat([header, data]) });
  });

  // Record every audio file played, with timestamps.
  await page.addInitScript(() => {
    const log: { event: string; t: number }[] = [];
    (window as unknown as { __audio: typeof log }).__audio = log;
    const original = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
      if (this.src.startsWith("blob:")) {
        log.push({ event: "play", t: performance.now() });
        this.addEventListener("ended", () => log.push({ event: "ended", t: performance.now() }), { once: true });
      }
      return original.call(this);
    };
  });

  await signUp(page, "audio", testInfo.project.name);
  await openPowerOfNow(page);
  await page.getByTestId("book-cta").click();
  await expect(page.getByTestId("idea-story")).toBeVisible();

  // There is no voice choice any more.
  await expect(page.getByLabel("Voix")).toHaveCount(0);

  const clickedAt = await page.evaluate(() => performance.now());
  await page.getByRole("button", { name: "Écouter" }).click();

  // Playback starts shortly after the first segment is synthesized (1.2 s) — not after the whole card.
  await expect.poll(() => page.evaluate(() => (window as unknown as { __audio: unknown[] }).__audio.length), { timeout: 6000 }).toBeGreaterThan(0);
  const log = () => page.evaluate(() => (window as unknown as { __audio: { event: string; t: number }[] }).__audio);
  const first = (await log()).find((e) => e.event === "play")!;
  expect(first.t - clickedAt).toBeLessThan(3500);

  // While reading, different sentences get highlighted.
  const highlighted = new Set<string>();
  const stopButton = page.getByRole("button", { name: "Arrêter la lecture" });
  for (let i = 0; i < 400 && (await stopButton.isVisible()); i++) {
    const text = await page.locator(".rounded.bg-accent-soft").first().textContent({ timeout: 500 }).catch(() => null);
    if (text) highlighted.add(text.trim());
    await page.waitForTimeout(100);
  }
  expect(highlighted.size).toBeGreaterThanOrEqual(3);

  // Back to idle at the end, after several segments, with short gaps between them.
  await expect(page.getByRole("button", { name: "Écouter" })).toBeVisible();
  const events = await log();
  const plays = events.filter((e) => e.event === "play");
  expect(plays.length).toBeGreaterThanOrEqual(2);
  // The segment after k starts right when k ends. (The log order of "ended" and the next "play" is
  // not reliable: the player moves on inside the same event, so compare timestamps, not positions.)
  const ends = events.filter((e) => e.event === "ended");
  expect(ends.length).toBe(plays.length);
  for (let i = 1; i < plays.length; i++) {
    expect(plays[i]!.t - ends[i - 1]!.t).toBeLessThan(800); // the next segment was already fetched
  }
});
