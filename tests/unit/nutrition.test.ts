import { describe, expect, it } from "vitest";
import { bmr, InputError, plan } from "@/lib/gym/nutrition";

const man = { sex: "male", age: 30, weightKg: 85, heightCm: 180, activity: "moderate", deficitPercent: 20 } as const;

describe("fat-loss numbers", () => {
  it("uses the Mifflin-St Jeor equation, with a +5 constant for men and -161 for women", () => {
    expect(bmr("male", 30, 80, 180)).toBeCloseTo(10 * 80 + 6.25 * 180 - 150 + 5);
    expect(bmr("female", 30, 80, 180)).toBeCloseTo(10 * 80 + 6.25 * 180 - 150 - 161);
    expect(bmr("male", 30, 80, 180) - bmr("female", 30, 80, 180)).toBe(166);
  });

  it("builds a deficit and splits the calories into macros that add up", () => {
    const r = plan(man);
    expect(r.target).toBeLessThan(r.maintenance);
    expect(r.deficit).toBe(r.maintenance - r.target);
    expect(Math.abs(r.proteinG * 4 + r.fatG * 9 + r.carbsG * 4 - r.target)).toBeLessThan(15);
    expect(r.proteinG).toBeGreaterThanOrEqual(Math.round(85 * 1.6));
  });

  it("estimates the weekly loss from the deficit", () => {
    const r = plan(man);
    expect(r.weeklyLossKg).toBeCloseTo((r.deficit * 7) / 7700, 1);
  });

  it("never goes below a common lower limit and says so", () => {
    const r = plan({ sex: "female", age: 50, weightKg: 52, heightCm: 155, activity: "sedentary", deficitPercent: 30 });
    expect(r.target).toBeGreaterThanOrEqual(1200);
    expect(r.warnings.length).toBeGreaterThan(0);
  });

  it("refuses inputs outside the supported range, including under 18", () => {
    expect(() => plan({ ...man, age: 16 })).toThrow(InputError);
    expect(() => plan({ ...man, weightKg: 20 })).toThrow(InputError);
    expect(() => plan({ ...man, deficitPercent: 50 })).toThrow(InputError);
  });
});
