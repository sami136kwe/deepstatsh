import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExerciseFigure } from "@/components/ExerciseFigure";
import { ExerciseMedia } from "@/components/ExerciseMedia";
import { ChevronLeftIcon } from "@/components/Icons";
import { groupBySlug } from "@/lib/gym/data";
import { gifUrl, GIF_REPO_URL } from "@/lib/gym/gifs";
import { messagesFor } from "@/lib/i18n/server";
import { requireOnboardedUser } from "@/lib/session";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const group = groupBySlug((await params).slug);
  return group ? { title: group.name } : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="flex flex-col gap-1.5">
      <h4 className="reader-label">{title}</h4>
      <ul className="flex list-disc flex-col gap-1 pl-5 text-ink/90">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function GymGroupPage({ params }: Params) {
  const { slug } = await params;
  const { locale } = await requireOnboardedUser(`/gym/${slug}`);
  const group = groupBySlug(slug);
  if (!group) notFound();
  const t = messagesFor(locale);
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <Link href="/gym" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink">
        <ChevronLeftIcon className="h-4 w-4" /> {t.lib.gymBack}
      </Link>
      <header className="flex flex-col gap-3">
        <h1 className="reader-title">{group.name}</h1>
        <section className="flex flex-col gap-1">
          <h2 className="reader-label">{t.lib.gymAbout}</h2>
          <p className="text-lg leading-relaxed">{group.about}</p>
        </section>
        <section className="flex flex-col gap-1">
          <h2 className="reader-label">{t.lib.gymScience}</h2>
          <p className="text-lg leading-relaxed">{group.science}</p>
        </section>
      </header>

      {group.sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.note && <p className="mt-1 text-muted">{section.note}</p>}
          </div>
          <ol className="flex flex-col gap-8">
            {section.exercises.map((exercise, index) => (
              <li key={exercise.id} className="flex flex-col gap-4" data-testid="exercise">
                <h3 className="text-2xl font-bold leading-snug">
                  <span className="text-accent">{index + 1}.</span> {exercise.name}
                </h3>
                <p className="text-sm text-muted">
                  {t.lib.gymEquipment}: {exercise.equipment}
                </p>
                <ExerciseMedia gif={gifUrl(exercise.id)} alt={exercise.name} credit="GIF: ExerciseGymGifsDB">
                  <ExerciseFigure
                    start={exercise.start}
                    end={exercise.end}
                    targets={exercise.targets}
                    gear={exercise.gear}
                    startLabel={t.lib.gymStart}
                    endLabel={t.lib.gymEnd}
                    title={exercise.name}
                  />
                </ExerciseMedia>
                <section className="flex flex-col gap-1">
                  <h4 className="reader-label">{t.lib.gymWhy}</h4>
                  <p className="text-lg leading-relaxed">{exercise.why}</p>
                </section>
                <List title={t.lib.gymSteps} items={exercise.steps} />
                <List title={t.lib.gymTips} items={exercise.tips} />
                <List title={t.lib.gymMistakes} items={exercise.mistakes} />
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="text-xs text-muted">{t.lib.gymDisclaimer}</p>
      <p className="text-xs text-muted">GIFs: <a className="underline" href={GIF_REPO_URL}>ExerciseGymGifsDB</a>, which belong to their original authors.</p>
    </div>
  );
}
