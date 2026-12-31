"use client";

import { useEffect, useRef, useState } from "react";
import { finishIntro, getExperience } from "@/lib/experience-store";
import { seeded } from "@/lib/motion";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: number;
  spin: number;
  life: number;
};

function drawGift(context: CanvasRenderingContext2D, x: number, y: number, scale: number, bob: number) {
  context.save();
  context.translate(x, y + bob);
  context.scale(scale * 1.85, scale * 1.85);

  context.fillStyle = "#b5455d";
  context.fillRect(-46, -18, 92, 70);
  context.fillStyle = "#c4546b";
  context.fillRect(-52, -40, 104, 26);
  context.fillStyle = "#e8c39e";
  context.fillRect(-8, -40, 16, 92);
  context.fillRect(-52, -32, 104, 12);

  context.strokeStyle = "#f0d2ae";
  context.lineWidth = 5;
  context.beginPath();
  context.ellipse(-12, -50, 12, 9, -0.5, 0, Math.PI * 2);
  context.ellipse(12, -50, 12, 9, 0.5, 0, Math.PI * 2);
  context.stroke();

  context.restore();
}

export function IntroLoader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;
    let frame = 0;
    let burstAt = reducedMotion ? 0.35 : 1.7;
    const started = performance.now();
    let bursting = false;
    let finished = false;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const burst = () => {
      if (bursting) return;
      bursting = true;
      const count = mobile ? 42 : 78;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2 - 8;
      for (let i = 0; i < count; i += 1) {
        const angle = seeded(i, 1.2) * Math.PI * 2;
        const speed = 2.2 + seeded(i, 2.4) * 5.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 2 + seeded(i, 3.6) * 4,
          hue: 18 + seeded(i, 4.8) * 32,
          spin: seeded(i, 5.1) * Math.PI,
          life: 1,
        });
      }
    };

    const reveal = () => {
      if (finished) return;
      finished = true;
      setLeaving(true);
      finishIntro();
      window.setTimeout(() => setVisible(false), reducedMotion ? 180 : 700);
    };

    let fading = false;

    const tick = (now: number) => {
      const elapsed = (now - started) / 1000;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!fading) {
        context.fillStyle = "#140b16";
        context.fillRect(0, 0, window.innerWidth, window.innerHeight);
      }

      if (!bursting && elapsed >= burstAt) burst();

      if (!bursting) {
        const bob = reducedMotion ? 0 : Math.sin(elapsed * 2.2) * 8;
        const pulse = reducedMotion ? 1 : 1 + Math.sin(elapsed * 3) * 0.03;
        drawGift(context, window.innerWidth / 2, window.innerHeight / 2, pulse, bob);
        context.fillStyle = "rgba(246, 215, 176, 0.82)";
        context.font = "600 13px Nunito Sans, sans-serif";
        context.textAlign = "center";
        context.fillText("KETUK UNTUK MEMBUKA", window.innerWidth / 2, window.innerHeight / 2 + 148);
      } else {
        for (const particle of particles) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vy += 0.045;
          particle.life -= 0.016;
          particle.spin += 0.08;
          if (particle.life <= 0) continue;
          context.save();
          context.translate(particle.x, particle.y);
          context.rotate(particle.spin);
          context.globalAlpha = Math.max(0, particle.life);
          context.fillStyle = `hsl(${particle.hue}, 78%, 72%)`;
          context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.6);
          context.restore();
        }
        if (elapsed > burstAt + (reducedMotion ? 0.15 : 0.95)) {
          fading = true;
          reveal();
        }
      }

      if (!finished) frame = requestAnimationFrame(tick);
    };

    const onPointer = () => {
      burstAt = Math.min(burstAt, (performance.now() - started) / 1000);
      burst();
    };

    resize();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointer);
    frame = requestAnimationFrame(tick);

    const safety = window.setTimeout(() => {
      burst();
      reveal();
    }, 5200);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(safety);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointer);
      document.documentElement.style.overflow = "";
      if (!getExperience().introReady) finishIntro();
    };
  }, []);

  useEffect(() => {
    if (!visible) document.documentElement.style.overflow = "";
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-700 ${leaving ? "pointer-events-none opacity-0" : "opacity-100"}`}
      aria-hidden={leaving}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
