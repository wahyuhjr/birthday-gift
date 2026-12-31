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

/** Stage cues keyed to the section currently in view. */
export function storyCue(activeSection: string) {
  return {
    intro: activeSection === "intro" ? 1 : 0,
    birthday: activeSection === "ulang-tahun" ? 1 : 0,
    wish: activeSection === "harapan" ? 1 : 0,
    memories: activeSection === "kenangan" ? 1 : 0,
    gift: activeSection === "kado" ? 1 : 0,
    card: activeSection === "kartu" || activeSection === "penutup" ? 1 : 0,
  };
}
