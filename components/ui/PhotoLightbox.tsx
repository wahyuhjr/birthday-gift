"use client";

import Image from "next/image";
import { memoryPhotos } from "@/lib/photos";
import { setExperience } from "@/lib/experience-store";
import { useExperience } from "@/lib/use-experience";

export function PhotoLightbox() {
  const activePhoto = useExperience((state) => state.activePhoto);
  const photo = memoryPhotos.find((item) => item.src === activePhoto);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c0710]/80 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption ?? "Foto kenangan"}
      onClick={() => setExperience({ activePhoto: null })}
    >
      <figure
        className="max-h-[86dvh] w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#22141f] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={photo.src}
          alt={photo.caption ?? "Foto kenangan"}
          width={720}
          height={900}
          className="h-auto max-h-[72dvh] w-full object-contain"
          sizes="(max-width: 768px) 92vw, 420px"
        />
        <figcaption className="flex items-center justify-between gap-3 px-5 py-4 text-sm text-[#f6d7b0]">
          <span>{photo.caption ?? "Kenangan"}</span>
          <button
            type="button"
            className="rounded-full border border-[#f0d2ae]/40 px-3 py-1 text-xs tracking-[0.16em] uppercase"
            onClick={() => setExperience({ activePhoto: null })}
          >
            Tutup
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
