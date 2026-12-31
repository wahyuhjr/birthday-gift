"use client";

import { useEffect, useRef } from "react";
import { getExperience } from "@/lib/experience-store";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
};

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (getExperience().reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const sparks: Spark[] = [];
    let frame = 0;
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (event: PointerEvent) => {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (Math.hypot(dx, dy) < 2) return;

      for (let i = 0; i < 3; i += 1) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          vx: (Math.random() - 0.5) * 1.8,
          vy: (Math.random() - 0.5) * 1.8 - 0.35,
          life: 1,
          hue: 18 + Math.random() * 36,
        });
      }
      if (sparks.length > 110) sparks.splice(0, sparks.length - 110);
    };

    const tick = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.life -= 0.028;
        if (spark.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        context.beginPath();
        context.fillStyle = `hsla(${spark.hue}, 80%, 78%, ${spark.life})`;
        context.arc(spark.x, spark.y, 1.6 + spark.life * 1.8, 0, Math.PI * 2);
        context.fill();
      }
      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
