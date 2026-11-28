import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeftIcon } from "@/components/Icons";
import { NutritionCalculator } from "@/components/NutritionCalculator";
import { messagesFor } from "@/lib/i18n/server";
import { requireOnboardedUser } from "@/lib/session";

export const metadata: Metadata = { title: "Fat-loss nutrition" };

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-xl font-bold">{title}</h2>
    <div className="flex flex-col gap-3 text-lg leading-relaxed">{children}</div>
  </section>
);

const COMPARE = [
  ["Resting energy use", "Higher on average, because men carry more muscle. In the common equation the constant is +5.", "About 160 kcal a day lower on average at the same weight, height and age (the constant is -161)."],
  ["Typical body fat", "Lower on average. Healthy ranges are lower than for women.", "Higher on average, partly from essential fat linked to hormones and reproduction. Healthy ranges are higher."],
  ["Where fat is stored", "More around the belly (visceral fat).", "More around the hips and thighs, though it varies. After menopause, storage often shifts toward the belly."],
  ["Hormones", "Testosterone helps keep muscle. Very large or long deficits can lower it.", "Estrogen and progesterone change through the cycle. Water, appetite and energy can shift, so the scale can move by a kilo or two."],
  ["Main risk of overdoing it", "Loss of muscle and energy, low mood, poor sleep.", "Low energy availability can disturb the cycle and bone health. Do not go for steep, long deficits."],
  ["What stays the same", "The core rule: fat comes off when you eat a bit less than you use, for a long time.", "The same. Protein, lifting weights, sleep and steps work for both."],
];

export default async function NutritionPage() {
  const { locale } = await requireOnboardedUser("/gym/nutrition");
  const t = messagesFor(locale);
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <Link href="/gym" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
        <ChevronLeftIcon className="h-4 w-4" /> {t.lib.gymBack}
      </Link>
      <header className="flex flex-col gap-2">
        <h1 className="reader-title">Nutrition for fat loss</h1>
        <p className="text-lg leading-relaxed">How the process works, in plain words, for men and for women, with a calculator to turn it into numbers. General information, not medical advice.</p>
      </header>

      <Section title="1. How fat loss really works">
        <p>Your body uses energy all day: to stay alive (resting energy), to digest food, to move around, and to train. If the food you eat gives less energy than that total, the body covers the gap by drawing on its stores. Most of those stores are body fat. This gap is called an energy deficit, and it is the one thing every successful fat-loss method has in common.</p>
        <p>When fat is used, it is broken down into fatty acids, which your cells burn for energy. Most of the fat leaves the body as carbon dioxide that you breathe out, and the rest as water. It does not turn into muscle, and it is not burned off in one place only.</p>
        <p>You cannot choose where fat comes from. Doing many sit-ups does not remove belly fat. Your genetics and hormones decide the order in which areas lose fat, so the stubborn areas are often the last to go.</p>
        <p>The scale also reflects water, food in your gut and salt. A weekly average tells you more than one morning does.</p>
      </Section>

      <Section title="2. Your numbers">
        <p>Start with the estimate below, follow it for two to three weeks, and watch your weekly average weight. If it does not move, lower the calories by about 100 to 150 kcal or walk a bit more. If you lose more than about one percent of your weight a week, eat a little more.</p>
        <NutritionCalculator />
      </Section>

      <Section title="3. Men and women: what is different and what is not">
        <div className="card-surface overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-base">
            <thead>
              <tr className="border-b border-line text-sm text-muted">
                <th className="p-3"></th>
                <th className="p-3">Men</th>
                <th className="p-3">Women</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, m, w]) => (
                <tr key={k} className="border-b border-line align-top last:border-0">
                  <th className="p-3 font-semibold">{k}</th>
                  <td className="p-3">{m}</td>
                  <td className="p-3">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>These are averages. Individual people differ a lot, so use them as a guide and not as a rule.</p>
      </Section>

      <Section title="4. What to eat">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li><strong>Protein first.</strong> About 1.6 to 2.2 grams per kilo of body weight a day keeps your muscle while you lose fat and keeps you full. Good sources: eggs, fish, poultry, lean meat, dairy, tofu, tempeh, beans and lentils.</li>
          <li><strong>Fiber and volume.</strong> Vegetables, fruit, beans and whole grains fill you up for few calories. Aim for around 25 to 35 grams of fiber a day.</li>
          <li><strong>Carbohydrates and fats.</strong> Both work. Keep fats at roughly a quarter of your calories or more, and spend the rest on carbohydrates around your training.</li>
          <li><strong>Liquid calories and alcohol.</strong> Sugary drinks and alcohol add many calories without filling you. Cutting them is often the easiest big change.</li>
          <li><strong>Mostly whole foods, with room for the rest.</strong> A flexible plan you can keep beats a perfect plan you drop after two weeks.</li>
          <li><strong>Drink water</strong> and eat slowly. Hunger and thirst can feel alike.</li>
        </ul>
      </Section>

      <Section title="5. Habits that make it stick">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li><strong>Lift weights</strong> two to four times a week. The plan on the previous page is built for it.</li>
          <li><strong>Walk.</strong> A daily goal of 8,000 to 10,000 steps adds a lot of energy use without wearing you out.</li>
          <li><strong>Sleep seven to nine hours.</strong> Short sleep raises hunger and cravings and lowers energy for training.</li>
          <li><strong>Track for a while.</strong> Weighing food for two or three weeks teaches you portion sizes. Then you can ease off.</li>
          <li><strong>Plan breaks.</strong> After eight to twelve weeks of dieting, a week or two at maintenance calories helps your energy and your mood.</li>
          <li><strong>Be patient with plateaus.</strong> Your body weighs less and burns a little less, and water hides fat loss for weeks. Keep the habits and check the average.</li>
        </ul>
      </Section>

      <Section title="6. Common mistakes">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Cutting calories too hard, then losing muscle and quitting.</li>
          <li>Skipping protein and strength training and losing weight that is partly muscle.</li>
          <li>Judging the plan by one day on the scale.</li>
          <li>Relying on cardio and sit-ups alone.</li>
          <li>Banning foods, which often leads to bingeing.</li>
        </ul>
      </Section>

      <Section title="7. Safety">
        <p>This guide is for healthy adults. It is not for people under 18, during pregnancy or breastfeeding, or with a history of an eating disorder. If you have diabetes, a heart, kidney or thyroid condition, or you take medicines, talk to a doctor or a registered dietitian first. If you feel dizzy, stop having your period, or find food and weight taking over your thoughts, stop the diet and ask for help.</p>
      </Section>
    </div>
  );
}
