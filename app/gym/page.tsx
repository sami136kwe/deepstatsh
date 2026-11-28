import type { Metadata } from "next";
import Link from "next/link";
import { GROUPS } from "@/lib/gym/data";
import { messagesFor } from "@/lib/i18n/server";
import { requireOnboardedUser } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await requireOnboardedUser("/gym");
  return { title: messagesFor(locale).lib.gym };
}

export default async function GymPage() {
  const { locale } = await requireOnboardedUser("/gym");
  const t = messagesFor(locale);
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t.lib.gym}</h1>
        <p className="mt-1 text-muted">{t.lib.gymIntro}</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link href="/gym/plan" className="card-surface flex flex-col gap-1 border-accent p-4 hover:opacity-90" data-testid="gym-plan">
          <span className="text-lg font-semibold">A weekly plan to repeat</span>
          <span className="text-sm text-muted">4 sessions, with sets, reps, rest and a way to progress</span>
        </Link>
        <Link href="/gym/nutrition" className="card-surface flex flex-col gap-1 border-accent p-4 hover:opacity-90" data-testid="gym-nutrition">
          <span className="text-lg font-semibold">Nutrition for fat loss</span>
          <span className="text-sm text-muted">How it works for men and women, with a calculator</span>
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {GROUPS.map((g) => {
          const count = g.sections.reduce((n, s) => n + s.exercises.length, 0);
          return (
            <li key={g.slug}>
              <Link href={`/gym/${g.slug}`} className="card-surface flex h-full flex-col gap-1 p-4 hover:border-accent" data-testid="gym-group">
                <span className="text-lg font-semibold">{g.name}</span>
                <span className="text-sm text-muted">
                  {g.kind === "guide" ? `${t.lib.gymGuide} · ` : ""}
                  {t.lib.gymExercises(count)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-muted">{t.lib.gymDisclaimer}</p>
    </div>
  );
}
