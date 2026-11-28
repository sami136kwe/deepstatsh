/**
 * Writing aid, skipped by default. Prints the quality/style problems of some books:
 *   BOOKS_REPORT=slug-a,slug-b npx vitest run tests/unit/books-report.test.ts --reporter=verbose
 *   BOOKS_REPORT=all npx vitest run tests/unit/books-report.test.ts --reporter=verbose
 */
import { describe, it } from "vitest";
import { checkStyle, sentenceLengths } from "@/lib/ingestion/style";
import { checkQuality } from "@/lib/ingestion/quality";
import { LIBRARY } from "@/supabase/seed/library";

const wanted = process.env.BOOKS_REPORT;

describe.skipIf(!wanted)("books report", () => {
  it("lists problems", () => {
    const slugs = wanted === "all" ? null : new Set((wanted ?? "").split(","));
    const out: string[] = [];
    let ideas = 0;
    for (const b of LIBRARY) {
      if (slugs && !slugs.has(b.slug)) continue;
      const positions = b.ideas.map((i) => i.position);
      if (positions.some((p, i) => p !== i + 1)) out.push(`${b.slug}| positions must be 1..n without gaps`);
      for (const i of b.ideas) {
        ideas += 1;
        const input = { language: "en" as const, ...i.en };
        const reasons = [...checkStyle(input).reasons, ...checkQuality(input).reasons];
        if (reasons.length) out.push(`${b.slug}#${i.position}|${i.en.title}| ${reasons.join(",")} ${sentenceLengths(i.en.story).join(",")}`);
      }
    }
    console.log(`FAILS\n${out.join("\n")}\n(${ideas} ideas checked)`);
  });
});
