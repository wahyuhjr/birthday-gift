"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { greetingCard } from "@/lib/message";
import { Reveal } from "@/components/Reveal";

export function GreetingCard() {
  const [open, setOpen] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const timers = useRef<number[]>([]);
  const lines = useMemo(() => greetingCard.message.split("\n"), []);

  useEffect(() => {
    const scheduled = timers.current;
    return () => {
      scheduled.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const openCard = () => {
    if (open) return;
    setOpen(true);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleLines(lines.length + 1);
      return;
    }

    lines.forEach((_, index) => {
      timers.current.push(
        window.setTimeout(() => setVisibleLines(index + 1), 480 + index * 280),
      );
    });
    timers.current.push(
      window.setTimeout(() => setVisibleLines(lines.length + 1), 480 + lines.length * 280),
    );
  };

  return (
    <section id="kartu" className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-[var(--accent)] uppercase">Kartu</p>
          <h2 className="mt-4 font-serif text-4xl leading-[0.95] sm:text-5xl">
            <Reveal>Sebuah kartu</Reveal>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--muted)]">
            {open ? "Pesannya terbuka, baris demi baris." : "Ketuk kartunya. Ada pesan yang kutulis untukmu."}
          </p>
        </div>

        <div className="card-scene w-full max-w-md lg:justify-self-end">
          <button
            type="button"
            className="block w-full text-left"
            aria-expanded={open}
            aria-label={open ? "Kartu sudah terbuka" : greetingCard.coverHint}
            onClick={openCard}
          >
            <span className={`card-inner block min-h-[38rem] ${open ? "is-open" : ""}`}>
              <span className="card-face flex min-h-[38rem] flex-col justify-between border border-[var(--line)] bg-[var(--card)] px-7 py-8 sm:px-9 sm:py-10">
                <span className="text-[11px] tracking-[0.24em] text-[var(--accent)] uppercase">
                  {greetingCard.insideTitle}
                </span>
                <span className="font-serif text-5xl leading-[0.92] text-[var(--ink)] sm:text-6xl">
                  {greetingCard.coverTitle}
                </span>
                <span className="text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
                  {greetingCard.coverHint}
                </span>
              </span>

              <span className="card-face card-back flex min-h-[38rem] flex-col border border-[var(--line)] bg-[var(--card)] px-7 py-8 sm:px-9 sm:py-10">
                <span className="text-[11px] tracking-[0.24em] text-[var(--accent)] uppercase">
                  {greetingCard.insideTitle}
                </span>
                <span className="mt-8 flex-1 font-serif text-[1.2rem] leading-7 text-[var(--ink)] sm:text-[1.4rem] sm:leading-8">
                  {lines.map((line, index) => (
                    <span
                      key={`${line}-${index}`}
                      className={`message-line block min-h-[1.6em] ${visibleLines > index ? "is-in" : ""}`}
                    >
                      {line || "\u00A0"}
                    </span>
                  ))}
                </span>
                <span
                  className={`message-line mt-6 text-sm tracking-[0.16em] text-[var(--accent)] uppercase ${
                    visibleLines > lines.length ? "is-in" : ""
                  }`}
                >
                  {greetingCard.signature}
                </span>
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
