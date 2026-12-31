"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { birthday } from "@/lib/birthday";
import { memoryPhotos } from "@/lib/photos";
import { Reveal } from "@/components/Reveal";

export function Memories() {
  const [active, setActive] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const photo = memoryPhotos.find((item) => item.src === active);

  useEffect(() => {
    const root = gridRef.current;
    if (!root) return;
    const frames = Array.from(root.querySelectorAll<HTMLElement>(".photo-frame"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      frames.forEach((frame) => frame.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.28 },
    );
    frames.forEach((frame) => observer.observe(frame));

    const onScroll = () => {
      frames.forEach((frame, index) => {
        const rect = frame.getBoundingClientRect();
        const offset = (rect.top - window.innerHeight / 2) * (index % 2 === 0 ? -0.035 : 0.028);
        frame.style.transform = `translateY(${offset.toFixed(2)}px)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="kenangan" className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] tracking-[0.24em] text-[var(--accent)] uppercase">Kenangan</p>
          <h2 className="mt-4 font-serif text-4xl leading-[0.95] text-[var(--ink)] sm:text-5xl">
            <Reveal>{birthday.memoriesTitle}</Reveal>
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[var(--muted)]">{birthday.memoriesBody}</p>
        </div>

        <div ref={gridRef} className="grid gap-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12">
          {memoryPhotos.map((item, index) => (
            <figure
              key={item.src}
              className={index === 0 ? "sm:col-span-2" : index % 2 === 0 ? "sm:mt-10" : ""}
            >
              <button
                type="button"
                className="photo-button block w-full text-left"
                onClick={() => setActive(item.src)}
              >
                <span className="photo-frame block">
                  <Image
                    src={item.src}
                    alt={item.caption ?? "Foto kenangan"}
                    width={900}
                    height={1120}
                    className="h-auto w-full object-cover"
                    sizes={index === 0 ? "(max-width: 640px) 100vw, 70vw" : "(max-width: 640px) 100vw, 36vw"}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </span>
              </button>
              {item.caption ? (
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-[var(--muted)]">
                  <span>{item.caption}</span>
                  <span className="text-[11px] tracking-[0.18em] uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>

      {photo ? (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--paper)]/95 px-5"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption ?? "Foto kenangan"}
          onClick={() => setActive(null)}
        >
          <figure className="w-full max-w-lg" onClick={(event) => event.stopPropagation()}>
            <Image
              src={photo.src}
              alt={photo.caption ?? "Foto kenangan"}
              width={900}
              height={1120}
              className="h-auto max-h-[78dvh] w-full object-contain"
              sizes="(max-width: 768px) 92vw, 512px"
            />
            <figcaption className="mt-4 flex items-center justify-between text-sm text-[var(--muted)]">
              <span>{photo.caption ?? "Kenangan"}</span>
              <button
                type="button"
                className="text-[11px] tracking-[0.18em] uppercase hover:text-[var(--ink)]"
                onClick={() => setActive(null)}
              >
                Tutup
              </button>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
}
