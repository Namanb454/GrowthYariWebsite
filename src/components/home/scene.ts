import { clamp } from "@/lib/math";
import { spectrogram, type Voice } from "@/lib/voice";
import { barsFragment, barsVertex, floorFragment, floorVertex } from "./shaders";

export type Vec3 = [number, number, number];
/** Centre x, centre y, half width and half height, in clip space. */
export type Rect = [number, number, number, number];

const SEAT_X = 0.2;
const SEAT_Z = 0.25;
const FRONT = 2.55;

export type SceneFrame = {
  clock: number;
  /** 0 = applicants on the floor, 1 = one voice print. */
  morph: number;
  /** How far the speaker has stood up, 0 to 1. */
  level: number;
  /** How much to darken the parts of the call that are not proof. */
  dim: number;
  /** Low, middle and high voice strength of the speaker. */
  energy: Vec3;
  /** Where the mouse points on the floor, and how strongly. */
  pointer: Vec3;
  speaker: [number, number];
  /** Where the voice print sits. */
  rect: Rect;
  /** How strongly each of the four moments is lit. */
  lit: number[];
};

type Program = { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> };

/** Builds the 3D hero. Returns null when the browser has no WebGL2, and the page still reads without it. */
export function createScene(canvas: HTMLCanvasElement, voice: Voice, moments: [number, number][], small: boolean) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  const cols = small ? 96 : 168;
  const rows = small ? 20 : 27;
  const bars = cols * rows;
  const seats = small ? 25 : 54;
  const lines = Math.ceil(bars / 3 / seats);

  let width = 1;
  let height = 1;
  let matrix = new Float32Array(16);
  let cam = { eye: [0, 0, 0], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], f: 1, aspect: 1 };

  function resize() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    const r = Math.min(window.devicePixelRatio || 1, width < 700 ? 2 : 1.75);
    canvas.width = width * r;
    canvas.height = height * r;
  }

  /** Points the camera. `sway` and `look` move it slightly towards the speaker and the mouse. */
  function aim(sway: number, look: number) {
    const aspect = width / height;
    const wide = aspect > 1.1;
    const eye = wide ? [sway + look * 0.1, 1.62, 4.75] : [sway * 0.4, 1.95, 5.3];
    const target = wide ? [look * 0.16, height < 760 ? 1.2 : 1.08, 0] : [0, 1.36, 0];
    const unit = (a: number[]) => {
      const l = Math.hypot(...a);
      return a.map((v) => v / l);
    };
    const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const z = unit(eye.map((v, i) => v - target[i]));
    const x = unit(cross([0, 1, 0], z));
    const y = cross(z, x);
    const f = 1 / Math.tan((wide ? 0.74 : 0.8) / 2);
    const near = 0.1;
    const far = 40;
    cam = { eye, x, y, z, f, aspect };
    const view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
    const lens = [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += lens[k * 4 + r] * view[c * 4 + k];
        out[c * 4 + r] = s;
      }
    matrix = out;
  }

  /** World point to clip space. */
  function project(x: number, y: number, z: number): [number, number] {
    const [a, b, w] = [0, 1, 3].map((r) => matrix[r] * x + matrix[4 + r] * y + matrix[8 + r] * z + matrix[12 + r]);
    return [a / w, b / w];
  }

  /** The floor point under a pixel, or null above the horizon. */
  function ground(px: number, py: number): [number, number] | null {
    const a = (((px / width) * 2 - 1) * cam.aspect) / cam.f;
    const b = (1 - (py / height) * 2) / cam.f;
    const d = [0, 1, 2].map((i) => cam.x[i] * a + cam.y[i] * b - cam.z[i]);
    if (d[1] > -0.02) return null;
    const t = -cam.eye[1] / d[1];
    return [cam.eye[0] + d[0] * t, cam.eye[2] + d[2] * t];
  }

  /** The nearest applicant to a floor point. */
  function seat(x: number, z: number): [number, number] {
    const r = clamp(Math.round((FRONT - z) / SEAT_Z), 1, lines - 1);
    const shift = (r % 2) * 0.5;
    const c = clamp(Math.round(x / SEAT_X + (seats - 1) / 2 - shift), 0, seats - 1);
    return [(c - (seats - 1) / 2 + shift) * SEAT_X, FRONT - r * SEAT_Z];
  }

  const base = { resize, aim, project, ground, seat, size: () => [width, height] as const };
  if (!gl) return { ...base, live: false, render: () => {}, destroy: () => {} };

  const made = { programs: [] as WebGLProgram[], buffers: [] as WebGLBuffer[], arrays: [] as WebGLVertexArrayObject[] };

  function build(vertex: string, fragment: string): Program {
    const program = gl!.createProgram();
    for (const [type, code] of [
      [gl!.VERTEX_SHADER, vertex],
      [gl!.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, code);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) console.error(gl!.getShaderInfoLog(shader));
      gl!.attachShader(program, shader);
      gl!.deleteShader(shader);
    }
    gl!.linkProgram(program);
    made.programs.push(program);
    const at: Program["at"] = {};
    const n = gl!.getProgramParameter(program, gl!.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const { name } = gl!.getActiveUniform(program, i)!;
      at[name.replace("[0]", "")] = gl!.getUniformLocation(program, name);
    }
    return { program, at };
  }

  function mesh(data: number[], stride: number, offsets: number[]) {
    const array = gl!.createVertexArray();
    const buffer = gl!.createBuffer();
    made.arrays.push(array);
    made.buffers.push(buffer);
    gl!.bindVertexArray(array);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array(data), gl!.STATIC_DRAW);
    offsets.forEach((o, i) => {
      gl!.enableVertexAttribArray(i);
      gl!.vertexAttribPointer(i, 3, gl!.FLOAT, false, stride, o);
    });
    return array;
  }

  // Five faces of a bar (the bottom is never seen): normal, then the two directions along the face.
  const faces = [
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
    [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
  ];
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
  const box = faces.flatMap(([n, a, b]) => corners.flatMap(([x, y]) => [...[0, 1, 2].map((i) => (n[i] + a[i] * x + b[i] * y) / 2), ...n]));

  const barsProgram = build(barsVertex(SEAT_X, SEAT_Z, FRONT), barsFragment);
  const floorProgram = build(floorVertex, floorFragment);
  const cube = mesh(box, 24, [0, 12]);
  const quad = mesh([-0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5], 12, [0]);

  // One pixel for each bar: drawn at a higher resolution first, then averaged, so thin sounds are not lost.
  const fine = spectrogram(voice, cols * 4, rows * 3);
  const pixels = new Uint8Array(bars * 4);
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      let peak = 0;
      let mean = 0;
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 4; i++) {
          const e = fine[((y * 3 + j) * cols * 4 + x * 4 + i) * 4];
          peak = Math.max(peak, e);
          mean += e / 12;
        }
      const o = (y * cols + x) * 4;
      pixels[o] = peak * 0.45 + mean * 0.55;
      pixels[o + 1] = fine[(x * 4 + 2) * 4 + 1];
      pixels[o + 3] = 255;
    }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  function drawBars(f: SceneFrame, mirror: 1 | -1) {
    const { program, at } = barsProgram;
    gl!.useProgram(program);
    gl!.bindVertexArray(cube);
    gl!.uniform1f(at.t, f.clock);
    gl!.uniform1f(at.T, voice.length);
    gl!.uniform1f(at.m, f.morph);
    gl!.uniform1f(at.mir, mirror);
    gl!.uniform1f(at.lvl, f.level);
    gl!.uniform1f(at.dim, f.dim);
    gl!.uniform3fv(at.en, f.energy);
    gl!.uniform3fv(at.ptr, f.pointer);
    gl!.uniform4fv(at.rect, f.rect);
    gl!.uniformMatrix4fv(at.P, false, matrix);
    gl!.uniform2fv(at.spk, f.speaker);
    gl!.uniform2fv(at.foc, moments.flat());
    gl!.uniform1fv(at.amt, f.lit);
    gl!.uniform4i(at.G, cols, rows, seats, lines);
    gl!.drawArraysInstanced(gl!.TRIANGLES, 0, 30, bars);
  }

  function render(f: SceneFrame) {
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    if (f.morph < 0.3) {
      drawBars(f, -1); // the reflection
      const { program, at } = floorProgram;
      gl!.useProgram(program);
      gl!.bindVertexArray(quad);
      gl!.uniformMatrix4fv(at.P, false, matrix);
      gl!.uniform2fv(at.spk, f.speaker);
      gl!.uniform1f(at.lvl, f.level);
      gl!.uniform1f(at.t, f.clock);
      gl!.uniform1f(at.m, f.morph);
      gl!.uniform3fv(at.en, f.energy);
      gl!.enable(gl!.BLEND);
      gl!.depthMask(false);
      gl!.disable(gl!.DEPTH_TEST);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      gl!.enable(gl!.DEPTH_TEST);
      gl!.depthMask(true);
      gl!.disable(gl!.BLEND);
      gl!.clear(gl!.DEPTH_BUFFER_BIT);
    }
    drawBars(f, 1);
  }

  function destroy() {
    made.programs.forEach((p) => gl!.deleteProgram(p));
    made.buffers.forEach((b) => gl!.deleteBuffer(b));
    made.arrays.forEach((a) => gl!.deleteVertexArray(a));
    gl!.deleteTexture(texture);
  }

  return { ...base, live: true, render, destroy };
}
