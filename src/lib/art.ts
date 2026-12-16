/**
 * Painted art for the site (prompts in ../image-and-video-prompts.md at the project root).
 * When a file lands in public/art/, set its `src` (and `video` for loops) here; nothing else changes.
 * `wash` is the placeholder colour wash shown until then.
 */
type Slot = { src: string | null; video?: string | null; alt: string; wash: [string, string, string] };

export type ArtName = "hero" | "closing" | "problem1" | "problem2" | "problem3" | "candidate" | "demo";

export const art: Record<ArtName, Slot> = {
  hero: {
    src: null,
    video: null,
    alt: "",
    wash: ["#c9d9e4", "#f3dcc0", "#d7c25a"],
  },
  closing: { src: null, video: null, alt: "", wash: ["#f7c99a", "#e3c443", "#7f9a7c"] },
  problem1: { src: null, alt: "A stack of printed resumes on a desk beside a cup of chai", wash: ["#eef0ea", "#e6dccb", "#cfd8cc"] },
  problem2: { src: null, alt: "A phone on a notebook beside a clock showing late afternoon", wash: ["#f2e4cf", "#e7d2b5", "#d6c4a6"] },
  problem3: { src: null, alt: "A wall calendar with months curling past a changing window", wash: ["#e9e4d6", "#dccfb6", "#c9c0a8"] },
  candidate: { src: null, alt: "A candidate on her balcony, taking the AI call on her phone", wash: ["#f4d3b8", "#e7b99a", "#9fb59a"] },
  demo: { src: null, alt: "", wash: ["#eef1f4", "#e8e3d8", "#d9e2d6"] },
};
