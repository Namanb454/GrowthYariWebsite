/**
 * Hero figure: the hiring bench. One instrument bench that runs the GrowthYari flow left to right.
 *   1. A card reader takes the role card and lights up to five skill lamps (you set up the role).
 *   2. The voice AI hub sends a call down three cables to two phones and a laptop (our voice AI calls).
 *   3. A checker lights its two lamps (every score checked twice), and a printer feeds out the
 *      scorecard with one pill per skill (you read the evidence).
 * Geometry only. Every static string is SVG markup built once with the kit; the few parts that move
 * are rebuilt per frame by the functions at the bottom.
 */
import {
  corners,
  cylinder,
  depthOf,
  dotGrid,
  dotsSvg,
  faceTextSvg,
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
  sideRing,
  sideSeam,
  slabOf,
  solidSvg,
  topMatrix,
  topTicks,
  type Flat,
  type Plan,
  type Point3,
} from "@/components/iso/iso-kit";

export const WIDTH = 960;
export const HEIGHT = 560;
const AZIMUTH = 50;
const ELEVATION = 30;

/* ---------- Layout (world units, z up, bench top at z = 0) ---------- */

const BENCH: Plan = { x: 0, y: 0, w: 652, d: 176, r: 10 };
const BENCH_H = 10;
const FOOT_H = 6;

const READER: Plan = { x: 24, y: 44, w: 96, d: 64, r: 4 };
const READER_H = 36;
const SLOT: Plan = { x: 36, y: 70, w: 72, d: 6, r: 1.5 };
const CARD = { x0: 40, x1: 104, y0: 71.5, y1: 74.5, h: 54 };
/** Card bottom when fully in the reader, and when lifted clear above it. */
export const CARD_IN = READER_H - 30;
export const CARD_OUT = READER_H + 30;
export const LAMPS = [40, 54, 68, 82, 96].map((x) => ({ x, y: READER.y + READER.d + 0.2, z: 19 }));

export const HUB = { x: 250, y: 78, base: 44, body: 37, top: 24 };

const DOCK_H = 7;
const PHONE = { w: 26, d: 3.4, h: 56 };
export interface Device {
  kind: "phone" | "laptop";
  /** Screen rectangle on the device's front face (a plane of constant y). */
  screen: { x0: number; x1: number; z0: number; z1: number; y: number };
}
const PHONE_X = [322, 476];
const LAPTOP: Plan = { x: 372, y: 50, w: 78, d: 52, r: 3 };
const LID: Plan = { x: 372, y: 47.5, w: 78, d: 2.8, r: 1 };
const LID_H = 47;

export const DEVICES: Device[] = [
  { kind: "phone", screen: { x0: PHONE_X[0] + 2.4, x1: PHONE_X[0] + PHONE.w - 2.4, z0: DOCK_H + 4, z1: DOCK_H + PHONE.h - 3, y: 50 + PHONE.d + 0.1 } },
  { kind: "laptop", screen: { x0: LID.x + 4, x1: LID.x + LID.w - 4, z0: 8, z1: LID_H - 3, y: LID.y + LID.d + 0.1 } },
  { kind: "phone", screen: { x0: PHONE_X[1] + 2.4, x1: PHONE_X[1] + PHONE.w - 2.4, z0: DOCK_H + 4, z1: DOCK_H + PHONE.h - 3, y: 50 + PHONE.d + 0.1 } },
];

const CHECKER: Plan = { x: 518, y: 30, w: 40, d: 56, r: 3 };
const CHECKER_H = 30;
export const CHECK_LAMPS = [530, 546].map((x) => ({ x, y: CHECKER.y + CHECKER.d + 0.2, z: 19 }));
export const GAUGE = { x: 538, y: 50, r: 9, z: CHECKER_H + 2 };

const PRINTER: Plan = { x: 568, y: 26, w: 64, d: 62, r: 4 };
const PRINTER_H = 28;
const TRAY: Plan = { x: 572, y: PRINTER.y + PRINTER.d, w: 56, d: 66, r: 2 };
const TRAY_H = 1.6;
export const SHEET = { x: 578, y: PRINTER.y + PRINTER.d, w: 44, d: 58, z: TRAY_H };

/* ---------- Camera ---------- */

