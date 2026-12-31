export const storySections = [
  { id: "intro", label: "Awal" },
  { id: "ulang-tahun", label: "Ulang tahun" },
  { id: "harapan", label: "Harapan" },
  { id: "kenangan", label: "Kenangan" },
  { id: "kado", label: "Kado" },
  { id: "kartu", label: "Kartu" },
  { id: "penutup", label: "Penutup" },
] as const;

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Stage cues keyed to the section currently in view. */
export function storyCue(activeSection: string) {
  return {
    intro: activeSection === "intro" ? 1 : 0,
    birthday: activeSection === "ulang-tahun" ? 1 : 0,
    wish: activeSection === "harapan" ? 1 : 0,
    memories: activeSection === "kenangan" ? 1 : 0,
    gift: activeSection === "kado" ? 1 : 0,
    card: activeSection === "kartu" ? 1 : 0,
    finale: activeSection === "penutup" ? 1 : 0,
  };
}

export const cameraKeys = [
  { at: 0, position: [0, 0.35, 8.8], look: [0, 0.12, 0] },
  { at: 0.16, position: [0.62, 0.48, 7.45], look: [0.12, 0.18, 0] },
  { at: 0.33, position: [-0.5, 0.82, 7.05], look: [0, 0.32, 0.35] },
  { at: 0.5, position: [0.18, 0.38, 8.35], look: [0, 0.16, 0] },
  { at: 0.66, position: [0.08, 0.12, 7.15], look: [0, -0.08, 0.55] },
  { at: 0.83, position: [0.92, 0.22, 7.55], look: [0.42, 0.08, 0.35] },
  { at: 1, position: [0, 1.15, 9.5], look: [0, 0.72, 0] },
] as const;

export function sampleCamera(scroll: number) {
  const t = clamp(scroll, 0, 1);
  let index = 0;
  while (index < cameraKeys.length - 2 && t > cameraKeys[index + 1].at) {
    index += 1;
  }
  const from = cameraKeys[index];
  const to = cameraKeys[index + 1];
  const span = Math.max(0.0001, to.at - from.at);
  const local = smoothstep(0, 1, (t - from.at) / span);
  return {
    position: [
      lerp(from.position[0], to.position[0], local),
      lerp(from.position[1], to.position[1], local),
      lerp(from.position[2], to.position[2], local),
    ] as [number, number, number],
    look: [
      lerp(from.look[0], to.look[0], local),
      lerp(from.look[1], to.look[1], local),
      lerp(from.look[2], to.look[2], local),
    ] as [number, number, number],
  };
}
