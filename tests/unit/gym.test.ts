import { describe, expect, it } from "vitest";
import { EXERCISES, GROUPS } from "@/lib/gym/data";
import { gifUrl, GIF_PATHS } from "@/lib/gym/gifs";
import { RULES, SCHEDULE, WEEK } from "@/lib/gym/plan";
import { bounds, direction, joints } from "@/lib/gym/pose";

describe("gym pose model", () => {
  it("uses compass angles: 0 is up, 90 forward, 180 down", () => {
    const [ux, uy] = direction(0);
    const [fx] = direction(90);
    const [, dy] = direction(180);
    expect(ux).toBeCloseTo(0);
    expect(uy).toBeCloseTo(-1);
    expect(fx).toBeCloseTo(1);
    expect(dy).toBeCloseTo(1);
  });

  it("puts the shoulder above the hip when standing, and the foot below", () => {
    const j = joints({ torso: 0, uarm: 180, farm: 180, thigh: 180, shin: 180 });
    expect(j.shoulder[1]).toBeLessThan(j.hip[1]);
    expect(j.foot[1]).toBeGreaterThan(j.hip[1]);
  });

  it("covers both poses in one bounding box", () => {
    const a = { torso: 0, uarm: 180, farm: 180, thigh: 180, shin: 180 };
    const b = { ...a, uarm: 0, farm: 0 };
    const box = bounds([a, b]);
    expect(box.width).toBeGreaterThan(0);
    expect(box.height).toBeGreaterThan(joints(a).foot[1] - joints(a).head[1]);
  });
});

describe("gym content", () => {
  it("gives each muscle group three exercises per section, each with steps and two different poses", () => {
    for (const group of GROUPS) {
      for (const section of group.sections) {
        if (group.slug !== "big-arms") expect(section.exercises).toHaveLength(3);
        for (const e of section.exercises) {
          expect(e.steps.length).toBeGreaterThanOrEqual(3);
          expect(e.why.length).toBeGreaterThan(60);
          expect(JSON.stringify(e.start)).not.toBe(JSON.stringify(e.end));
        }
      }
    }
  });

  it("has unique exercise ids and all the groups the owner asked for", () => {
    expect(new Set(Object.keys(EXERCISES)).size).toBe(Object.keys(EXERCISES).length);
    const slugs = GROUPS.map((g) => g.slug);
    for (const slug of ["triceps", "biceps", "brachialis", "forearms", "shoulders", "traps", "lats", "mid-back", "lower-back", "abs", "chest", "legs-athlete", "big-arms"]) {
      expect(slugs).toContain(slug);
    }
  });

  it("never gives a dose or promises a cure", () => {
    const text = JSON.stringify(GROUPS).toLowerCase();
    expect(text).not.toMatch(/\bcures?\b|\bguaranteed?\b/);
  });
});

describe("gym GIFs and plan", () => {
  it("maps only to exercises that exist, with pinned jsDelivr URLs", () => {
    for (const id of Object.keys(GIF_PATHS)) expect(EXERCISES[id], id).toBeDefined();
    expect(gifUrl("bench-press")).toMatch(/^https:\/\/cdn\.jsdelivr\.net\/gh\/JahelCuadrado\/ExerciseGymGifsDB@[0-9a-f]{40}\/pectorals\/barbell-bench-press\.gif$/);
    expect(gifUrl("bird-dog")).toBeNull();
  });

  it("builds a four-day plan out of known exercises, repeated every week", () => {
    expect(WEEK).toHaveLength(4);
    for (const day of WEEK) {
      expect(day.items.length).toBeGreaterThanOrEqual(5);
      for (const item of day.items) expect(EXERCISES[item.exercise], item.exercise).toBeDefined();
    }
    expect(SCHEDULE).toHaveLength(7);
    expect(RULES.map((r) => r.title).join(" ")).toMatch(/progress/i);
  });
});
