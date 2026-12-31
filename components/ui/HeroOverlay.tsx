"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { birthday } from "@/lib/birthday";
import { MusicToggle } from "@/components/ui/MusicToggle";

gsap.registerPlugin(useGSAP);

export function HeroOverlay() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-copy > *", {
        y: 22,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 py-8 sm:px-10"
    >
      <div className="hero-copy max-w-xl">
        <p className="text-xs tracking-[0.35em] text-[#f0d2ae] uppercase">
          {birthday.dateLabel}
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#fff4ea] sm:text-6xl">
          {birthday.heading}
        </h1>
        <p className="mt-3 max-w-md text-base leading-7 text-[#f3d9d0]/90 sm:text-lg">
          {birthday.subtitle}
        </p>
      </div>

      <div className="relative flex items-end justify-center pb-8">
        <p className="hero-copy text-center text-xs tracking-[0.22em] text-[#f6d7b0]/70 uppercase">
          Geser untuk melihat kenangan
        </p>
        <div className="pointer-events-auto absolute right-0 bottom-8">
          <MusicToggle />
        </div>
      </div>
    </div>
  );
}
