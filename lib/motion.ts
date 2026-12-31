export function seeded(index: number, offset: number) {
  const value = Math.sin((index + 1) * 12.9898 + offset) * 43758.5453;
  return value - Math.floor(value);
}

export function isCoarsePointer() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}
