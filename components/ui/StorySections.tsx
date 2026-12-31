"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { birthday } from "@/lib/birthday";
import { greetingCard } from "@/lib/message";
import { memoryPhotos } from "@/lib/photos";
import {
  blowCandles,
  openCard,
  openGift,
  setExperience,
} from "@/lib/experience-store";
import { useExperience } from "@/lib/use-experience";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function SectionCopy({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="reveal max-w-xl">
      <p className="text-[11px] tracking-[0.32em] text-[#f0d2ae] uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight text-[#fff4ea] sm:text-6xl">
        {title}
      </h2>
      <p className="mt-4 max-w-md text-base leading-7 text-[#f3d9d0]/90 sm:text-lg">{body}</p>
    </div>
  );
}

export function StorySections() {
  const root = useRef<HTMLElement>(null);
  const candlesBlown = useExperience((state) => state.candlesBlown);
  const giftOpen = useExperience((state) => state.giftOpen);
  const cardOpen = useExperience((state) => state.cardOpen);
  const reducedMotion = useExperience((state) => state.reducedMotion);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>(".story-section");
      sections.forEach((section) => {
        const items = section.querySelectorAll(".reveal");
        gsap.fromTo(
          items,
          { y: reducedMotion ? 0 : 28, opacity: reducedMotion ? 1 : 0 },
          {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0 : 0.9,
            stagger: reducedMotion ? 0 : 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    },
    { scope: root, dependencies: [reducedMotion] },
  );

  return (
    <main ref={root} className="pointer-events-none relative z-10">
      <section id="intro" className="story-section flex min-h-dvh items-end px-5 pb-16 sm:px-10 sm:pb-20">
        <div className="reveal max-w-2xl">
          <p className="text-[11px] tracking-[0.32em] text-[#f0d2ae] uppercase">
            {birthday.introEyebrow}
          </p>
          <h1 className="mt-3 font-serif text-5xl text-[#fff4ea] sm:text-7xl">
            {birthday.introTitle}
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-[#f3d9d0]/90 sm:text-lg">
            {birthday.introBody}
          </p>
          <p className="mt-8 text-xs tracking-[0.24em] text-[#f6d7b0]/75 uppercase">
            Gulir untuk memulai
          </p>
        </div>
      </section>

      <section id="ulang-tahun" className="story-section flex min-h-dvh items-center px-5 sm:px-10">
        <SectionCopy
          eyebrow={birthday.dateLabel}
          title={birthday.heading}
          body={birthday.birthdayBody}
        />
      </section>

      <section id="harapan" className="story-section flex min-h-dvh items-end px-5 pb-16 sm:items-center sm:px-10 sm:pb-0">
        <div>
          <SectionCopy
            eyebrow="Momen kecil"
            title={birthday.wishTitle}
            body={candlesBlown ? birthday.wishDone : birthday.wishBody}
          />
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={blowCandles}
            className="reveal pointer-events-auto mt-6 rounded-full border border-[#f0d2ae]/45 bg-[#2a1524]/70 px-5 py-3 text-xs tracking-[0.18em] text-[#f6d7b0] uppercase backdrop-blur-md"
          >
            {candlesBlown ? "Lilin sudah ditiup" : "Tiup lilin"}
          </button>
        </div>
      </section>

      <section id="kenangan" className="story-section min-h-dvh px-5 py-24 sm:px-10">
        <SectionCopy
          eyebrow="Galeri"
          title={birthday.memoriesTitle}
          body={birthday.memoriesBody}
        />
        <ul className="reveal pointer-events-auto mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {memoryPhotos.map((photo) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setExperience({ activePhoto: photo.src })}
                className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#22141f]/80 text-left backdrop-blur-sm"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption ?? "Foto kenangan"}
                  width={720}
                  height={900}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
                {photo.caption ? (
                  <span className="block px-4 py-3 text-sm text-[#f6d7b0]">{photo.caption}</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="kado" className="story-section flex min-h-dvh items-end px-5 pb-16 sm:items-center sm:px-10 sm:pb-0">
        <div>
          <SectionCopy
            eyebrow="Kejutan"
            title={birthday.giftTitle}
            body={giftOpen ? birthday.giftOpened : birthday.giftBody}
          />
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={openGift}
            className="reveal pointer-events-auto mt-6 rounded-full border border-[#f0d2ae]/45 bg-[#2a1524]/70 px-5 py-3 text-xs tracking-[0.18em] text-[#f6d7b0] uppercase backdrop-blur-md"
          >
            {giftOpen ? "Kado terbuka" : "Buka kado"}
          </button>
        </div>
      </section>

      <section id="kartu" className="story-section flex min-h-dvh items-end px-5 pb-10 pt-[58vh] sm:items-center sm:px-10 sm:pb-0 sm:pt-0">
        <div>
          <SectionCopy
            eyebrow={greetingCard.insideTitle}
            title={birthday.cardTitle}
            body={cardOpen ? "Pesannya sudah terbuka di dalam kartu." : birthday.cardBody}
          />
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={openCard}
            className="reveal pointer-events-auto mt-6 rounded-full border border-[#f0d2ae]/45 bg-[#2a1524]/70 px-5 py-3 text-xs tracking-[0.18em] text-[#f6d7b0] uppercase backdrop-blur-md"
          >
            {cardOpen ? "Kartu terbuka" : greetingCard.coverHint}
          </button>
          {cardOpen ? (
            <p className="reveal pointer-events-auto mt-5 max-w-sm whitespace-pre-line rounded-2xl border border-white/10 bg-[#22141f]/75 px-4 py-4 text-sm leading-7 text-[#f6e6d8] backdrop-blur-md sm:max-w-xs">
              {greetingCard.message}
              {"\n\n"}
              {greetingCard.signature}
            </p>
          ) : null}
        </div>
      </section>

      <section id="penutup" className="story-section flex min-h-dvh items-center px-5 sm:px-10">
        <SectionCopy
          eyebrow={birthday.dateLabel}
          title={birthday.closingTitle}
          body={birthday.closingBody}
        />
      </section>
    </main>
  );
}
