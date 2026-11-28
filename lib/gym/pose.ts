/**
 * A very small stick-figure model (side view, the figure faces right).
 * Angles are compass-like and in degrees: 0 = straight up, 90 = forward (right), 180 = straight down, 270 = backward (left).
 * Each limb segment has its own absolute angle, which keeps the exercise data easy to write and to check.
 */
export type Pose = {
  torso: number;
  uarm: number;
  farm: number;
  thigh: number;
  shin: number;
  /** Optional hand angle (wrist exercises). */
  hand?: number;
  /** Hip position shift in drawing units (x right, y down). */
  hip?: [number, number];
  /** Shoulders raised by this many units (shrugs). */
  lift?: number;
};

export type Point = [number, number];
export type Joints = { hip: Point; shoulder: Point; head: Point; elbow: Point; hand: Point; wrist: Point; wristEnd: Point | null; knee: Point; foot: Point };

export const SEGMENT = { torso: 56, neck: 14, uarm: 34, farm: 32, hand: 9, thigh: 46, shin: 46 } as const;

export function direction(angle: number): Point {
  const r = (angle * Math.PI) / 180;
  return [Math.sin(r), -Math.cos(r)];
}

function add(p: Point, angle: number, length: number): Point {
  const [dx, dy] = direction(angle);
  return [p[0] + dx * length, p[1] + dy * length];
}

export function joints(pose: Pose): Joints {
  const hip: Point = [(pose.hip?.[0] ?? 0), (pose.hip?.[1] ?? 0)];
  const lift = pose.lift ?? 0;
  const shoulderBase = add(hip, pose.torso, SEGMENT.torso);
  const shoulder: Point = [shoulderBase[0], shoulderBase[1] - lift];
  const head = add(shoulder, pose.torso, SEGMENT.neck + 10);
  const elbow = add(shoulder, pose.uarm, SEGMENT.uarm);
  const hand = add(elbow, pose.farm, SEGMENT.farm);
  const wristEnd = pose.hand === undefined ? null : add(hand, pose.hand, SEGMENT.hand);
  const knee = add(hip, pose.thigh, SEGMENT.thigh);
  const foot = add(knee, pose.shin, SEGMENT.shin);
  return { hip, shoulder, head, elbow, hand, wrist: hand, wristEnd, knee, foot };
}

/** Bounding box of both poses, so that the two drawings share one scale. */
export function bounds(poses: Pose[], margin = 26): { minX: number; minY: number; width: number; height: number } {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const pose of poses) {
    const j = joints(pose);
    for (const p of [j.hip, j.shoulder, j.head, j.elbow, j.hand, j.knee, j.foot, ...(j.wristEnd ? [j.wristEnd] : [])]) {
      minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
      minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]);
    }
  }
  return { minX: minX - margin, minY: minY - margin, width: maxX - minX + margin * 2, height: maxY - minY + margin * 2 };
}
