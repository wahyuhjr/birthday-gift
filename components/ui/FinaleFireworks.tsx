"use client";

import { useEffect, useRef } from "react";
import { getExperience, subscribeExperience } from "@/lib/experience-store";
import { seeded } from "@/lib/motion";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
  size: number;
};

export function FinaleFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const sparks: Spark[] = [];
    let frame = 0;
    let launch = 0;
    let lastShot = 0;
    const mobile = window.innerWidth < 768;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const explode = (x: number, y: number, shot: number) => {
      const count = mobile ? 36 : 68;
      const hue = 12 + seeded(shot, 2.2) * 40;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + seeded(shot + i, 1.1) * 0.2;
        const speed = 1.8 + seeded(shot + i, 3.3) * 3.6;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          hue: hue + seeded(shot + i, 4.4) * 18,
          size: 1.8 + seeded(shot + i, 5.5) * 2.4,
        });
      }
    };

    const tick = (now: number) => {
      const { activeSection, cardOpen, reducedMotion, introReady } = getExperience();
      const active = introReady && cardOpen && activeSection === "penutup" && !reducedMotion;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (active && now - lastShot > (mobile ? 640 : 420)) {
        lastShot = now;
        launch += 1;
        explode(
          window.innerWidth * (0.18 + seeded(launch, 1.7) * 0.64),
          window.innerHeight * (0.16 + seeded(launch, 2.9) * 0.28),
          launch,
        );
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vy += 0.025;
        spark.vx *= 0.985;
        spark.life -= 0.012;
        if (spark.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        context.beginPath();
        context.fillStyle = `hsla(${spark.hue}, 86%, 72%, ${spark.life})`;
        context.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        context.fill();
      }

      if (!active && sparks.length === 0) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    const unsubscribe = subscribeExperience(kick);
    kick();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      unsubscribe();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[6]" />;
}
