import type { Metadata } from "next";
import Link from "next/link";
import { BookTile, Shelf } from "@/components/BookTile";
import { doneCounts, libraryBooks, listBooks, type BookItem } from "@/lib/books";
import { mainCategories } from "@/lib/categories";
import { messagesFor } from "@/lib/i18n/server";
import { requireOnboardedUser } from "@/lib/session";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await requireOnboardedUser("/home");
  return { title: messagesFor(locale).lib.home };
}

const TIPS = "100";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ genre?: string }> }) {
  const { user, locale } = await requireOnboardedUser("/home");
  const genre = ((await searchParams).genre ?? "").slice(0, 60);
  const t = messagesFor(locale);
  const fr = locale === "fr";
  const supabase = await createClient();
  const topics = await mainCategories(supabase);
  const active = genre === TIPS ? TIPS : topics.find((x) => x.slug === genre)?.slug ?? "";

  let content: { title: string; books: BookItem[] }[] = [];
  let current: Awaited<ReturnType<typeof libraryBooks>> = [];
  if (active === TIPS) {
    content = [{ title: fr ? "Les 100 meilleurs conseils" : "The 100 best tips", books: await listBooks(supabase, locale, { slugPrefix: "100-", limit: 60, order: "recent" }) }];
  } else if (active) {
    const topic = topics.find((x) => x.slug === active)!;
    content = [{ title: `${topic.icon ?? ""} ${fr ? topic.name_fr : topic.name_en}`.trim(), books: await listBooks(supabase, locale, { topicIds: [topic.id], limit: 60 }) }];
  } else {
    const [reading, tips, featured, latest] = await Promise.all([
      libraryBooks(supabase, user.id, "in_progress", locale),
      listBooks(supabase, locale, { slugPrefix: "100-", limit: 12, order: "recent" }),
      listBooks(supabase, locale, { featured: true, limit: 12 }),
      listBooks(supabase, locale, { order: "recent", limit: 12 }),
    ]);
    current = reading;
    content = [
      { title: fr ? "Les 100 meilleurs conseils" : "The 100 best tips", books: tips },
      { title: t.lib.featured, books: featured },
      { title: t.lib.latest, books: latest },
    ];
  }
  const counts = await doneCounts(supabase, user.id, content.flatMap((x) => x.books).map((b) => b.id));
  const chip = (on: boolean) => `chip shrink-0 whitespace-nowrap ${on ? "border-accent text-accent" : ""}`;

  return (
    <div className="flex flex-col gap-8">
      <h1 className="sr-only">{t.lib.home}</h1>
      <nav aria-label={fr ? "Genres" : "Genres"} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        <Link href="/home" prefetch={false} className={chip(!active)}>
          {fr ? "Tout" : "All"}
        </Link>
        <Link href={`/home?genre=${TIPS}`} prefetch={false} className={chip(active === TIPS)}>
          💯 {fr ? "100 conseils" : "100 tips"}
        </Link>
        {topics.map((topic) => (
          <Link key={topic.id} href={`/home?genre=${topic.slug}`} prefetch={false} className={chip(active === topic.slug)}>
            {topic.icon} {fr ? topic.name_fr : topic.name_en}
          </Link>
        ))}
      </nav>
      {current.length > 0 && (
        <Shelf title={t.lib.continueReading}>
          {current.map((b) => (
            <BookTile key={b.id} book={b} done={b.done} />
          ))}
        </Shelf>
      )}
      {content.map(({ title, books }) =>
        books.length === 0 ? null : active ? (
          <section key={title} className="flex flex-col gap-3">
            <h2 className="text-xl font-bold tracking-tight">{title}</h2>
            <div className="flex flex-wrap gap-4">
              {books.map((b) => (
                <BookTile key={b.id} book={b} done={counts.get(b.id)} />
              ))}
            </div>
          </section>
        ) : (
          <Shelf key={title} title={title}>
            {books.map((b) => (
              <BookTile key={b.id} book={b} done={counts.get(b.id)} />
            ))}
          </Shelf>
        ),
      )}
    </div>
  );
}
