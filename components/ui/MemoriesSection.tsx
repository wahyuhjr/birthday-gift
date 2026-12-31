import Image from "next/image";
import { memoryPhotos } from "@/lib/photos";

export function MemoriesSection() {
  return (
    <section id="kenangan" className="relative z-10 bg-[#140b16] px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.35em] text-[#f0d2ae] uppercase">Galeri</p>
        <h2 className="mt-3 font-serif text-3xl text-[#fff4ea] sm:text-4xl">
          Kenangan kita
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#f3d9d0]/85">
          Foto-foto ini masih placeholder. Ganti file di <code>public/photos</code>{" "}
          lalu sesuaikan daftar di <code>lib/photos.ts</code>.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {memoryPhotos.map((photo) => (
            <li
              key={photo.src}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#22141f]"
            >
              <Image
                src={photo.src}
                alt={photo.caption ?? "Foto kenangan"}
                width={720}
                height={900}
                className="h-auto w-full object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {photo.caption ? (
                <p className="px-4 py-3 text-sm text-[#f6d7b0]">{photo.caption}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
