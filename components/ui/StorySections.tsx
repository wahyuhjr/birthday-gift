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
import { KineticTitle } from "@/components/ui/KineticTitle";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitText } from "@/components/ui/SplitText";
import { TiltSurface } from "@/components/ui/TiltSurface";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const buttonClass =
  "reveal pointer-events-auto mt-6 rounded-full border border-[#f0d2ae]/45 bg-[#2a1524]/70 px-5 py-3 text-xs tracking-[0.18em] text-[#f6d7b0] uppercase backdrop-blur-md transition-transform duration-200";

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
    <div className="max-w-xl">
      <p className="reveal text-[11px] tracking-[0.32em] text-[#f0d2ae] uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight text-[#fff4ea] sm:text-6xl">
        <SplitText text={title} />
      </h2>
      <p className="reveal mt-4 max-w-md text-base leading-7 text-[#f3d9d0]/90 sm:text-lg">{body}</p>
    </div>
  );
}

export function StorySections() {
  const root = useRef<HTMLElement>(null);
  const candlesBlown = useExperience((state) => state.candlesBlown);
  const giftOpen = useExperience((state) => state.giftOpen);
  const cardOpen = useExperience((state) => state.cardOpen);
  const reducedMotion = useExperience((state) => state.reducedMotion);
  const introReady = useExperience((state) => state.introReady);

  useGSAP(
    () => {
      if (!introReady) return;
      const sections = gsap.utils.toArray<HTMLElement>(".story-section");
      sections.forEach((section, index) => {
        const words = section.querySelectorAll(".split-word");
        const items = section.querySelectorAll(".reveal");
        const from =
          index % 3 === 0
            ? { y: 36, x: 0, rotate: 0, scale: 1 }
            : index % 3 === 1
              ? { y: 18, x: -42, rotate: -4, scale: 1 }
              : { y: 24, x: 36, rotate: 3, scale: 0.96 };

        if (words.length > 0) {
          gsap.fromTo(
            words,
            reducedMotion
              ? { y: 0, opacity: 1 }
              : { y: 28, opacity: 0, rotateX: -50 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: reducedMotion ? 0 : 0.7,
              stagger: reducedMotion ? 0 : 0.06,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 74%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }

        gsap.fromTo(
          items,
          reducedMotion ? { opacity: 1 } : { ...from, opacity: 0 },
          {
            y: 0,
            x: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: reducedMotion ? 0 : 0.85,
            stagger: reducedMotion ? 0 : 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      const photos = gsap.utils.toArray<HTMLElement>(".memory-tile");
      if (photos.length > 0) {
        gsap.fromTo(
          photos,
          reducedMotion ? { opacity: 1 } : { y: 70, rotate: -8, scale: 0.86, opacity: 0 },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: reducedMotion ? 0 : 0.8,
            stagger: reducedMotion ? 0 : 0.1,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: "#kenangan",
              start: "top 68%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    },
    { scope: root, dependencies: [reducedMotion, introReady] },
  );

  return (
    <main
      ref={root}
      className={`pointer-events-none relative z-10 transition-opacity duration-700 ${introReady ? "opacity-100" : "opacity-0"}`}
    >
      <section id="intro" className="story-section flex min-h-dvh items-end px-5 pb-16 sm:px-10 sm:pb-20">
        <div className="max-w-2xl">
          <p className="reveal text-[11px] tracking-[0.32em] text-[#f0d2ae] uppercase">
            {birthday.introEyebrow}
          </p>
          <h1 className="mt-3 font-serif text-5xl text-[#fff4ea] sm:text-7xl">
            <SplitText text={birthday.introTitle} />
          </h1>
          <p className="reveal mt-4 max-w-md text-base leading-7 text-[#f3d9d0]/90 sm:text-lg">
            {birthday.introBody}
          </p>
          <p className="reveal mt-8 text-xs tracking-[0.24em] text-[#f6d7b0]/75 uppercase">
            Gulir untuk memulai
          </p>
        </div>
      </section>

      <section id="ulang-tahun" className="story-section flex min-h-dvh flex-col justify-center px-5 sm:px-10">
        <p className="reveal text-[11px] tracking-[0.32em] text-[#f0d2ae] uppercase">
          {birthday.dateLabel}
        </p>
        <h2 className="reveal mt-4 max-w-5xl">
          <KineticTitle text={birthday.heading} />
        </h2>
        <p className="reveal mt-6 max-w-md text-base leading-7 text-[#f3d9d0]/90 sm:text-lg">
          {birthday.birthdayBody}
        </p>
      </section>

      <section id="harapan" className="story-section flex min-h-dvh items-end px-5 pb-16 sm:items-center sm:px-10 sm:pb-0">
        <div>
          <SectionCopy
            eyebrow="Momen kecil"
            title={birthday.wishTitle}
            body={candlesBlown ? birthday.wishDone : birthday.wishBody}
          />
          <MagneticButton type="button" onClick={blowCandles} className={buttonClass}>
            {candlesBlown ? "Lilin sudah ditiup" : "Tiup lilin"}
          </MagneticButton>
        </div>
      </section>

      <section id="kenangan" className="story-section min-h-dvh px-5 py-24 sm:px-10">
        <SectionCopy
          eyebrow="Galeri"
          title={birthday.memoriesTitle}
          body={birthday.memoriesBody}
        />
        <div className="h-[38vh] sm:h-[46vh]" aria-hidden />
        <ul className="pointer-events-auto mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {memoryPhotos.map((photo) => (
            <li key={photo.src} className="memory-tile">
              <TiltSurface className="transition-transform duration-200 will-change-transform">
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
              </TiltSurface>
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
          <MagneticButton type="button" onClick={openGift} className={buttonClass}>
            {giftOpen ? "Kado terbuka" : "Buka kado"}
          </MagneticButton>
        </div>
      </section>

      <section id="kartu" className="story-section flex min-h-dvh items-end px-5 pb-10 pt-[58vh] sm:items-center sm:px-10 sm:pb-0 sm:pt-0">
        <div>
          <SectionCopy
            eyebrow={greetingCard.insideTitle}
            title={birthday.cardTitle}
            body={cardOpen ? "Pesannya sudah terbuka di dalam kartu." : birthday.cardBody}
          />
          <MagneticButton type="button" onClick={openCard} className={buttonClass}>
            {cardOpen ? "Kartu terbuka" : greetingCard.coverHint}
          </MagneticButton>
          {cardOpen ? (
            <TiltSurface className="reveal pointer-events-auto mt-5 max-w-sm transition-transform duration-200 sm:max-w-xs">
              <p className="whitespace-pre-line rounded-2xl border border-white/10 bg-[#22141f]/75 px-4 py-4 text-sm leading-7 text-[#f6e6d8] backdrop-blur-md">
                {greetingCard.message}
                {"\n\n"}
                {greetingCard.signature}
              </p>
            </TiltSurface>
          ) : null}
        </div>
      </section>

      <section id="penutup" className="story-section flex min-h-dvh items-end px-5 pb-16 sm:items-center sm:px-10 sm:pb-0">
        <div>
          <SectionCopy
            eyebrow={birthday.dateLabel}
            title={birthday.closingTitle}
            body={
              cardOpen
                ? birthday.closingBody
                : "Buka kartunya dulu, lalu kembali ke sini untuk melihat langit ikut merayakan."
            }
          />
        </div>
      </section>
    </main>
  );
}
