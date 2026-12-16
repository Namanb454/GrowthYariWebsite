/**
 * Fig 1: the evidence bench. A flat reel-to-reel recorder plays a candidate's call: tape runs from the
 * supply reel past two guide rollers and a playback head to the take-up reel. A cable from the head runs
 * under the tape to a bar of five flag indicators, one per essential in the Hiring Thesis. When the head
 * hears an essential, its flag rises. There is no overall meter: each essential stands on its own.
 */
import {
  boxCorners,
  corners,
  cylinder,
  dotsSvg,
  fitProjection,
  haloOf,
  insetPlan,
  iso,
  knurl,
  lineSvg,
  onTop,
  pathOf,
  planOutline,
  radialTicks,
  ring,
  segment,
  sideArc,
  sideSeam,
  slabOf,
  solidSvg,
  translateAlong,
  type Plan,
  type Plane,
  type Point3,
} from "@/components/iso/iso-kit";

export const WIDTH = 760;
export const HEIGHT = 440;
const AZIMUTH = 52;
const ELEVATION = 31;

/* ---------- Truth: the five essentials and when each was heard ---------- */

export interface Essential {
  name: string;
  /** Call time the head heard it, or null when it never came up. */
  at: string | null;
}

export const ESSENTIALS: Essential[] = [
  { name: "Asks discovery questions", at: "01:04" },
  { name: "Explains the product simply", at: "02:20" },
  { name: "Handles the price objection", at: "03:12" },
  { name: "Speaks the customer's language", at: null },
  { name: "Asks for the next step", at: "05:41" },
];

/* ---------- Layout ---------- */

const DECK: Plan = { x: 0, y: 0, w: 320, d: 178, r: 10 };
const DECK_H = 12;
const FOOT_H = 5;

const PLATTER_Z = 4;
const PLATTER_H = 2.2;
const PACK_Z = PLATTER_Z + PLATTER_H;
const PACK_H = 6.5;
export const TAPE_Z0 = PACK_Z + 0.6;
export const TAPE_Z1 = PACK_Z + PACK_H - 0.6;

export const REELS = [
  { x: 70, y: 72, r: 46, pack: 33, turn: 1 },
  { x: 250, y: 72, r: 46, pack: 24, turn: 1.37 },
];

const ROLLERS: Plane[] = [
  [122, 132],
  [198, 132],
];
const ROLLER_R = 4.4;

const HEAD: Plan = { x: 142, y: 140, w: 36, d: 18, r: 2 };
const HEAD_H = 15;

const BAR: Plan = { x: 102, y: 8, w: 116, d: 20, r: 3 };
const BAR_H = 6;
export const FLAG_XS = [118, 139, 160, 181, 202];
const HOUSING_W = 15;
const HOUSING_D = 12;
const HOUSING_H = 14;
const FLAG_W = 11;
const FLAG_D = 1.6;
const FLAG_H = 16;
export const FLAG_RISE = 18;

export const P = fitProjection(
  [...boxCorners(DECK, -DECK_H - FOOT_H, 0), ...boxCorners(BAR, 0, BAR_H + HOUSING_H + FLAG_RISE + 2)],
  WIDTH,
  HEIGHT,
  { pad: 12, azimuth: AZIMUTH, elevation: ELEVATION },
);

const at = (p: Point3) => iso(p, P);
const join = (list: string[]) => list.join("");

/* ---------- Deck ---------- */

function deckSvg() {
  const feet = corners(DECK, 22).map(([x, y]) =>
    solidSvg(cylinder(x, y, 8, -DECK_H - FOOT_H, 1.6, P, 28), { tone: "lo" }) +
    solidSvg(cylinder(x, y, 6.2, -DECK_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }),
  );
  const screws = corners(DECK, 8);
  const panel = insetPlan(DECK, 6);
  return join([
    `<path class="iso-halo" d="${haloOf(DECK, -DECK_H - FOOT_H, DECK_H, P)}"/>`,
    ...feet,
    solidSvg(slabOf(DECK, -DECK_H, DECK_H, P, 10, 1.6), { tone: "mid", inner: lineSvg(sideSeam(DECK, -DECK_H + 4, P, 10), { tone: "faint" }) }),
    lineSvg(planOutline(panel, 0, P), { tone: "lo" }),
    lineSvg(join(screws.map(([x, y]) => ring(x, y, 2.3, 0, P, 16))), { tone: "lo" }),
    dotsSvg(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5, tone: "mid" }),
  ]);
}

/* ---------- Indicator bar with five flags (back) ---------- */

