import { bounds, joints, type Pose } from "@/lib/gym/pose";

export type Target = "uarm" | "farm" | "torso" | "thigh" | "shin" | "shoulder";
export type Gear = "weight" | "bar" | "bench" | "box" | "cable";

type Props = { start: Pose; end: Pose; targets: Target[]; gear: Gear[]; startLabel: string; endLabel: string; title: string };

const BASE = "#9aa3b5";
const HIGHLIGHT = "var(--accent)";

function Figure({ pose, targets, gear, view, ground }: { pose: Pose; targets: Target[]; gear: Gear[]; view: { minX: number; minY: number; width: number; height: number }; ground: number }) {
  const j = joints(pose);
  const on = (t: Target) => targets.includes(t);
  const line = (a: [number, number], b: [number, number], target: boolean) => (
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={target ? HIGHLIGHT : BASE} strokeWidth={target ? 11 : 7} strokeLinecap="round" />
  );
  return (
    <svg viewBox={`${view.minX} ${view.minY} ${view.width} ${view.height}`} className="exercise-svg" role="img" aria-hidden="true">
      <line x1={view.minX} y1={ground} x2={view.minX + view.width} y2={ground} stroke="#3a4152" strokeWidth={2} />
      {gear.includes("bench") && <line x1={j.hip[0] - 4} y1={j.hip[1] + 9} x2={j.shoulder[0] + 6} y2={j.shoulder[1] + 9} stroke="#4a5266" strokeWidth={9} strokeLinecap="round" />}
      {gear.includes("box") && <rect x={j.foot[0] - 30} y={ground - 34} width={60} height={34} rx={3} fill="#3a4152" />}
      {gear.includes("cable") && <line x1={j.hand[0] + 8} y1={j.hand[1]} x2={j.hand[0] + 8} y2={view.minY} stroke="#6b7488" strokeWidth={2} strokeDasharray="4 3" />}
      {line(j.hip, j.knee, on("thigh"))}
      {line(j.knee, j.foot, on("shin"))}
      {line(j.hip, j.shoulder, on("torso"))}
      <circle cx={j.head[0]} cy={j.head[1]} r={11} fill="none" stroke={BASE} strokeWidth={5} />
      {line(j.shoulder, j.elbow, on("uarm"))}
      {line(j.elbow, j.hand, on("farm"))}
      {j.wristEnd && line(j.hand, j.wristEnd, false)}
      {on("shoulder") && <circle cx={j.shoulder[0]} cy={j.shoulder[1]} r={11} fill={HIGHLIGHT} opacity={0.9} />}
      {(gear.includes("weight") || gear.includes("bar")) && <circle cx={j.hand[0]} cy={j.hand[1]} r={gear.includes("weight") ? 9 : 5} fill={gear.includes("weight") ? "#d4d9e4" : "#d4d9e4"} />}
    </svg>
  );
}

/** Two side-view drawings (start and end of the movement) with the target muscle in the accent color. */
export function ExerciseFigure({ start, end, targets, gear, startLabel, endLabel, title }: Props) {
  const view = bounds([start, end]);
  const ground = Math.max(joints(start).foot[1], joints(end).foot[1], joints(start).hand[1], joints(end).hand[1]) + 12;
  const fullView = { ...view, height: Math.max(view.height, ground - view.minY + 10) };
  return (
    <figure className="exercise-figure" aria-label={title}>
      <div className="exercise-panel">
        <Figure pose={start} targets={targets} gear={gear} view={fullView} ground={ground} />
        <figcaption>{startLabel}</figcaption>
      </div>
      <span className="exercise-arrow" aria-hidden="true">→</span>
      <div className="exercise-panel">
        <Figure pose={end} targets={targets} gear={gear} view={fullView} ground={ground} />
        <figcaption>{endLabel}</figcaption>
      </div>
    </figure>
  );
}