const box = (p: Plan, z0: number, z1: number): Point3[] => [
  [p.x, p.y, z0],
  [p.x + p.w, p.y, z0],
  [p.x, p.y + p.d, z0],
  [p.x + p.w, p.y + p.d, z0],
  [p.x, p.y, z1],
  [p.x + p.w, p.y, z1],
  [p.x, p.y + p.d, z1],
  [p.x + p.w, p.y + p.d, z1],
];

export const P = fitProjection(
  [...box(BENCH, -BENCH_H - FOOT_H, 0), ...box({ x: CARD.x0, y: CARD.y0, w: 64, d: 3, r: 0 }, 0, CARD_OUT + CARD.h), ...box(BENCH, 0, 60)],
  WIDTH,
  HEIGHT,
  { pad: 18, azimuth: AZIMUTH, elevation: ELEVATION },
);

export const at = (p: Point3) => iso(p, P);
const face = (x0: number, x1: number, z0: number, z1: number, y: number) => pathOf([at([x0, y, z0]), at([x1, y, z0]), at([x1, y, z1]), at([x0, y, z1])], true);
const sideFace = (y0: number, y1: number, z0: number, z1: number, x: number) => pathOf([at([x, y0, z0]), at([x, y1, z0]), at([x, y1, z1]), at([x, y0, z1])], true);
const fill = (d: string, cls: string) => `<path class="${cls}" d="${d}"/>`;
const rules = (rows: Array<[number, number, number]>, z: number) => lineSvg(rows.map(([x0, x1, y]) => onTop([[x0, y], [x1, y]], z, P)).join(""), { tone: "lo", free: true });
const screws = (plan: Plan, inset: number, z: number) =>
  lineSvg(corners(plan, inset).map(([x, y]) => ring(x, y, 1.6, z, P, 14)).join(""), { tone: "lo" }) +
  dotsSvg(corners(plan, inset).map(([x, y]) => at([x, y, z])), { size: 0.45, tone: "mid" });

/* ---------- Cables: routes on the bench top, z just above it ---------- */

const CZ = 0.7;
const route = (points: Array<[number, number]>): Point3[] => points.map(([x, y]) => [x, y, CZ]);

/** Reader to hub, hub to each device, each device to the checker (rear lane), checker to printer. */
export const ROUTES = {
  role: route([[112, 108], [112, 136], [250, 136], [250, 122]]),
  calls: [
    route([[282, 108.2], [282, 128], [335, 128], [335, 66]]),
    route([[276, 113.5], [276, 138], [411, 138], [411, 102]]),
    route([[270, 117.2], [270, 148], [489, 148], [489, 66]]),
  ],
  results: [
    route([[335, 40], [335, 20], [532, 20], [532, 30]]),
    route([[411, 47.5], [411, 20]]),
    route([[489, 40], [489, 20]]),
  ],
  print: route([[558, 62], [568, 62]]),
};

function cableSvg(points: Point3[]) {
  const d = pathOf(points.map(at));
  return [
    `<path class="hb-cable" d="${d}"/>`,
    lineSvg(d, { tone: "mid" }),
    dotsSvg([at(points[0]), at(points[points.length - 1])], { size: 1.1, tone: "mid" }),
  ].join("");
}

/** Screen polyline of a route, for packets that run along it. */
export const screenRoute = (points: Point3[]): Flat[] => points.map(at);

/* ---------- Bench ---------- */

