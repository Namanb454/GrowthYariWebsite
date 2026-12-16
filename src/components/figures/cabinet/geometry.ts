/**
 * Fig 1: a card-catalogue cabinet with eight drawers, one per assessment task.
 * Each drawer is as deep as its task is long (8 world units a minute), so the open drawer's
 * length is the task's time. Geometry only: every string here is SVG markup built with the kit.
 */
import {
  boxCorners,
  corners,
  cylinder,
  depthOf,
  dotsSvg,
  faceTextSvg,
  fitProjection,
  haloOf,
  insetPlan,
  iso,
  lineSvg,
  onTop,
  pathOf,
  planOutline,
  radialTicks,
  ring,
  segment,
  sideSeam,
  slabOf,
  solidSvg,
  topMatrix,
  topTicks,
  translateAlong,
  type Plan,
  type Point3,
} from "@/components/iso/iso-kit";
import { tasks } from "@/lib/site";

export const WIDTH = 600;
export const HEIGHT = 420;
const AZIMUTH = 58;
const ELEVATION = 32;

/** World units per minute of task time. */
export const PER_MINUTE = 8;

/* ---------- Layout ---------- */

const CASE: Plan = { x: 0, y: -80, w: 126, d: 80, r: 2 };
const CASE_H = 109;
const CAP: Plan = { x: -3, y: -83, w: 132, d: 86, r: 3 };
const CAP_H = 5;
const PLINTH: Plan = { x: -14, y: -92, w: 170, d: 178, r: 8 };
const PLINTH_H = 9;
const FOOT_H = 5;

const DRAWER_W = 56;
const DRAWER_H = 22;
const COLUMNS = [5, 65];
/** Bottom of each row, top row first. */
const ROWS = [84, 59, 34, 9];

const RULER: Plan = { x: 134, y: 2, w: 9, d: 76, r: 1 };
const RULER_H = 0.6;

export interface Drawer {
  index: number;
  x: number;
  z: number;
  depth: number;
  minutes: number;
  name: string;
  format: string;
}

export const DRAWERS: Drawer[] = tasks.map((task, index) => ({
  index,
  x: COLUMNS[index % 2],
  z: ROWS[Math.floor(index / 2)],
  depth: task.minutes * PER_MINUTE,
  minutes: task.minutes,
  name: task.name,
  format: task.format,
}));

const MOST = Math.max(...DRAWERS.map((d) => d.depth));

export const P = fitProjection(
  [
    ...boxCorners(PLINTH, -PLINTH_H - FOOT_H, 0),
    ...boxCorners(CAP, CASE_H, CASE_H + CAP_H + 8),
    ...boxCorners({ x: 0, y: 0, w: 126, d: MOST + 2, r: 0 }, 9, 106),
  ],
  WIDTH,
  HEIGHT,
  { pad: 14, azimuth: AZIMUTH, elevation: ELEVATION },
);

const at = (p: Point3) => iso(p, P);
const face = (x0: number, x1: number, z0: number, z1: number, y = 0) =>
  pathOf([at([x0, y, z0]), at([x1, y, z0]), at([x1, y, z1]), at([x0, y, z1])], true);

/* ---------- Static art: plinth, cabinet, ruler ---------- */

function plinthSvg() {
  const feet = corners(PLINTH, 20)
    .sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P))
    .map(([x, y]) =>
      solidSvg(cylinder(x, y, 7.5, -PLINTH_H - FOOT_H, 1.6, P, 28), { tone: "lo" }) +
      solidSvg(cylinder(x, y, 5.8, -PLINTH_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }),
    )
    .join("");
  const screwsAt = corners(PLINTH, 9);
  const plate: Plan = { x: PLINTH.x + 12, y: PLINTH.y + PLINTH.d - 22, w: 50, d: 12, r: 2 };
  return [
    `<path class="iso-halo" d="${haloOf(PLINTH, -PLINTH_H - FOOT_H, PLINTH_H, P)}"/>`,
    feet,
    solidSvg(slabOf(PLINTH, -PLINTH_H, PLINTH_H, P, 8, 1.6), { tone: "mid", inner: lineSvg(sideSeam(PLINTH, -PLINTH_H / 2, P, 8), { tone: "faint" }) }),
    lineSvg(planOutline(insetPlan(PLINTH, 5), 0, P), { tone: "lo" }),
    lineSvg(screwsAt.map(([x, y]) => ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }),
    dotsSvg(screwsAt.map(([x, y]) => at([x, y, 0])), { size: 0.5, tone: "mid" }),
    // label plate with three rule lines standing for printed text
    solidSvg(slabOf(plate, 0, 0.8, P, 4), { tone: "lo", crease: "faint" }),
    lineSvg(planOutline(insetPlan(plate, 1.6), 0.8, P), { tone: "faint" }),
    lineSvg(
      [0, 1, 2].map((row) => onTop([[plate.x + 8, plate.y + 3.6 + row * 2.4], [plate.x + (row === 1 ? 30 : 40), plate.y + 3.6 + row * 2.4]], 0.8, P)).join(""),
      { tone: "lo", free: true },
    ),
    dotsSvg([at([plate.x + 3.5, plate.y + plate.d / 2, 0.8]), at([plate.x + plate.w - 3.5, plate.y + plate.d / 2, 0.8])], { size: 0.45, tone: "mid" }),
  ].join("");
}

