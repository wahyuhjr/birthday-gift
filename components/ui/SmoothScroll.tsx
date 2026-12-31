"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setExperience } from "@/lib/experience-store";
import { storySections } from "@/lib/scroll-story";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setExperience({ reducedMotion });

    const lenis = new Lenis({
      lerp: reducedMotion ? 1 : 0.085,
      smoothWheel: !reducedMotion,
      syncTouch: false,
    });

    const updateSection = () => {
      let activeSection: string = storySections[0].id;
      let bestVisible = -1;
      for (const section of storySections) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        if (visible > bestVisible) {
          bestVisible = visible;
          activeSection = section.id;
          const span = Math.max(1, rect.height - window.innerHeight * 0.15);
          const sectionProgress = Math.min(1, Math.max(0, -rect.top / span));
          setExperience({ activeSection, sectionProgress });
        }
      }
      if (bestVisible < 0) setExperience({ activeSection });
    };

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      updateSection();
    });

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("scroll", updateSection, { passive: true });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setExperience({ scroll: self.progress });
        updateSection();
      },
    });
    updateSection();

    const onPointer = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      setExperience({ pointerX: x, pointerY: y });
    };

    const onTilt = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return;
      const x = Math.max(-1, Math.min(1, event.gamma / 28));
      const y = Math.max(-1, Math.min(1, (event.beta - 45) / 36));
      setExperience({ pointerX: x, pointerY: y });
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("deviceorientation", onTilt);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    requestAnimationFrame(refresh);

    return () => {
      trigger.kill();
      gsap.ticker.remove(ticker);
      lenis.destroy();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onTilt);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", updateSection);
    };
  }, []);

  return children;
}