function benchSvg() {
  const feet = corners(BENCH, 26)
    .sort((a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P))
    .map(([x, y]) => solidSvg(cylinder(x, y, 8, -BENCH_H - FOOT_H, 1.8, P, 28), { tone: "lo" }) + solidSvg(cylinder(x, y, 6, -BENCH_H - FOOT_H + 1.8, FOOT_H - 1.8, P, 28), { tone: "mid" }))
    .join("");
  const ruler: Plan = { x: 22, y: 158, w: 608, d: 10, r: 1.5 };
  const t = topTicks(ruler.x + 4, ruler.x + ruler.w - 4, 6, 5, ruler.y + 0.8, 0.6, [2.2, 4.2], P, "x");
  const plate: Plan = { x: 150, y: 142, w: 56, d: 11, r: 2 };
  return [
    `<path class="iso-halo" d="${haloOf(BENCH, -BENCH_H - FOOT_H, BENCH_H, P)}"/>`,
    feet,
    solidSvg(slabOf(BENCH, -BENCH_H, BENCH_H, P, 8, 1.6), { tone: "mid", inner: lineSvg(sideSeam(BENCH, -BENCH_H / 2, P, 8), { tone: "faint" }) }),
    lineSvg(planOutline(insetPlan(BENCH, 6), 0, P), { tone: "faint" }),
    screws(BENCH, 12, 0),
    // the ruler strip along the front edge
    solidSvg(slabOf(ruler, 0, 0.6, P, 3), { tone: "lo", crease: "none" }),
    lineSvg(t.minor, { tone: "lo" }),
    lineSvg(t.major, { tone: "mid" }),
    // engraved plate for the hub
    solidSvg(slabOf(plate, 0, 0.8, P, 4), { tone: "lo", crease: "faint" }),
    lineSvg(planOutline(insetPlan(plate, 1.5), 0.8, P), { tone: "faint" }),
    faceTextSvg(topMatrix([plate.x + plate.w / 2, plate.y + 7.4], 0.8, P), "VOICE AI", { size: 4.2, tone: "mid", anchor: "middle" }),
    dotsSvg([at([plate.x + 3.4, plate.y + plate.d / 2, 0.8]), at([plate.x + plate.w - 3.4, plate.y + plate.d / 2, 0.8])], { size: 0.45, tone: "mid" }),
    // cables lie on the bench before anything stands on it
    ...ROUTES.results.map(cableSvg),
    cableSvg(ROUTES.role),
    ...ROUTES.calls.map(cableSvg),
    cableSvg(ROUTES.print),
  ].join("");
}

/* ---------- 1. Card reader ---------- */

function readerSvg() {
  const knob = { x: 110, y: 54 };
  const front = READER.y + READER.d;
  return [
    `<path class="iso-halo" d="${haloOf(READER, 0, 6, P)}"/>`,
    solidSvg(slabOf(READER, 0, 6, P, 4, 0.6), { tone: "mid" }),
    solidSvg(slabOf(insetPlan(READER, 3), 6, READER_H - 6, P, 4, 0.8), { tone: "hi", inner: lineSvg(sideSeam(insetPlan(READER, 3), 14, P, 4), { tone: "faint" }) }),
    // lamp bezel strip on the front face
    lineSvg(face(33, 103, 13, 25, front - 2.8), { tone: "faint" }),
    // top: slot with its throat, screws, a vent grille and a knurled knob
    fill(planOutline(SLOT, READER_H, P, 3), "cab-hole"),
    lineSvg(planOutline(SLOT, READER_H, P, 3), { tone: "mid" }),
    lineSvg(planOutline(insetPlan(SLOT, -3), READER_H, P, 3), { tone: "faint" }),
    screws(insetPlan(READER, 3), 4.5, READER_H),
    lineSvg([0, 1, 2, 3, 4].map((i) => onTop([[40 + i * 6, 88], [40 + i * 6, 100]], READER_H, P)).join(""), { tone: "lo" }),
    dotsSvg([at([40, 88, READER_H]), at([40, 100, READER_H]), at([64, 88, READER_H]), at([64, 100, READER_H])], { size: 0.4, tone: "mid" }),
    solidSvg(cylinder(knob.x, knob.y, 6.5, READER_H, 2, P, 28), { tone: "mid" }),
    solidSvg(cylinder(knob.x, knob.y, 5, READER_H + 2, 5, P, 28, 0.4), { tone: "hi", inner: lineSvg(knurl(knob.x, knob.y, 5, READER_H + 2.6, READER_H + 6.4, 22, P), { tone: "faint" }) }),
    dotsSvg([at([knob.x, knob.y - 3, READER_H + 7])], { size: 0.6, tone: "hi" }),
    // the cable gland on the front face, where the role cable leaves
    solidSvg(cylinder(112, front + 0.5, 2.6, 0, 4, P, 18), { tone: "mid" }),
  ].join("");
}

