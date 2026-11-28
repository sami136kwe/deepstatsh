"use client";

import { useState } from "react";

/** The exercise GIF when there is one and it loads; otherwise the drawing passed as children. */
export function ExerciseMedia({ gif, alt, credit, children }: { gif: string | null; alt: string; credit: string; children: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (!gif || failed) return <>{children}</>;
  return (
    <figure className="exercise-gif">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={gif} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <figcaption>{credit}</figcaption>
    </figure>
  );
}
