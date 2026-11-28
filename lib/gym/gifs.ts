/**
 * Exercise GIFs come from the public repository JahelCuadrado/ExerciseGymGifsDB, served by the jsDelivr CDN
 * (nothing is copied into this project). The repository's own disclaimer says the images were collected from the
 * Internet, that its author does not own the rights and that the GIFs belong to their original authors, so this is
 * meant for personal use. Set NEXT_PUBLIC_GYM_GIFS=off to turn them off; the drawings are shown instead.
 */
const COMMIT = "f6d16e977fbee3c04295311c44cb8374ca8ff182";
export const GIF_BASE = `https://cdn.jsdelivr.net/gh/JahelCuadrado/ExerciseGymGifsDB@${COMMIT}`;
export const GIF_REPO_URL = "https://github.com/JahelCuadrado/ExerciseGymGifsDB";

/** Our exercise id -> path of the GIF in the repository (without the extension). */
export const GIF_PATHS: Record<string, string> = {
  "overhead-triceps-extension": "triceps/cable-overhead-triceps-extension-rope-attachment",
  "triceps-pushdown": "triceps/cable-pushdown",
  "close-grip-bench-press": "triceps/barbell-close-grip-bench-press",
  "incline-dumbbell-curl": "biceps/dumbbell-incline-curl",
  "preacher-curl": "biceps/barbell-preacher-curl",
  "standing-barbell-curl": "biceps/barbell-curl",
  "hammer-curl": "biceps/dumbbell-hammer-curl",
  "cross-body-hammer-curl": "biceps/dumbbell-cross-body-hammer-curl",
  "reverse-curl": "biceps/barbell-reverse-curl",
  "wrist-curl": "forearms/barbell-palms-up-wrist-curl-over-a-bench",
  "reverse-wrist-curl": "forearms/dumbbell-reverse-wrist-curl",
  "farmers-carry": "quads/farmers-walk",
  "dumbbell-overhead-press": "delts/dumbbell-seated-shoulder-press",
  "lateral-raise": "delts/dumbbell-lateral-raise",
  "rear-delt-fly": "delts/dumbbell-rear-fly",
  "dumbbell-shrug": "traps/dumbbell-shrug",
  "rack-pull": "glutes/barbell-rack-pull",
  "prone-y-raise": "upper-back/dumbbell-incline-y-raise",
  "pull-up": "lats/pull-up",
  "lat-pulldown": "lats/lever-front-pulldown",
  "straight-arm-pulldown": "lats/cable-straight-arm-pulldown",
  "chest-supported-row": "upper-back/dumbbell-incline-row",
  "seated-cable-row": "upper-back/cable-seated-row",
  "bent-over-row": "upper-back/barbell-bent-over-row",
  "back-extension": "spine/hyperextension",
  "romanian-deadlift": "glutes/barbell-romanian-deadlift",
  "cable-crunch": "abs/cable-kneeling-crunch",
  "hanging-leg-raise": "abs/hanging-leg-raise",
  "ab-wheel-rollout": "abs/wheel-rollerout",
  "incline-dumbbell-press": "pectorals/dumbbell-incline-bench-press",
  "bench-press": "pectorals/barbell-bench-press",
  "cable-fly": "pectorals/cable-middle-fly",
  "jump-squat": "glutes/jump-squat",
  "kettlebell-swing": "glutes/kettlebell-swing",
  "bulgarian-split-squat": "quads/dumbbell-single-leg-split-squat",
  "lateral-bound": "cardio/skater-hops",
  "single-leg-rdl": "glutes/dumbbell-single-leg-deadlift",
};

/** Exercises with no matching GIF (bird dog, box jump, sprints, Nordic curl, pogo hops) keep the drawing. */
export function gifUrl(exerciseId: string): string | null {
  if (process.env.NEXT_PUBLIC_GYM_GIFS === "off") return null;
  const path = GIF_PATHS[exerciseId];
  return path ? `${GIF_BASE}/${path}.gif` : null;
}