/** The role card, standing in the slot, with its bottom at `bottom`. Only the part above the reader is drawn. */
export function cardSvg(bottom: number, lit: boolean) {
  const top = bottom + CARD.h;
  const z0 = Math.max(bottom, READER_H);
  if (top <= z0 + 0.5) return "";
  const plan: Plan = { x: CARD.x0, y: CARD.y0, w: CARD.x1 - CARD.x0, d: CARD.y1 - CARD.y0, r: 0.8 };
  const y = CARD.y1 + 0.05;
  const parts: string[] = [solidSvg(slabOf(plan, z0, top - z0, P, 3, 0.3), { tone: "hi", lit })];
  const inside = (z: number) => z > z0 + 1.2 && z < top - 1.2;
  // header band, title rules and five skill boxes with their lines
  const band = [top - 9, top - 3].map((z) => Math.min(Math.max(z, z0), top));
  if (band[1] - band[0] > 1) parts.push(fill(face(CARD.x0 + 4, CARD.x1 - 4, band[0], band[1], y), lit ? "hb-band-on" : "hb-band"));
  const text: string[] = [];
  [[top - 14, 40], [top - 17.5, 28]].forEach(([z, w]) => inside(z) && text.push(pathOf([at([CARD.x0 + 5, y, z]), at([CARD.x0 + 5 + w, y, z])])));
  if (text.length) parts.push(lineSvg(text.join(""), { tone: "lo", free: true }));
  const boxes: string[] = [];
  const marks: string[] = [];
  for (let i = 0; i < 5; i++) {
    const z = top - 24 - i * 6;
    if (!inside(z - 2.4) || !inside(z + 2.4)) continue;
    boxes.push(face(CARD.x0 + 5, CARD.x0 + 9.6, z - 2.2, z + 2.2, y));
    marks.push(pathOf([at([CARD.x0 + 12.5, y, z]), at([CARD.x0 + 12.5 + [30, 24, 34, 20, 27][i], y, z])]));
  }
  if (boxes.length) parts.push(fill(boxes.join(""), lit ? "hb-box-on" : "hb-box"), lineSvg(boxes.join(""), { tone: "mid" }), lineSvg(marks.join(""), { tone: "lo", free: true }));
  return parts.join("");
}

/** A round lamp on a front face (a plane of constant y). */
export const lampPath = (x: number, y: number, z: number, r = 3.1) => sideRing([x, y, z], r, "y", P, 20);
export const LAMP_RINGS = LAMPS.map((l) => lampPath(l.x, l.y, l.z, 4.4));

/* ---------- 2. Voice AI hub ---------- */

function hubSvg() {
  const { x, y, base, body, top } = HUB;
  const round = (r: number): Plan => ({ x: x - r, y: y - r, w: r * 2, d: r * 2, r });
  const t = radialTicks(x, y, body - 4, 48, 4, top, [1.2, 2.6], P);
  const grille: Flat[] = [];
  for (let r = 6; r <= 18; r += 4) for (let i = 0; i < Math.round(r * 1.6); i++) {
    const a = (i / Math.round(r * 1.6)) * Math.PI * 2;
    grille.push(at([x + Math.cos(a) * r, y + Math.sin(a) * r, top]));
  }
  return [
    `<path class="iso-halo" d="${haloOf(round(base), 0, 6, P)}"/>`,
    solidSvg(cylinder(x, y, base, 0, 10, P, 72, 0.8), { tone: "mid", inner: lineSvg(sideSeam(round(base), 4, P, 24), { tone: "faint" }) }),
    lineSvg(ring(x, y, base - 3.5, 10, P, 72), { tone: "faint" }),
    solidSvg(cylinder(x, y, body, 10, top - 10, P, 72, 0.8), { tone: "hi", inner: lineSvg(sideSeam(round(body), 16, P, 24), { tone: "faint" }) }),
    lineSvg(t.minor, { tone: "faint" }),
    lineSvg(t.major, { tone: "lo" }),
    lineSvg(ring(x, y, 22, top, P, 64), { tone: "faint" }),
    dotsSvg(grille, { size: 0.55, tone: "mid" }),
  ].join("");
}

/** The status ring on the hub's top. Drawn on its own so it can light. */
export const HUB_RING = ring(HUB.x, HUB.y, HUB.body - 9, HUB.top, P, 72);
export const HUB_CAP = solidSvg(cylinder(HUB.x, HUB.y, 4, HUB.top, 2.4, P, 20, 0.3), { tone: "hi", crease: "none" });

/** Sound rings rising off the hub. `phase` is 0..1 per ring; 0 = born at the cap, 1 = gone. */
export function soundRing(phase: number) {
  const r = 8 + phase * 46;
  const z = HUB.top + 3 + phase * 12;
  return { d: ring(HUB.x, HUB.y, r, z, P, 64), alpha: Math.max(0, Math.sin(phase * Math.PI)) * 0.9 };
}

