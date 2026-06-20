// Single source of truth for where each scene lives along the 0..1 scroll
// journey. Scenes AND the camera rig read these bands so they stay in sync.

export const BANDS = {
  blueprint: [0.0, 0.05],
  foundations: [0.05, 0.13],
  company: [0.13, 0.23],
  services: [0.23, 0.34],
  projects: [0.34, 0.45],
  publicWorks: [0.45, 0.55],
  privateWorks: [0.55, 0.65],
  live: [0.65, 0.76],
  certifications: [0.76, 0.85],
  people: [0.85, 0.93],
  contact: [0.93, 1.0],
} as const;

export type SceneId = keyof typeof BANDS;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Local progress 0..1 within a scene's band. */
export function local(p: number, id: SceneId): number {
  const [s, e] = BANDS[id];
  return clamp01((p - s) / (e - s || 1));
}

/** Is the global progress within (a padded) band for this scene? */
export function inBand(p: number, id: SceneId, pad = 0.03): boolean {
  const [s, e] = BANDS[id];
  return p >= s - pad && p <= e + pad;
}

/** Smooth 0..1 visibility envelope with fade in/out at the band edges. */
export function envelope(p: number, id: SceneId, fade = 0.04): number {
  const [s, e] = BANDS[id];
  const up = clamp01((p - (s - fade)) / fade);
  const down = clamp01(((e + fade) - p) / fade);
  return Math.min(up, down);
}
