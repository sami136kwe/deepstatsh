/**
 * A weekly plan to repeat: four sessions (upper, lower, upper, lower) built from the Gym exercises.
 * It follows what research on muscle and strength points to: each muscle trained about twice a week, most sets
 * 1 to 3 repetitions short of failure, and a simple rule to add load. Sets and repetitions are starting guides.
 */
export type PlanItem = { exercise: string; sets: string; reps: string; rest: string; note?: string };
export type PlanDay = { name: string; focus: string; items: PlanItem[] };

export const WARM_UP = [
  "5 minutes of easy movement to warm up (brisk walk, bike or light jumping jacks).",
  "Joint circles for the shoulders, hips and ankles, 30 seconds each.",
  "For your first exercise, do two lighter sets (about half the weight, then about 75 percent) before the working sets.",
];

export const WEEK: PlanDay[] = [
  {
    name: "Day 1 · Upper A",
    focus: "Chest, back, shoulders and arms",
    items: [
      { exercise: "bench-press", sets: "3", reps: "5-8", rest: "2-3 min", note: "Your heaviest push of the week." },
      { exercise: "chest-supported-row", sets: "3", reps: "8-12", rest: "2 min" },
      { exercise: "dumbbell-overhead-press", sets: "3", reps: "8-12", rest: "2 min" },
      { exercise: "lat-pulldown", sets: "3", reps: "8-12", rest: "90 s" },
      { exercise: "lateral-raise", sets: "3", reps: "12-20", rest: "60 s" },
      { exercise: "overhead-triceps-extension", sets: "3", reps: "10-15", rest: "60-90 s" },
      { exercise: "incline-dumbbell-curl", sets: "3", reps: "10-15", rest: "60-90 s" },
    ],
  },
  {
    name: "Day 2 · Lower A",
    focus: "Power, hips and abs",
    items: [
      { exercise: "jump-squat", sets: "3", reps: "5", rest: "2 min", note: "Fast and fresh. Stop the set if your jumps get lower." },
      { exercise: "kettlebell-swing", sets: "3", reps: "8-12", rest: "90 s" },
      { exercise: "bulgarian-split-squat", sets: "3", reps: "8-10 each leg", rest: "2 min" },
      { exercise: "romanian-deadlift", sets: "3", reps: "6-10", rest: "2 min" },
      { exercise: "pogo-hops", sets: "3", reps: "15-20", rest: "60 s" },
      { exercise: "cable-crunch", sets: "3", reps: "10-15", rest: "60-90 s" },
    ],
  },
  {
    name: "Day 3 · Upper B",
    focus: "Back, chest, rear shoulders and arms",
    items: [
      { exercise: "pull-up", sets: "3", reps: "5-10", rest: "2-3 min", note: "Use a band or the assisted machine if you cannot reach 5." },
      { exercise: "incline-dumbbell-press", sets: "3", reps: "8-12", rest: "2 min" },
      { exercise: "seated-cable-row", sets: "3", reps: "10-12", rest: "90 s" },
      { exercise: "rear-delt-fly", sets: "3", reps: "12-20", rest: "60 s" },
      { exercise: "cable-fly", sets: "2", reps: "12-15", rest: "60 s" },
      { exercise: "triceps-pushdown", sets: "3", reps: "10-15", rest: "60-90 s" },
      { exercise: "hammer-curl", sets: "3", reps: "10-15", rest: "60-90 s" },
    ],
  },
  {
    name: "Day 4 · Lower B",
    focus: "Speed, single-leg strength and injury protection",
    items: [
      { exercise: "sprint", sets: "6", reps: "15-20 m", rest: "60-90 s", note: "Warm up well. Stop if you feel a pull in a muscle." },
      { exercise: "lateral-bound", sets: "3", reps: "6 each side", rest: "90 s" },
      { exercise: "single-leg-rdl", sets: "3", reps: "8 each leg", rest: "90 s" },
      { exercise: "nordic-hamstring-curl", sets: "3", reps: "4-6", rest: "2 min", note: "Slow lowering. Use your hands to catch yourself." },
      { exercise: "back-extension", sets: "3", reps: "10-15", rest: "60-90 s" },
      { exercise: "hanging-leg-raise", sets: "3", reps: "8-12", rest: "60-90 s" },
      { exercise: "farmers-carry", sets: "3", reps: "30-40 m", rest: "90 s" },
    ],
  },
];

export const SCHEDULE = [
  { day: "Monday", what: "Day 1 · Upper A" },
  { day: "Tuesday", what: "Day 2 · Lower A" },
  { day: "Wednesday", what: "Rest, with a long walk" },
  { day: "Thursday", what: "Day 3 · Upper B" },
  { day: "Friday", what: "Day 4 · Lower B" },
  { day: "Saturday", what: "Optional: 30 to 40 minutes of easy cardio or a sport you enjoy" },
  { day: "Sunday", what: "Rest" },
];

export const RULES = [
  { title: "How hard to train", text: "End most sets with 1 to 3 repetitions left in reserve, so you could have done one to three more with good form. On isolation exercises, the last set can go closer to failure." },
  { title: "How to progress (double progression)", text: "Pick a weight you can lift for the bottom of the repetition range. Each week, try to add a repetition on every set. When you reach the top of the range on all sets with good form, add the smallest weight jump and go back to the bottom of the range." },
  { title: "Write it down", text: "Keep a simple log of weight, sets and repetitions. Beat the last session by one repetition or a little weight, whenever you can do it with good form." },
  { title: "Keep technique first", text: "Learn each movement with a light weight. Film a set from the side if you can, and compare it with the drawing or GIF." },
  { title: "Deload every fifth or sixth week", text: "Cut the number of sets by half and use about 90 percent of your usual weights for one week. Do it earlier if your performance drops for two sessions in a row, your sleep gets worse or your joints ache." },
  { title: "Repeat for 8 to 12 weeks", text: "Run the same plan for two to three months. The same exercises, in the same order, are what let you measure progress. Then change one or two exercises and keep going." },
  { title: "Sleep and recovery", text: "Aim for seven to nine hours of sleep. Muscle grows during recovery, not during the workout." },
];

export const FAT_LOSS_NOTES = [
  "Keep lifting while you lose fat: the weights tell your body to keep its muscle.",
  "Add a daily step goal of about 8,000 to 10,000 steps. It burns energy without wearing you out like hard cardio.",
  "In a calorie deficit your recovery is lower. If your lifts drop or you feel run down, cut about a fifth of the sets rather than the weights, and check your sleep and food.",
  "Judge the plan by your strength and your weekly average weight, not by one morning on the scale.",
];

export const PLAN_DISCLAIMER =
  "A template to start from: no plan is perfect for everyone. Adjust to your level, schedule and injuries, learn the technique, and ask a doctor or a qualified coach if you have pain, an injury or a health condition.";
