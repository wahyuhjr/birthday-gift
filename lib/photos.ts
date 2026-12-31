export type MemoryPhoto = {
  /** Path under /public, for example `/photos/memory-01.jpg`. */
  src: string;
  /** Optional short caption shown under the 3D frame and in the gallery list. */
  caption?: string;
};

/**
 * Photo memories for the 3D gallery.
 *
 * To swap in real photos:
 * 1. Put image files in `public/photos/` (JPG or WebP, around 720–1200px on the long side).
 * 2. Update `src` and `caption` below so they match those files.
 * 3. Add or remove entries freely — the 3D carousel lays itself out from this list.
 */
export const memoryPhotos: MemoryPhoto[] = [
  { src: "/photos/memory-01.jpg", caption: "Kenangan 01" },
  { src: "/photos/memory-02.jpg", caption: "Kenangan 02" },
  { src: "/photos/memory-03.jpg", caption: "Kenangan 03" },
  { src: "/photos/memory-04.jpg", caption: "Kenangan 04" },
  { src: "/photos/memory-05.jpg", caption: "Kenangan 05" },
];
