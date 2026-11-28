"use client";

import { useMemo, useState } from "react";
import { plan, type Activity, type Sex } from "@/lib/gym/nutrition";

const ACTIVITIES: { value: Activity; label: string }[] = [
  { value: "sedentary", label: "Mostly sitting, little exercise" },
  { value: "light", label: "Light: 1 to 3 workouts a week" },
  { value: "moderate", label: "Moderate: 3 to 5 workouts a week" },
  { value: "high", label: "High: hard training most days, or a physical job" },
];

export function NutritionCalculator() {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState(30);
  const [weightKg, setWeightKg] = useState(80);
  const [heightCm, setHeightCm] = useState(175);
  const [activity, setActivity] = useState<Activity>("moderate");
  const [deficit, setDeficit] = useState(20);

  const outcome = useMemo(() => {
    try {
      return { result: plan({ sex, age, weightKg, heightCm, activity, deficitPercent: deficit }), error: null as string | null };
    } catch (e) {
      return { result: null, error: e instanceof Error ? e.message : "Check the numbers" };
    }
  }, [sex, age, weightKg, heightCm, activity, deficit]);

  const field = "input";
  return (
    <section className="card-surface flex flex-col gap-4 p-5" aria-label="Calorie and protein calculator" data-testid="nutrition-calculator">
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-sm">
          Sex
          <select className={field} value={sex} onChange={(e) => setSex(e.target.value as Sex)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Age (18 to 80)
          <input className={field} type="number" inputMode="numeric" value={age} onChange={(e) => setAge(Number(e.target.value))} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Weight (kg)
          <input className={field} type="number" inputMode="decimal" value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Height (cm)
          <input className={field} type="number" inputMode="numeric" value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} />
        </label>
      </div>
      <label className="flex flex-col gap-1 text-sm">
        Activity level
        <select className={field} value={activity} onChange={(e) => setActivity(e.target.value as Activity)}>
          {ACTIVITIES.map((a) => (
            <option key={a.value} value={a.value}>
              {a.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Calorie deficit: {deficit} percent below maintenance
        <input type="range" min={10} max={25} step={1} value={deficit} onChange={(e) => setDeficit(Number(e.target.value))} aria-label="Calorie deficit in percent" />
        <span className="text-xs text-muted">10 to 20 percent is gentle and sustainable. Above 25 percent costs muscle, energy and mood.</span>
      </label>

      {outcome.error && <p role="alert" className="text-sm text-danger">{outcome.error}</p>}
      {outcome.result && (
        <div className="flex flex-col gap-3">
          <dl className="grid grid-cols-2 gap-3 text-center">
            {[
              ["Resting energy (BMR)", `${outcome.result.bmr} kcal`],
              ["Maintenance", `${outcome.result.maintenance} kcal`],
              ["Daily target", `${outcome.result.target} kcal`],
              ["Expected loss", `${outcome.result.weeklyLossKg} kg a week`],
              ["Protein", `${outcome.result.proteinG} g`],
              ["Fat", `${outcome.result.fatG} g`],
              ["Carbohydrates", `${outcome.result.carbsG} g`],
              ["Deficit", `${outcome.result.deficit} kcal a day`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-surface-2 p-3">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="text-lg font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          {outcome.result.warnings.map((w) => (
            <p key={w} className="rounded-xl bg-accent-soft p-3 text-sm">{w}</p>
          ))}
          <p className="text-xs text-muted">These are estimates. Weigh yourself on the same mornings, take the weekly average, and adjust the calories by about 100 to 150 kcal if your average weight does not move for two to three weeks.</p>
        </div>
      )}
    </section>
  );
}