function cabinetSvg() {
  const railSeams = [82.5, 57.5, 32.5].map((z) => lineSvg(sideSeam(CASE, z, P, 4), { tone: "faint" })).join("");
  const kick = lineSvg(sideSeam(CASE, 5, P, 4), { tone: "faint" });
  const openings = DRAWERS.map((d) => face(d.x - 0.7, d.x + DRAWER_W + 0.7, d.z - 0.7, d.z + DRAWER_H + 0.7)).join("");
  const capPlan = insetPlan(CAP, 6);
  return [
    `<path class="iso-halo" d="${haloOf(CASE, 0, 6, P)}"/>`,
    solidSvg(slabOf(CASE, 0, CASE_H, P, 4, 0.8), { tone: "mid", inner: railSeams + kick }),
    lineSvg(openings, { tone: "lo" }),
    solidSvg(slabOf(CAP, CASE_H, CAP_H, P, 6, 1.2), { tone: "mid", inner: lineSvg(sideSeam(CAP, CASE_H + 1.6, P, 6), { tone: "faint" }) }),
    lineSvg(planOutline(capPlan, CASE_H + CAP_H, P), { tone: "faint" }),
    dotsSvg(corners(CAP, 3.5).map(([x, y]) => at([x, y, CASE_H + CAP_H])), { size: 0.45, tone: "mid" }),
  ].join("");
}

function rulerSvg() {
  const t = topTicks(RULER.y + 2, RULER.y + 2 + 9 * PER_MINUTE, PER_MINUTE, 5, RULER.x + 0.8, RULER_H, [2.4, 4.4], P, "y");
  return [
    solidSvg(slabOf(RULER, 0, RULER_H, P, 3), { tone: "lo", crease: "none" }),
    lineSvg(t.minor, { tone: "lo" }),
    lineSvg(t.major, { tone: "mid" }),
    lineSvg(onTop([[RULER.x + 0.8, RULER.y + 2], [RULER.x + 5.6, RULER.y + 2]], RULER_H, P), { tone: "hi" }),
    dotsSvg([at([RULER.x + 4.5, RULER.y + RULER.d - 2.5, RULER_H])], { size: 0.45, tone: "mid" }),
    faceTextSvg(topMatrix([RULER.x + 7.2, RULER.y + 40], RULER_H, P, "y"), "min", { size: 2.6, tone: "lo", anchor: "middle" }),
  ].join("");
}

export const STATIC_BACK = plinthSvg() + cabinetSvg();
export const STATIC_FRONT = rulerSvg();

/* ---------- Drawers ---------- */

/** The drawer front, pull and label holder, built at rest (closed). Move it with `frontShift`. */
export function frontSvg(d: Drawer, lit: boolean) {
  const cx = d.x + DRAWER_W / 2;
  const mid = d.z + DRAWER_H / 2;
  const front: Plan = { x: d.x, y: 0, w: DRAWER_W, d: 2, r: 1 };
  const holder: Plan = { x: cx - 10, y: 2, w: 20, d: 0.8, r: 0.6 };
  const pull: Plan = { x: cx - 7, y: 2, w: 14, d: 2.6, r: 1.2 };
  const card = (row: number, length: number) => segment([cx - 7, 2.8, mid + 6 - row * 1.6], [cx - 7 + length, 2.8, mid + 6 - row * 1.6], P);
  return [
    solidSvg(slabOf(front, d.z, DRAWER_H, P, 3, 0.5), { tone: lit ? "hi" : "mid", lit }),
    lineSvg(face(d.x + 3, d.x + DRAWER_W - 3, d.z + 3, d.z + DRAWER_H - 3, 2), { tone: "faint" }),
    solidSvg(slabOf(holder, mid + 1.5, 6.5, P, 2), { tone: lit ? "hi" : "mid", crease: "none", lit }),
    lineSvg(card(0, 14) + card(1, 9), { tone: lit ? "lit" : "lo", free: true }),
    dotsSvg([at([cx - 9, 2.8, mid + 4.75]), at([cx + 9, 2.8, mid + 4.75])], { size: 0.4, tone: "mid" }),
    solidSvg(slabOf(pull, mid - 4.5, 3, P, 3, 0.4), { tone: "mid", crease: "faint" }),
  ].join("");
}

export const frontShift = (open: number) => translateAlong(P, [0, open, 0]);

