/**
 * Fat-loss numbers for adults, with the Mifflin-St Jeor equation (a standard estimate of resting energy use).
 * These are estimates to start from and adjust with real results, not medical advice.
 */
export type Sex = "male" | "female";
export type Activity = "sedentary" | "light" | "moderate" | "high";

export const ACTIVITY_FACTOR: Record<Activity, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725 };

export type Input = { sex: Sex; age: number; weightKg: number; heightCm: number; activity: Activity; deficitPercent: number };

export type Result = {
  bmr: number;
  maintenance: number;
  target: number;
  deficit: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  weeklyLossKg: number;
  weeklyLossPercent: number;
  warnings: string[];
};

export class InputError extends Error {}

const MINIMUM_KCAL: Record<Sex, number> = { male: 1500, female: 1200 };

export function validate(input: Input): void {
  if (!(input.age >= 18 && input.age <= 80)) throw new InputError("age must be between 18 and 80");
  if (!(input.weightKg >= 35 && input.weightKg <= 250)) throw new InputError("weight must be between 35 and 250 kg");
  if (!(input.heightCm >= 120 && input.heightCm <= 230)) throw new InputError("height must be between 120 and 230 cm");
  if (!(input.deficitPercent >= 5 && input.deficitPercent <= 30)) throw new InputError("deficit must be between 5 and 30 percent");
}

export function bmr(sex: Sex, age: number, weightKg: number, heightCm: number): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
}

export function plan(input: Input): Result {
  validate(input);
  const warnings: string[] = [];
  const resting = bmr(input.sex, input.age, input.weightKg, input.heightCm);
  const maintenance = resting * ACTIVITY_FACTOR[input.activity];
  let target = maintenance * (1 - input.deficitPercent / 100);
  const floor = MINIMUM_KCAL[input.sex];
  if (target < floor) {
    target = floor;
    warnings.push(`The target was raised to ${floor} kcal, a common lower limit for unsupervised dieting. Below that, work with a professional.`);
  }
  if (target < resting) warnings.push("Your target is below your estimated resting energy use. Keep this short and ask a professional before you go on.");
  const deficit = Math.round(maintenance) - Math.round(target);
  const weeklyLossKg = (deficit * 7) / 7700;
  const weeklyLossPercent = (weeklyLossKg / input.weightKg) * 100;
  if (weeklyLossPercent > 1) warnings.push("This pace is above about 1 percent of body weight per week. A smaller deficit is easier to keep and protects muscle.");

  // Protein: about 1.8 g per kg of body weight, never more than 40 percent of the calories.
  let proteinG = Math.round(input.weightKg * 1.8);
  proteinG = Math.min(proteinG, Math.round((target * 0.4) / 4));
  // Fat: about 25 percent of the calories, never less than 0.6 g per kg.
  const fatG = Math.max(Math.round((target * 0.25) / 9), Math.round(input.weightKg * 0.6));
  const carbsG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4));
  return { bmr: Math.round(resting), maintenance: Math.round(maintenance), target: Math.round(target), deficit, proteinG, fatG, carbsG, weeklyLossKg: Math.round(weeklyLossKg * 100) / 100, weeklyLossPercent: Math.round(weeklyLossPercent * 100) / 100, warnings };
}
