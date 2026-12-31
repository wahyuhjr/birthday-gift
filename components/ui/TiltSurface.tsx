"use client";

import { useRef, type ReactNode } from "react";
import { useExperience } from "@/lib/use-experience";

export function TiltSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useExperience((state) => state.reducedMotion);

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={(event) => {
        const node = ref.current;
        if (!node || reducedMotion || event.pointerType !== "mouse") return;
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        node.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
      }}
    >
      {children}
    </div>
  );
}
