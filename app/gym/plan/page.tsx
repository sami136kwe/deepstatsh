import type { Metadata } from "next";
import Link from "next/link";
import { ExerciseFigure } from "@/components/ExerciseFigure";
import { ExerciseMedia } from "@/components/ExerciseMedia";
import { ChevronLeftIcon } from "@/components/Icons";
import { EXERCISES } from "@/lib/gym/data";
import { gifUrl, GIF_REPO_URL } from "@/lib/gym/gifs";
import { FAT_LOSS_NOTES, PLAN_DISCLAIMER, RULES, SCHEDULE, WARM_UP, WEEK } from "@/lib/gym/plan";
import { messagesFor } from "@/lib/i18n/server";
import { requireOnboardedUser } from "@/lib/session";

export const metadata: Metadata = { title: "Weekly plan" };

export default async function PlanPage() {
  const { locale } = await requireOnboardedUser("/gym/plan");
  const t = messagesFor(locale);
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <Link href="/gym" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
        <ChevronLeftIcon className="h-4 w-4" /> {t.lib.gymBack}
      </Link>
      <header className="flex flex-col gap-2">
        <h1 className="reader-title">A weekly plan to repeat</h1>
        <p className="text-lg leading-relaxed">Four sessions a week (upper, lower, upper, lower) built from the Gym exercises. Every muscle is trained about twice a week, with power and speed work for the legs and size work for the arms. Run the same week for 8 to 12 weeks, add a little each week, then reassess.</p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-bold">Your week</h2>
        <ul className="card-surface flex flex-col divide-y divide-line">
          {SCHEDULE.map((d) => (
            <li key={d.day} className="flex justify-between gap-4 p-3">
              <span className="font-semibold">{d.day}</span>
              <span className="text-right text-muted">{d.what}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-bold">Warm-up (every session)</h2>
        <ul className="flex list-disc flex-col gap-1 pl-5">
          {WARM_UP.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </section>

      {WEEK.map((day) => (
        <section key={day.name} className="flex flex-col gap-4" data-testid="plan-day">
          <div>
            <h2 className="text-2xl font-bold">{day.name}</h2>
            <p className="text-muted">{day.focus}</p>
          </div>
          <ol className="flex flex-col gap-5">
            {day.items.map((item, i) => {
              const e = EXERCISES[item.exercise]!;
              return (
                <li key={item.exercise} className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold">
                      <span className="text-accent">{i + 1}.</span> {e.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold">
                      {item.sets} × {item.reps}
                    </span>
                  </div>
                  <p className="text-sm text-muted">Rest {item.rest}{item.note ? ` · ${item.note}` : ""}</p>
                  <ExerciseMedia gif={gifUrl(e.id)} alt={e.name} credit="GIF: ExerciseGymGifsDB">
                    <ExerciseFigure start={e.start} end={e.end} targets={e.targets} gear={e.gear} startLabel={t.lib.gymStart} endLabel={t.lib.gymEnd} title={e.name} />
                  </ExerciseMedia>
                  <Link href="/gym" className="text-sm text-accent">{t.lib.gym}</Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">The rules that make it work</h2>
        <ul className="flex flex-col gap-3">
          {RULES.map((r) => (
            <li key={r.title} className="reader-card reader-card-remember">
              <h3 className="reader-label">{r.title}</h3>
              <p className="leading-relaxed">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-bold">If you are also losing fat</h2>
        <ul className="flex list-disc flex-col gap-1 pl-5">
          {FAT_LOSS_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <Link href="/gym/nutrition" className="btn-primary mt-2 self-start">Open the nutrition guide</Link>
      </section>

      <p className="text-xs text-muted">{PLAN_DISCLAIMER}</p>
      <p className="text-xs text-muted">The GIFs come from <a className="underline" href={GIF_REPO_URL}>ExerciseGymGifsDB</a> and belong to their original authors.</p>
    </div>
  );
}