/** The part of the drawer that is out of the cabinet: the dark opening, the box and the cards in it. */
export function bodySvg(d: Drawer, open: number) {
  if (open < 0.6) return "";
  const box: Plan = { x: d.x + 1.5, y: 0, w: DRAWER_W - 3, d: open, r: 0.8 };
  const top = d.z + 19;
  const x0 = box.x + 2.4;
  const x1 = box.x + box.w - 2.4;
  const back = Math.max(0.2, open - 2.4);
  const cards: string[] = [];
  for (let y = 3; y < open - 3.2; y += 3) cards.push(onTop([[x0 + 1.6, y], [x1 - 1.6, y]], top, P));
  return [
    `<path class="cab-hole" d="${face(d.x, d.x + DRAWER_W, d.z, d.z + DRAWER_H)}"/>`,
    solidSvg(slabOf(box, d.z + 1, 18, P, 3, 0.4), { tone: "mid" }),
    lineSvg(onTop([[x0, 0], [x0, back], [x1, back], [x1, 0]], top, P), { tone: "lo" }),
    cards.length ? lineSvg(cards.join(""), { tone: "faint" }) : "",
  ].join("");
}

export const haloSvg = (d: Drawer, open: number) =>
  open < 1 ? "" : `<path class="iso-halo cab-halo" d="${haloOf({ x: d.x + 2, y: 1, w: DRAWER_W - 4, d: open, r: 2 }, 0, 0.1, P)}"/>`;

/** The rider on the ruler marks how far the drawer is out, in minutes. */
const RIDER: Plan = { x: RULER.x - 1, y: RULER.y + 2 - 2, w: 11, d: 4, r: 1 };
export const RIDER_SVG = [
  solidSvg(slabOf(RIDER, RULER_H, 2.6, P, 3, 0.4), { tone: "hi", lit: true }),
  lineSvg(onTop([[RIDER.x + 1.5, RIDER.y + 2], [RIDER.x + RIDER.w - 1.5, RIDER.y + 2]], RULER_H + 2.6, P), { tone: "lit" }),
].join("");

/** Depth key for painter's order: drawers further out are nearer the viewer. */
export const depthKey = (d: Drawer, open: number) => depthOf([d.x + DRAWER_W / 2, open, d.z + DRAWER_H / 2], P);

export const LABEL =
  "A card-catalogue cabinet with eight drawers on a plinth, one drawer for each task of the GrowthYari assessment. Each drawer is as deep as its task is long, eight units a minute, so the open drawer's length is the task's time. A ruler on the plinth and a rider on it read the minutes.";

/* ---------- Stopwatch: its needle reads how far into the assessment the open task ends ---------- */

export const WATCH = { x: 44, y: -38, r: 19 };
const WATCH_Z = CASE_H + CAP_H;
const WATCH_H = 7;
export const WATCH_TOP = WATCH_Z + WATCH_H;
/** Minutes elapsed by the end of each task. */
export const ELAPSED = DRAWERS.map((_, i) => DRAWERS.slice(0, i + 1).reduce((sum, d) => sum + d.minutes, 0));

function watchSvg() {
  const { x, y, r } = WATCH;
  const t = radialTicks(x, y, r - 3.2, 60, 5, WATCH_TOP, [1.4, 2.8], P);
  const crown: Plan = { x: x - 2.6, y: y - r - 5, w: 5.2, d: 5.4, r: 1 };
  return [
    `<path class="iso-halo" d="${haloOf({ x: x - r, y: y - r, w: r * 2, d: r * 2, r }, WATCH_Z, 0.1, P)}"/>`,
    solidSvg(slabOf(crown, WATCH_Z + 1.6, 3.6, P, 3, 0.3), { tone: "mid" }),
    solidSvg(cylinder(x, y - r - 5.6, 3, WATCH_Z + 1, 4.8, P, 20, 0.3), { tone: "mid" }),
    solidSvg(cylinder(x, y, r, WATCH_Z, WATCH_H, P, 64, 0.8), { tone: "mid", inner: lineSvg(sideSeam({ x: x - r, y: y - r, w: r * 2, d: r * 2, r }, WATCH_Z + 2.4, P, 16), { tone: "faint" }) }),
    lineSvg(ring(x, y, r - 1.6, WATCH_TOP, P, 64), { tone: "lo" }),
    lineSvg(ring(x, y, r - 3.2, WATCH_TOP, P, 64), { tone: "faint" }),
    lineSvg(t.minor, { tone: "lo" }),
    lineSvg(t.major, { tone: "mid" }),
    lineSvg(ring(x, y + 7, 3.4, WATCH_TOP, P, 28), { tone: "faint" }),
    faceTextSvg(topMatrix([x, y - 6], WATCH_TOP, P), "min", { size: 2.4, tone: "lo", anchor: "middle" }),
  ].join("");
}

/** The needle at a given number of minutes (a full turn is 60). Rebuilt each frame: it turns about z. */
export function needleSvg(minutes: number) {
  const { x, y, r } = WATCH;
  const a = (minutes / 60) * Math.PI * 2;
  const tip = r - 4;
  const sx = Math.sin(a);
  const sy = -Math.cos(a);
  return [
    lineSvg(onTop([[x - sx * 4, y - sy * 4], [x + sx * tip, y + sy * tip]], WATCH_TOP + 0.4, P), { tone: "lit", free: true }),
    solidSvg(cylinder(x, y, 1.3, WATCH_TOP, 0.8, P, 16), { tone: "hi", crease: "none" }),
  ].join("");
}

export const STATIC_WATCH = watchSvg();