function barSvg() {
  const screws: Plane[] = [
    [BAR.x + 4, BAR.y + BAR.d / 2],
    [BAR.x + BAR.w - 4, BAR.y + BAR.d / 2],
  ];
  return join([
    `<path class="iso-halo" d="${haloOf(BAR, 0, 0.1, P)}"/>`,
    solidSvg(slabOf(BAR, 0, BAR_H, P, 4, 0.6), { tone: "mid" }),
    lineSvg(planOutline(insetPlan(BAR, 2), BAR_H, P, 4), { tone: "faint" }),
    dotsSvg(screws.map(([x, y]) => at([x, y, BAR_H])), { size: 0.45, tone: "mid" }),
  ]);
}

/** Housing for flag i, drawn behind its flag; `front` is the lip in front of the flag slot. */
export function housingSvg(i: number) {
  const x = FLAG_XS[i] - HOUSING_W / 2;
  const back: Plan = { x, y: BAR.y + 3, w: HOUSING_W, d: 4.6, r: 0.8 };
  return solidSvg(slabOf(back, BAR_H, HOUSING_H, P, 3, 0.4), { tone: "mid" });
}

export function housingFrontSvg(i: number, up: boolean) {
  const x = FLAG_XS[i] - HOUSING_W / 2;
  const front: Plan = { x, y: BAR.y + 3 + 4.6 + FLAG_D + 0.4, w: HOUSING_W, d: HOUSING_D - 4.6 - FLAG_D - 0.4, r: 0.8 };
  const lamp = [FLAG_XS[i], front.y + front.d - 1.6] as Plane;
  return join([
    solidSvg(slabOf(front, BAR_H, HOUSING_H - 1, P, 3, 0.4), { tone: "mid" }),
    lineSvg(ring(lamp[0], lamp[1], 1.4, BAR_H + HOUSING_H - 1, P, 16), { tone: up ? "lit" : "lo" }),
    dotsSvg([at([lamp[0], lamp[1], BAR_H + HOUSING_H - 1])], { size: up ? 0.7 : 0.4, tone: up ? "hi" : "lo" }),
  ]);
}

/** The flag at rest (down in its slot). Raise it with `flagShift`. */
export function flagSvg(i: number, lit: boolean) {
  const x = FLAG_XS[i] - FLAG_W / 2;
  const flag: Plan = { x, y: BAR.y + 3 + 4.6 + 0.2, w: FLAG_W, d: FLAG_D, r: 0.4 };
  const z = BAR_H + HOUSING_H - FLAG_H + 0.5;
  return join([
    solidSvg(slabOf(flag, z, FLAG_H, P, 2, 0.3), { tone: lit ? "hi" : "mid", lit }),
    lineSvg(segment([x + 1.6, flag.y + FLAG_D, z + FLAG_H - 3], [x + FLAG_W - 1.6, flag.y + FLAG_D, z + FLAG_H - 3], P), { tone: lit ? "lit" : "lo" }),
  ]);
}

export const flagShift = (rise: number) => translateAlong(P, [0, 0, rise]);

/* ---------- Cable from the head to the bar, under the tape ---------- */

const CABLE: Point3[] = [
  [160, HEAD.y, 0.6],
  [160, 104, 0.6],
  [160, BAR.y + BAR.d, 0.6],
];
export const CABLE_D = pathOf(CABLE.map(at));
function cableSvg() {
  return join([
    lineSvg(CABLE_D, { tone: "mid" }),
    dotsSvg([at(CABLE[0]), at(CABLE[2])], { size: 0.9, tone: "mid" }),
  ]);
}

/* ---------- Reels ---------- */

function reelStaticSvg(reel: (typeof REELS)[number]) {
  const { x, y, r, pack } = reel;
  return join([
    solidSvg(cylinder(x, y, 12, 0, PLATTER_Z, P, 32), { tone: "lo" }),
    `<path class="iso-halo" d="${haloOf({ x: x - r, y: y - r, w: r * 2, d: r * 2, r }, 0, 0.1, P)}"/>`,
    solidSvg(cylinder(x, y, r, PLATTER_Z, PLATTER_H, P, 72, 0.6), { tone: "mid" }),
    lineSvg(ring(x, y, r - 2.6, PACK_Z, P, 72), { tone: "faint" }),
    solidSvg(cylinder(x, y, pack, PACK_Z, PACK_H, P, 64), { tone: "hi", className: "rec-pack" }),
    lineSvg(join([pack - 5, pack - 11, pack - 17].filter((v) => v > 10).map((v) => ring(x, y, v, PACK_Z + PACK_H, P, 56))), { tone: "lo", className: "rec-wind" }),
    lineSvg(sideArc(x, y, pack, PACK_Z + PACK_H / 2, P, 32), { tone: "lo", className: "rec-wind" }),
    solidSvg(cylinder(x, y, 9, PACK_Z, PACK_H + 2.4, P, 32, 0.4), { tone: "mid" }),
  ]);
}

