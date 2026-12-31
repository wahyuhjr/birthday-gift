"use client";

import { useExperience } from "@/lib/use-experience";

export function KineticTitle({ text }: { text: string }) {
  const reducedMotion = useExperience((state) => state.reducedMotion);
  const words = text.split(" ");
  let letterIndex = 0;

  return (
    <span className={`kinetic-title ${reducedMotion ? "is-still" : ""}`} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="kinetic-word" aria-hidden>
          {Array.from(word).map((letter) => {
            const index = letterIndex;
            letterIndex += 1;
            return (
              <span
                key={`${letter}-${index}`}
                className="kinetic-letter"
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                {letter}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
