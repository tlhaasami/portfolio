/* The moving parts of the hero drawing. frame() is a pure function of time, so the server can draw the first frame. */

type Point = [number, number];
export type Attributes = Record<string, string | number>;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => {
  const c = clamp(n);
  return c * c * (3 - 2 * c);
};
const mix = (a: Point, b: Point, n: number): Point => [a[0] + (b[0] - a[0]) * n, a[1] + (b[1] - a[1]) * n];
const add = (a: Point, x: number, y: number): Point => [a[0] + x, a[1] + y];
const at = (p: Point) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const line = (...points: Point[]) => `M${points.map(at).join("L")}`;

/** Finds the elbow or knee between two ends of a limb made of two equal bones. */
function joint(from: Point, to: Point, bone: number, side: 1 | -1): Point {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy) || 1;
  const bend = Math.sqrt(Math.max(0, bone * bone - (length / 2) ** 2)) * side;
  return [from[0] + dx / 2 - (dy / length) * bend, from[1] + dy / 2 + (dx / length) * bend];
}

/** Seconds: types until BREAK, stands up with a coffee, then sits down again. */
export const CYCLE = 15;
export const BREAK = 7.5;
export const PIECES = 6;
export const BUILDS = ["Website", "Web app", "AI tool"];

/** @param time seconds since the start. @param hello 0 = busy, 1 = looking at you and waving. */
export function frame(time: number, hello: number): Record<string, Attributes> {
  const t = time % CYCLE;
  const build = Math.floor(time / CYCLE) % BUILDS.length;
  const reach = ease((t - BREAK) / 0.6) - ease((t - 14.1) / 0.6);
  const up = ease((t - 8.2) / 1.3) - ease((t - 12.8) / 1.2);
  const sip = ease((t - 9.7) / 0.5) - ease((t - 10.6) / 0.5) + ease((t - 11.3) / 0.5) - ease((t - 12.1) / 0.5);
  const typing = 1 - Math.max(reach, hello);
  const breath = Math.sin(time * 2.1) * 1.4;

  const hip = mix([205, 385], [287, 287], up);
  const shoulder = add(mix(add(hip, 28, -122), add(hip, 2, -124), up), 0, breath);
  const head = add(mix(add(shoulder, 14, -58), add(shoulder, 8, -58), up), -sip * 3, sip * 2);
  const arm = add(shoulder, 0, 26);

  const key = (speed: number) => Math.max(0, Math.sin(time * speed)) * -7 * typing;
  const mugOnDesk: Point = [346, 316];
  let near = mix([390, 317 + key(17)], mugOnDesk, reach);
  near = mix(near, add(shoulder, 58, 62), up);
  near = mix(near, add(head, 44, 34), sip);
  let far = mix([410, 315 + key(21)], add(hip, 22, 56), up);
  far = mix(far, add(shoulder, 78 + Math.sin(time * 9) * 13, -72), hello);
  const mug = t > BREAK + 0.6 && t < 14.1 ? near : mugOnDesk;

  const limb = (from: Point, to: Point) => {
    const elbow = joint(from, to, 85, 1);
    return { sleeve: line(from, elbow, mix(elbow, to, 0.72)), cuff: line(mix(elbow, to, 0.7), mix(elbow, to, 0.84)) };
  };
  const nearArm = limb(arm, near);
  const farArm = limb(arm, far);
  const leg = (foot: Point) => line(hip, joint(hip, foot, 108, -1), foot);

  const turn = 1 - hello;
  const look = turn * 15;
  const blink = time % 3.7 < 0.13 ? 0.1 : 1;
  const done = clamp((t / BREAK) * 1.06);
  const leaving = 1 - ease((t - 14.2) / 0.6);

  const parts: Record<string, Attributes> = {
    torso: { d: line(add(hip, 0, -6), add(shoulder, 0, 30)) },
    shirt: { d: line(add(shoulder, 14 - hello * 8, 4), add(shoulder, 22 - hello * 14, 44)) },
    neck: { d: line(add(shoulder, 3, 8), add(head, 0, 20)) },
    nearLeg: { d: leg([300, 500]) },
    farLeg: { d: leg([324, 500]) },
    nearSleeve: { d: nearArm.sleeve },
    nearCuff: { d: nearArm.cuff },
    nearHand: { cx: near[0], cy: near[1] },
    farSleeve: { d: farArm.sleeve },
    farCuff: { d: farArm.cuff },
    farHand: { cx: far[0], cy: far[1] },
    mug: { transform: `translate(${at(mug)}) rotate(${(sip * -24).toFixed(1)})` },
    steam: { opacity: clamp(1 - sip).toFixed(2) },
    chair: { transform: `translate(${(-34 * up).toFixed(1)} 0)` },
    head: { transform: `translate(${at(head)}) rotate(${(4 * typing - sip * 9 + hello * Math.sin(time * 4.5) * 2).toFixed(1)})` },
    face: { transform: `translate(${look.toFixed(1)} 0)` },
    eyes: { transform: `scale(1 ${blink})` },
    ear: { cx: (-33 + 24 * turn).toFixed(1) },
    farEar: { opacity: turn > 0.5 ? 0 : 1 },
    nape: { cx: (-12 * turn).toFixed(1) },
    side: { cx: (-46 + 14 * turn).toFixed(1) },
    bubble: { transform: `translate(${at(add(head, -52, -34))}) scale(${ease(hello).toFixed(2)})` },
    screen: { opacity: (0.35 + 0.65 * typing).toFixed(2) },
  };
  BUILDS.forEach((_, b) => {
    parts[`build${b}`] = { opacity: b === build ? leaving.toFixed(2) : 0 };
    for (let i = 0; i < PIECES; i++) parts[`build${b}-${i}`] = { opacity: clamp(done * PIECES - i).toFixed(2) };
  });
  return parts;
}