/* ---------- Devices: two phones on docks and a laptop ---------- */

function phoneSvg(x: number) {
  const dock: Plan = { x: x - 4, y: 40, w: PHONE.w + 8, d: 26, r: 3 };
  const body: Plan = { x, y: 50, w: PHONE.w, d: PHONE.d, r: 1.4 };
  const s = { x0: x + 2.4, x1: x + PHONE.w - 2.4, z0: DOCK_H + 4, z1: DOCK_H + PHONE.h - 3, y: 50 + PHONE.d + 0.1 };
  return [
    `<path class="iso-halo" d="${haloOf(dock, 0, 4, P)}"/>`,
    solidSvg(slabOf(dock, 0, DOCK_H, P, 4, 0.6), { tone: "mid", inner: lineSvg(sideSeam(dock, 3, P, 4), { tone: "faint" }) }),
    lineSvg(planOutline(insetPlan(dock, 2.5), DOCK_H, P, 4), { tone: "faint" }),
    dotsSvg([at([dock.x + 3, dock.y + dock.d - 3, DOCK_H]), at([dock.x + dock.w - 3, dock.y + dock.d - 3, DOCK_H])], { size: 0.45, tone: "mid" }),
    solidSvg(slabOf(body, DOCK_H, PHONE.h, P, 4, 0.4), { tone: "hi" }),
    fill(face(s.x0, s.x1, s.z0, s.z1, s.y), "hb-screen"),
    lineSvg(face(s.x0, s.x1, s.z0, s.z1, s.y), { tone: "lo" }),
    // earpiece and the side button
    lineSvg(pathOf([at([x + PHONE.w / 2 - 3, s.y, s.z1 + 1.6]), at([x + PHONE.w / 2 + 3, s.y, s.z1 + 1.6])]), { tone: "mid" }),
    lineSvg(sideFace(51, 52.6, DOCK_H + 36, DOCK_H + 44, x + PHONE.w + 0.1), { tone: "lo" }),
    // caller: avatar ring and name rules
    lineSvg(sideRing([(s.x0 + s.x1) / 2, s.y, s.z1 - 10], 4.6, "y", P, 24), { tone: "mid" }),
    lineSvg(pathOf([at([s.x0 + 5, s.y, s.z1 - 18]), at([s.x1 - 5, s.y, s.z1 - 18])]), { tone: "lo", free: true }),
  ].join("");
}

function laptopSvg() {
  const s = DEVICES[1].screen;
  const keys = dotGrid(LAPTOP.x + 9, LAPTOP.y + 6, 13, 4, 4.6, 3.5, P);
  const pad: Plan = { x: LAPTOP.x + LAPTOP.w / 2 - 12, y: LAPTOP.y + 30, w: 24, d: 15, r: 1.5 };
  const tileW = (s.x1 - s.x0 - 9) / 2;
  const tiles = [s.x0 + 3, s.x0 + 6 + tileW];
  return [
    `<path class="iso-halo" d="${haloOf(LAPTOP, 0, 4, P)}"/>`,
    solidSvg(slabOf(LID, 2.6, LID_H, P, 3, 0.4), { tone: "hi" }),
    fill(face(s.x0, s.x1, s.z0, s.z1, s.y), "hb-screen"),
    lineSvg(face(s.x0, s.x1, s.z0, s.z1, s.y), { tone: "lo" }),
    dotsSvg([at([(s.x0 + s.x1) / 2, s.y, s.z1 + 1.5])], { size: 0.5, tone: "mid" }),
    // a two-tile video call: the AI customer and the applicant
    lineSvg(tiles.map((x0) => face(x0, x0 + tileW, s.z0 + 11, s.z1 - 3, s.y)).join(""), { tone: "faint" }),
    lineSvg(tiles.map((x0) => sideRing([x0 + tileW / 2, s.y, s.z1 - 13], 5, "y", P, 24)).join(""), { tone: "mid" }),
    solidSvg(slabOf(LAPTOP, 0, 3.5, P, 3, 0.4), { tone: "mid", inner: lineSvg(sideSeam(LAPTOP, 1.6, P, 3), { tone: "faint" }) }),
    dotsSvg(keys, { size: 0.9, tone: "lo" }),
    lineSvg(planOutline(insetPlan({ x: LAPTOP.x + 6, y: LAPTOP.y + 3.5, w: LAPTOP.w - 12, d: 21, r: 1.5 }, 0), 3.5, P, 3), { tone: "faint" }),
    lineSvg(planOutline(pad, 3.5, P, 3), { tone: "lo" }),
  ].join("");
}

