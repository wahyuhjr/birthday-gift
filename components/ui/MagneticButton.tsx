"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { useExperience } from "@/lib/use-experience";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function MagneticButton({ children, className, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reducedMotion = useExperience((state) => state.reducedMotion);

  return (
    <button
      {...props}
      ref={ref}
      className={className}
      onMouseDown={(event) => {
        event.preventDefault();
        props.onMouseDown?.(event);
      }}
      onPointerMove={(event) => {
        props.onPointerMove?.(event);
        const node = ref.current;
        if (!node || reducedMotion || event.pointerType !== "mouse") return;
        const rect = node.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        node.style.transform = `translate(${x * 0.22}px, ${y * 0.28}px)`;
      }}
      onPointerLeave={(event) => {
        props.onPointerLeave?.(event);
        if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
      }}
    >
      {children}
    </button>
  );
}