/** The parts of a reel that turn: strobe marks on the platter rim and three hub notches. */
export function reelTurnSvg(index: number, angle: number) {
  const { x, y, r } = REELS[index];
  const strobe = radialTicks(x, y, r - 0.6, 36, 1000, PACK_Z, [1.6, 1.6], P, angle);
  const top = PACK_Z + PACK_H + 2.4;
  const notches: string[] = [];
  for (let k = 0; k < 3; k++) {
    const a = angle + (k * Math.PI * 2) / 3;
    const sx = Math.sin(a);
    const sy = -Math.cos(a);
    notches.push(onTop([[x + sx * 3.2, y + sy * 3.2], [x + sx * 8.4, y + sy * 8.4]], top, P));
  }
  return join([
    lineSvg(strobe.minor, { tone: "lo" }),
    lineSvg(join(notches), { tone: "lo" }),
    solidSvg(cylinder(x, y, 2.6, top, 1.8, P, 16), { tone: "hi", crease: "none" }),
  ]);
}

/* ---------- Tape path ---------- */

/** Tangent point on a circle (c, r) for a line through q, on the side picked by `side` (+1 / −1). */
function tangent([cx, cy]: Plane, r: number, [qx, qy]: Plane, side: number): Plane {
  const dx = qx - cx;
  const dy = qy - cy;
  const d = Math.hypot(dx, dy);
  const a = Math.atan2(dy, dx) + side * Math.acos(r / d);
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

const L_BACK: Plane = [ROLLERS[0][0], ROLLERS[0][1] - ROLLER_R];
const R_BACK: Plane = [ROLLERS[1][0], ROLLERS[1][1] - ROLLER_R];
const HEAD_FACE: Plane[] = [
  [HEAD.x + 4, HEAD.y - 0.2],
  [HEAD.x + HEAD.w - 4, HEAD.y - 0.2],
];
const TAPE_PATH: Plane[] = [
  tangent([REELS[0].x, REELS[0].y], REELS[0].pack, L_BACK, -1),
  [L_BACK[0] + 2.2, L_BACK[1] + 0.6],
  HEAD_FACE[0],
  HEAD_FACE[1],
  [R_BACK[0] - 2.2, R_BACK[1] + 0.6],
  tangent([REELS[1].x, REELS[1].y], REELS[1].pack, R_BACK, 1),
];

function ribbon(a: Plane, b: Plane) {
  return pathOf([at([a[0], a[1], TAPE_Z0]), at([b[0], b[1], TAPE_Z0]), at([b[0], b[1], TAPE_Z1]), at([a[0], a[1], TAPE_Z1])], true);
}

function tapeSvg() {
  const faces: string[] = [];
  for (let k = 0; k < TAPE_PATH.length - 1; k++) faces.push(`<path class="rec-tape" d="${ribbon(TAPE_PATH[k], TAPE_PATH[k + 1])}"/>`);
  const edge = onTop(TAPE_PATH, TAPE_Z1, P);
  return join([...faces, lineSvg(edge, { tone: "hi" }), lineSvg(onTop(TAPE_PATH, TAPE_Z0, P), { tone: "mid" })]);
}

/** Moving dashes along the tape's top edge: the tape running. */
export const TAPE_FLOW = onTop(TAPE_PATH, TAPE_Z1 - 1.4, P);

function rollersSvg() {
  return join(
    ROLLERS.map(([x, y]) =>
      join([
        solidSvg(cylinder(x, y, ROLLER_R + 2.4, 0, 2, P, 28), { tone: "lo" }),
        solidSvg(cylinder(x, y, ROLLER_R, 2, TAPE_Z1 + 1.4, P, 28), { tone: "mid", inner: lineSvg(sideArc(x, y, ROLLER_R, TAPE_Z0 - 0.4, P, 16) + sideArc(x, y, ROLLER_R, TAPE_Z1 + 0.4, P, 16), { tone: "faint" }) }),
        solidSvg(cylinder(x, y, ROLLER_R + 1.6, TAPE_Z1 + 3.4, 1.4, P, 28, 0.3), { tone: "mid" }),
        dotsSvg([at([x, y, TAPE_Z1 + 4.8])], { size: 0.5, tone: "mid" }),
      ]),
    ),
  );
}

/* ---------- Playback head ---------- */

function headSvg() {
  const shield: Plan = { x: HEAD.x + 9, y: HEAD.y - 1.4, w: HEAD.w - 18, d: 3, r: 1.4 };
  const gap = HEAD.x + HEAD.w / 2;
  return join([
    `<path class="iso-halo" d="${haloOf(HEAD, 0, 0.1, P)}"/>`,
    solidSvg(slabOf(HEAD, 0, HEAD_H, P, 4, 0.8), { tone: "mid", inner: lineSvg(sideSeam(HEAD, 5, P, 4), { tone: "faint" }) }),
    lineSvg(planOutline(insetPlan(HEAD, 3), HEAD_H, P, 4), { tone: "faint" }),
    dotsSvg(corners(HEAD, 3).map(([x, y]) => at([x, y, HEAD_H])), { size: 0.45, tone: "mid" }),
    solidSvg(slabOf(shield, TAPE_Z0 - 1, TAPE_Z1 - TAPE_Z0 + 2, P, 3, 0.3), { tone: "hi" }),
    lineSvg(segment([gap, shield.y, TAPE_Z0 - 0.6], [gap, shield.y, TAPE_Z1 + 0.6], P), { tone: "lit" }),
  ]);
}

/* ---------- Front controls: label plate, knob, transport keys ---------- */

const KEYS = [0, 1, 2, 3].map((k) => ({ x: 214 + k * 19, y: 150, w: 16, d: 16, r: 1.6 }) as Plan);
export const PLAY_KEY = 2;

function controlsSvg() {
  const plate: Plan = { x: 22, y: 148, w: 58, d: 14, r: 2 };
  const knob = { x: 104, y: 156, r: 8 };
  const keyRow: Plan = { x: 210, y: 146, w: 84, d: 24, r: 3 };
  return join([
    solidSvg(slabOf(plate, 0, 0.8, P, 4), { tone: "lo", crease: "faint" }),
    lineSvg(planOutline(insetPlan(plate, 1.6), 0.8, P), { tone: "faint" }),
    lineSvg(join([0, 1, 2].map((row) => onTop([[plate.x + 8, plate.y + 3.8 + row * 2.6], [plate.x + (row === 1 ? 34 : 46), plate.y + 3.8 + row * 2.6]], 0.8, P))), { tone: "lo", free: true }),
    dotsSvg([at([plate.x + 3.5, plate.y + plate.d / 2, 0.8]), at([plate.x + plate.w - 3.5, plate.y + plate.d / 2, 0.8])], { size: 0.45, tone: "mid" }),
    lineSvg(radialTicks(knob.x, knob.y, knob.r + 5, 11, 5, 0, [1.4, 2.6], P, -Math.PI * 0.75, Math.PI * 1.5).minor, { tone: "lo" }),
    lineSvg(radialTicks(knob.x, knob.y, knob.r + 5, 11, 5, 0, [1.4, 2.6], P, -Math.PI * 0.75, Math.PI * 1.5).major, { tone: "mid" }),
    solidSvg(cylinder(knob.x, knob.y, knob.r, 0, 6, P, 40, 0.5), { tone: "mid", inner: lineSvg(knurl(knob.x, knob.y, knob.r, 0.6, 5.4, 36, P), { tone: "faint" }) }),
    lineSvg(onTop([[knob.x, knob.y], [knob.x + 5, knob.y - 4]], 6, P), { tone: "hi", free: "end" }),
    solidSvg(slabOf(keyRow, 0, 1.2, P, 4), { tone: "lo", crease: "faint" }),
    ...KEYS.map((key, k) => solidSvg(slabOf(key, 1.2, k === PLAY_KEY ? 2.2 : 4.4, P, 3, 0.5), { tone: k === PLAY_KEY ? "hi" : "mid", lit: k === PLAY_KEY })),
    lineSvg(join(KEYS.map((key) => onTop([[key.x + 5, key.y + key.d / 2], [key.x + key.w - 5, key.y + key.d / 2]], key === KEYS[PLAY_KEY] ? 3.4 : 5.6, P))), { tone: "lo", free: true }),
  ]);
}

export const DECK_SVG = deckSvg() + barSvg();
export const HOUSINGS = FLAG_XS.map((_, i) => housingSvg(i));
export const CABLE_SVG = cableSvg();
export const REELS_SVG = REELS.map(reelStaticSvg);
export const TAPE_SVG = tapeSvg();
export const FRONT_SVG = rollersSvg() + headSvg() + controlsSvg();

export const LABEL =
  "A flat reel-to-reel recorder playing a candidate's sales call. Tape runs from the supply reel past two guide rollers and a playback head to the take-up reel. A cable from the head runs under the tape to a bar of five flag indicators, one for each essential in the hiring thesis. Each flag rises when the head hears that essential; four rise and one stays down. There is no overall score meter.";