/** Voice bars on a device's screen. `level` 0..1 per bar. */
export function barsSvg(device: Device, levels: number[], on: boolean) {
  const s = device.screen;
  const z = device.kind === "phone" ? s.z0 + 13 : s.z0 + 5.5;
  const span = device.kind === "phone" ? [s.x0 + 4, s.x1 - 4] : [s.x0 + 10, s.x1 - 10];
  const gap = (span[1] - span[0]) / (levels.length - 1);
  const d = levels.map((l, i) => {
    const h = 0.6 + l * (device.kind === "phone" ? 5 : 3.6);
    const x = span[0] + i * gap;
    return pathOf([at([x, s.y, z - h]), at([x, s.y, z + h])]);
  });
  return `<path class="hb-bars" data-on="${on ? 1 : 0}" d="${d.join("")}"/>`;
}

/** The green call dot under the bars on each device. */
export const callDot = (device: Device) => {
  const s = device.screen;
  const z = device.kind === "phone" ? s.z0 + 4.2 : s.z0 + 13;
  const x = device.kind === "phone" ? (s.x0 + s.x1) / 2 : s.x1 - 6;
  return lampPath(x, s.y + 0.05, z, 2.4);
};

/* ---------- 3. Checker and printer ---------- */

function checkerSvg() {
  const front = CHECKER.y + CHECKER.d;
  const g = GAUGE;
  const t = radialTicks(g.x, g.y, g.r - 1.8, 24, 4, g.z, [1, 2], P);
  return [
    `<path class="iso-halo" d="${haloOf(CHECKER, 0, 6, P)}"/>`,
    solidSvg(slabOf(CHECKER, 0, CHECKER_H, P, 4, 0.8), { tone: "hi", inner: lineSvg(sideSeam(CHECKER, 6, P, 4), { tone: "faint" }) }),
    screws(CHECKER, 4, CHECKER_H),
    lineSvg(face(523, 553, 13, 25, front + 0.1), { tone: "faint" }),
    solidSvg(cylinder(g.x, g.y, g.r + 1.5, CHECKER_H, 2, P, 40, 0.3), { tone: "mid" }),
    lineSvg(ring(g.x, g.y, g.r, g.z, P, 40), { tone: "lo" }),
    lineSvg(t.minor, { tone: "lo" }),
    lineSvg(t.major, { tone: "mid" }),
    // a toggle on the back of the top
    solidSvg(slabOf({ x: 526, y: 70, w: 8, d: 10, r: 1.5 }, CHECKER_H, 1.6, P, 3), { tone: "mid" }),
    solidSvg(cylinder(530, 75, 1.3, CHECKER_H + 1.6, 4, P, 14), { tone: "hi", crease: "none" }),
  ].join("");
}

/** The gauge needle, swinging from rest (0) to full (1). Rebuilt per frame. */
export function gaugeNeedle(v: number) {
  const g = GAUGE;
  const a = (-120 + v * 240) * (Math.PI / 180);
  const sx = Math.sin(a);
  const sy = -Math.cos(a);
  return (
    lineSvg(onTop([[g.x - sx * 2, g.y - sy * 2], [g.x + sx * (g.r - 2.6), g.y + sy * (g.r - 2.6)]], g.z + 0.3, P), { tone: "lit", free: true }) +
    solidSvg(cylinder(g.x, g.y, 1.2, g.z, 0.8, P, 14), { tone: "hi", crease: "none" })
  );
}

