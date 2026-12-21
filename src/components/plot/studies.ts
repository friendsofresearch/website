// An illustrative forest plot, used as FoR's recurring picture of research:
// many small studies, each uncertain on its own, pooled into one answer.
// Not real data. Every place it appears is labelled as an illustration.

export const VIEW = { w: 1000, h: 480 };

export type Study = {
  label: string;
  effect: number; // effect size (log scale), negative favours treatment
  half: number; // half-width of the 95% interval
  weight: number; // relative weight, drives the square size
};

export const studies: Study[] = [
  { label: "Study A", effect: -0.35, half: 0.3, weight: 0.7 },
  { label: "Study B", effect: -0.1, half: 0.45, weight: 0.5 },
  { label: "Study C", effect: -0.42, half: 0.22, weight: 1.0 },
  { label: "Study D", effect: 0.08, half: 0.38, weight: 0.6 },
  { label: "Study E", effect: -0.25, half: 0.18, weight: 1.2 },
  { label: "Study F", effect: -0.55, half: 0.5, weight: 0.4 },
  { label: "Study G", effect: -0.18, half: 0.26, weight: 0.9 },
  { label: "Study H", effect: 0.15, half: 0.55, weight: 0.35 },
  { label: "Study I", effect: -0.3, half: 0.2, weight: 1.1 },
];

// Inverse-variance style pooling, simplified for the picture.
const wsum = studies.reduce((s, x) => s + x.weight, 0);
export const pooled = {
  effect: studies.reduce((s, x) => s + x.effect * x.weight, 0) / wsum,
  half: 0.09,
};

export const NULL_X = 720;
export const SCALE = 230;
export const xOf = (e: number) => NULL_X + e * SCALE;
export const ROW0 = 34;
export const ROW_GAP = 40;
export const rowY = (i: number) => ROW0 + i * ROW_GAP;
export const DIAMOND_Y = rowY(studies.length) + 28;

// Deterministic scatter: where each study "lives" before it is pooled.
function rand(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r = rand(7);
// More fragments than rows: every student starts with a small, separate piece.
export const scattered = Array.from({ length: 42 }, (_, i) => ({
  study: studies[i % studies.length],
  x: 30 + r() * 940,
  y: 24 + ((i * 0.618 + r() * 0.35) % 1) * 430,
  angle: -80 + r() * 160,
  fade: 0.35 + r() * 0.65,
}));
export const LABEL_X = 405;
