import Image from "next/image";
import { coverColors } from "@/lib/books-logic";

type Props = { title: string; author: string; coverUrl?: string | null; seed: string; size?: "sm" | "md" | "lg" };

const SIZES = { sm: { width: 128, height: 192 }, md: { width: 160, height: 240 }, lg: { width: 208, height: 320 } } as const;
const TITLE = { sm: "1.125rem", md: "1.25rem", lg: "1.875rem" } as const;
const PX = { sm: [128, 192], md: [160, 240], lg: [208, 320] } as const;

/** A book cover: the real one when known, otherwise a generated typographic cover. */
export function BookCover({ title, author, coverUrl, seed, size = "md" }: Props) {
  const box = "book-cover";
  const dims = SIZES[size];
  if (coverUrl) {
    return <Image src={coverUrl} alt="" width={PX[size][0]} height={PX[size][1]} className={`${box} object-cover`} style={dims} />;
  }
  const c = coverColors(seed);
  return (
    <div
      aria-hidden="true"
      className={box}
      style={{ ...dims, padding: "1rem", background: `linear-gradient(155deg, ${c.from}, ${c.to})`, color: "#fff" }}
    >
      <span style={{ position: "absolute", right: -24, top: -24, width: 80, height: 80, borderRadius: 9999, opacity: 0.3, background: c.accent }} />
      <span style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 8, background: "rgba(0,0,0,0.25)" }} />
      <span style={{ position: "relative", paddingLeft: 4, fontFamily: "var(--font-serif)", fontWeight: 700, lineHeight: 1.15, fontSize: TITLE[size] }}>{title}</span>
      <span style={{ position: "relative", paddingLeft: 4, fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", opacity: 0.9 }}>{author}</span>
    </div>
  );
}