function printerSvg() {
  const front = PRINTER.y + PRINTER.d;
  return [
    `<path class="iso-halo" d="${haloOf(PRINTER, 0, 6, P)}"/>`,
    solidSvg(slabOf(PRINTER, 0, PRINTER_H, P, 4, 0.8), { tone: "hi", inner: lineSvg(sideSeam(PRINTER, 10, P, 4), { tone: "faint" }) }),
    // top: a paper lid seam, a button and a status window
    lineSvg(planOutline({ x: PRINTER.x + 6, y: PRINTER.y + 6, w: PRINTER.w - 12, d: 34, r: 2 }, PRINTER_H, P, 3), { tone: "lo" }),
    rules([[PRINTER.x + 12, PRINTER.x + 40, PRINTER.y + 48], [PRINTER.x + 12, PRINTER.x + 30, PRINTER.y + 52]], PRINTER_H),
    solidSvg(cylinder(PRINTER.x + PRINTER.w - 10, PRINTER.y + 50, 3.4, PRINTER_H, 1.6, P, 20, 0.3), { tone: "mid" }),
    screws(PRINTER, 4, PRINTER_H),
    // the feed throat on the front face, just above the tray
    fill(face(SHEET.x - 1, SHEET.x + SHEET.w + 1, TRAY_H + 0.2, TRAY_H + 3.2, front + 0.1), "cab-hole"),
    lineSvg(face(SHEET.x - 3, SHEET.x + SHEET.w + 3, TRAY_H, TRAY_H + 5, front + 0.1), { tone: "lo" }),
    // tray
    solidSvg(slabOf(TRAY, 0, TRAY_H, P, 3), { tone: "mid", crease: "faint" }),
    lineSvg(planOutline(insetPlan(TRAY, 2), TRAY_H, P, 3), { tone: "faint" }),
  ].join("");
}

/** Pill colours, one per skill row on the scorecard: Strong, Competent, Emerging. */
export const PILLS = ["strong", "competent", "emerging"] as const;

/** The scorecard sheet, fed `feed` (0..1) out of the printer onto the tray. */
export function sheetSvg(feed: number) {
  const length = SHEET.d * feed;
  if (length < 0.8) return "";
  const { x, y, w, z } = SHEET;
  const plan: Plan = { x, y, w, d: length, r: 0.6 };
  const out = (yy: number) => yy < y + length - 1.5;
  const parts = [solidSvg(slabOf(plan, z, 0.4, P, 2), { tone: "mid", crease: "none" })];
  const zz = z + 0.4;
  // header rules
  const head: Array<[number, number, number]> = [[x + 4, x + 24, y + length - 52], [x + 4, x + 16, y + length - 49]];
  const shown = head.filter(([, , yy]) => yy > y + 1 && out(yy));
  if (shown.length) parts.push(rules(shown, zz));
  // three skill rows: a label rule, a coloured pill, a play button
  PILLS.forEach((kind, i) => {
    const yy = y + length - 42 + i * 10;
    if (yy < y + 1.5 || !out(yy + 3)) return;
    const pill: Plan = { x: x + 24, y: yy - 2.6, w: 13, d: 5.2, r: 2.6 };
    parts.push(rules([[x + 4, x + 18 - i * 2, yy]], zz));
    parts.push(fill(planOutline(pill, zz, P, 6), `hb-pill hb-${kind}`));
    parts.push(lineSvg(ring(x + w - 4, yy, 2.2, zz, P, 16), { tone: "mid" }));
    parts.push(dotsSvg([at([x + w - 4, yy, zz])], { size: 0.5, tone: "hi" }));
  });
  // the quote: a green bar and two rules
  const qy = y + length - 10;
  if (qy > y + 2 && out(qy + 3)) {
    parts.push(`<path class="hb-quote" d="${onTop([[x + 4, qy - 2], [x + 4, qy + 3]], zz, P)}"/>`);
    parts.push(rules([[x + 7, x + 34, qy - 1], [x + 7, x + 26, qy + 2]], zz));
  }
  return parts.join("");
}

/* ---------- Painter's order, back to front ---------- */

export const STATIC = {
  bench: benchSvg(),
  reader: readerSvg(),
  hub: hubSvg(),
  phones: PHONE_X.map(phoneSvg),
  laptop: laptopSvg(),
  checker: checkerSvg(),
  printer: printerSvg(),
};

/** Where each step's label is pinned, as a fraction of the figure's width and height. */
const pin = (p: Point3): Flat => {
  const [sx, sy] = at(p);
  return [sx / WIDTH, sy / HEIGHT];
};
export const PINS = [pin([72, 73, CARD_IN + CARD.h + 14]), pin([330, 60, 78]), pin([604, 56, 78])];

export const LABEL =
  "An instrument bench that runs the GrowthYari flow from left to right. A role card drops into a reader and lights five skill lamps. The voice AI hub sends a call along cables to two phones and a laptop, whose voice bars move while the applicants talk. A checker lights two lamps, one for each check, and a printer feeds out the scorecard with a coloured pill for each skill.";
