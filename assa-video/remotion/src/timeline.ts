// Edit decision list for the ASSA Christmas lunch recap.
// All times are in seconds on the final timeline. Converted to frames at render.

export const FPS = 30;
export const TOTAL_SECONDS = 89;
// the end card ("¡Feliz Navidad!"); captions hide from here
export const END_CARD_AT = 86.1;

export type Shot = {
  clip: string; // file in public/clips
  at: number; // start on final timeline
  src: number; // start inside the source clip
  dur: number;
  vol: number; // original audio volume
  zoom?: "in" | "out" | "none";
  flash?: boolean; // white flash on the cut into this shot
};

// NAT = moments where the original audio carries the story (crowd, cheers, singing)
export const SHOTS: Shot[] = [
  // HOOK — crowd erupts (flash-forward)
  { clip: "c23", at: 0.0, src: 0.2, dur: 2.0, vol: 1.0, zoom: "in" },
  // V1 — "¿Te imaginas ganarte una moto...?"
  { clip: "c13", at: 2.0, src: 1.0, dur: 3.0, vol: 0.18, zoom: "in", flash: true },
  { clip: "c17", at: 5.0, src: 4.5, dur: 2.55, vol: 0.18, zoom: "in" },
  // V2 — ASSA + companies
  { clip: "c02", at: 7.55, src: 3.0, dur: 4.5, vol: 0.2, zoom: "out", flash: true },
  { clip: "c15", at: 12.05, src: 6.6, dur: 2.88, vol: 0.2, zoom: "in" },
  // V3 — food & jokes
  { clip: "c09", at: 14.93, src: 4.0, dur: 3.5, vol: 0.2, zoom: "in" },
  { clip: "c03", at: 18.43, src: 7.0, dur: 2.22, vol: 0.2, zoom: "out" },
  // V4 — behind the scenes
  { clip: "c14", at: 20.65, src: 0.0, dur: 4.3, vol: 0.25, zoom: "none" },
  // V5 — the bingo, the card, prizes 1 & 2
  { clip: "c01", at: 24.95, src: 1.0, dur: 3.4, vol: 0.2, zoom: "in", flash: true },
  { clip: "c07", at: 28.35, src: 1.0, dur: 3.6, vol: 0.15, zoom: "in" },
  { clip: "c08", at: 31.95, src: 5.0, dur: 3.38, vol: 0.15, zoom: "in" },
  // V6 — prizes 3 & 4
  { clip: "c17", at: 35.33, src: 4.8, dur: 2.8, vol: 0.15, zoom: "in", flash: true },
  { clip: "c13", at: 38.13, src: 1.0, dur: 3.57, vol: 0.15, zoom: "in", flash: true },
  // V7 — tension
  { clip: "c12", at: 41.7, src: 2.5, dur: 2.5, vol: 0.2, zoom: "in" },
  { clip: "c21", at: 44.2, src: 3.0, dur: 2.0, vol: 0.2, zoom: "in" },
  // V8 — bingo en X...
  { clip: "c18", at: 46.2, src: 0.0, dur: 2.5, vol: 0.25, zoom: "in" },
  { clip: "c19", at: 48.7, src: 1.6, dur: 1.7, vol: 0.3, zoom: "in" },
  // NAT — cuatrimoto celebration
  { clip: "c19", at: 50.4, src: 3.3, dur: 3.6, vol: 1.0, zoom: "in", flash: true },
  // V9 — cartón lleno, nobody breathes
  { clip: "c10", at: 54.0, src: 2.0, dur: 2.5, vol: 0.2, zoom: "in" },
  { clip: "c21", at: 56.5, src: 5.0, dur: 2.56, vol: 0.2, zoom: "in" },
  // V10 — "¡Y se fue la moto, mi gente!"
  { clip: "c22", at: 59.06, src: 7.0, dur: 2.04, vol: 0.5, zoom: "in", flash: true },
  // NAT — crowd explodes
  { clip: "c23", at: 61.1, src: 0.3, dur: 3.5, vol: 1.0, zoom: "in" },
  // NAT — the winner on the bike
  { clip: "c24", at: 64.6, src: 0.3, dur: 6.0, vol: 0.9, zoom: "in", flash: true },
  // V11 — party continues + the singer
  { clip: "c16", at: 70.6, src: 0.0, dur: 2.4, vol: 0.2, zoom: "none" },
  { clip: "c06", at: 73.0, src: 0.8, dur: 1.9, vol: 0.2, zoom: "in" },
  { clip: "c25", at: 74.9, src: 0.3, dur: 2.88, vol: 0.3, zoom: "in", flash: true },
  // NAT — singing
  { clip: "c25", at: 77.78, src: 3.18, dur: 5.4, vol: 1.0, zoom: "out" },
  // V12 — outro + end card
  { clip: "c02", at: 83.18, src: 7.5, dur: 5.82, vol: 0.15, zoom: "out" },
];

// Voice segments: [voiceStart, voiceEnd, finalStart] (seconds)
export const VOICE: [number, number, number][] = [
  [0.0, 5.55, 2.0],
  [5.6, 12.98, 7.55],
  [13.0, 18.72, 14.93],
  [18.85, 23.15, 20.65],
  [23.18, 33.56, 24.95],
  [33.58, 39.95, 35.33],
  [40.0, 44.5, 41.7],
  [44.52, 48.72, 46.2],
  [48.8, 51.86, 54.0],
  [51.86, 53.9, 57.06],
  [54.0, 61.18, 68.6],
  [61.2, 65.2, 79.18],
];

// Windows (final seconds) where the original audio should be loud: music ducks a bit less
export const NAT_WINDOWS: [number, number][] = [
  [0, 2.0],
  [50.4, 54.0],
  [59.1, 68.6],
  [75.78, 79.18],
];

export const f = (s: number) => Math.round(s * FPS);
