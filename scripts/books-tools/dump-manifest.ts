import { writeFileSync } from "node:fs";
import { LIBRARY } from "../../supabase/seed/library";

const done = new Set([
  "the-power-of-now", "the-psychology-of-money", "the-simple-path-to-wealth", "crucial-conversations",
  "the-5-love-languages", "attached", "the-courage-to-be-disliked", "how-to-win-friends-and-influence-people", "atomic-habits",
]);
const todo = LIBRARY.filter((b) => !done.has(b.slug)).map((b) => ({
  slug: b.slug, title: b.title, author: b.author, year: b.published_year, topics: b.topics, featured: b.is_featured, summary: b.summary.en, currentIdeas: b.ideas.length,
}));
writeFileSync("/tmp/books-manifest.json", JSON.stringify(todo, null, 1));
console.log(todo.length, "books to cover");
