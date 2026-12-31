"use client";

import { useEffect, useRef } from "react";
import { getExperience } from "@/lib/experience-store";
import { seeded } from "@/lib/motion";

type Bit = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  hue: number;
  spin: number;
};

export function ClickBurst() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const bits: Bit[] = [];
    let frame = 0;
    let burstCount = 0;
    const mobile = window.innerWidth < 768;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointer = (event: PointerEvent) => {
      if (getExperience().reducedMotion || !getExperience().introReady) return;
      burstCount += 1;
      const count = mobile ? 14 : 26;
      for (let i = 0; i < count; i += 1) {
        const seed = burstCount * 31 + i;
        const angle = seeded(seed, 1.4) * Math.PI * 2;
        const speed = 1.4 + seeded(seed, 2.2) * 3.6;
        bits.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.1,
          life: 1,
          size: 2 + seeded(seed, 3.1) * 3.5,
          hue: 16 + seeded(seed, 4.4) * 36,
          spin: seeded(seed, 5.5) * Math.PI,
        });
      }
      if (bits.length > 180) bits.splice(0, bits.length - 180);
    };

    const tick = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = bits.length - 1; i >= 0; i -= 1) {
        const bit = bits[i];
        bit.x += bit.vx;
        bit.y += bit.vy;
        bit.vy += 0.05;
        bit.life -= 0.02;
        bit.spin += 0.12;
        if (bit.life <= 0) {
          bits.splice(i, 1);
          continue;
        }
        context.save();
        context.translate(bit.x, bit.y);
        context.rotate(bit.spin);
        context.globalAlpha = bit.life;
        context.fillStyle = `hsl(${bit.hue}, 80%, 74%)`;
        context.fillRect(-bit.size / 2, -bit.size / 2, bit.size, bit.size * 0.55);
        context.restore();
      }
      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointer);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[35]" />;
}
