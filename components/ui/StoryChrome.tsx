"use client";

import { birthday } from "@/lib/birthday";
import { storySections } from "@/lib/scroll-story";
import { useExperience } from "@/lib/use-experience";
import { MusicToggle } from "@/components/ui/MusicToggle";

export function StoryChrome() {
  const scroll = useExperience((state) => state.scroll);
  const activeSection = useExperience((state) => state.activeSection);
  const introReady = useExperience((state) => state.introReady);
  const activeIndex = Math.max(
    0,
    storySections.findIndex((section) => section.id === activeSection),
  );

  return (
    <div className={`transition-opacity duration-700 ${introReady ? "opacity-100" : "opacity-0"}`}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between px-4 py-4 sm:px-8">
        <div>
          <p className="text-[11px] tracking-[0.32em] text-[#f0d2ae] uppercase">
            {birthday.dateLabel}
          </p>
          <p className="mt-1 font-serif text-lg text-[#fff4ea]">{birthday.recipientName}</p>
        </div>
        <div className="pointer-events-auto">
          <MusicToggle />
        </div>
      </header>

      <div className="pointer-events-none fixed top-0 left-0 z-20 h-0.5 w-full bg-white/10">
        <div
          className="h-full bg-[#f0d2ae]"
          style={{ width: `${Math.max(4, scroll * 100)}%` }}
        />
      </div>

      <nav
        aria-label="Bagian cerita"
        className="pointer-events-none fixed top-1/2 right-3 z-20 hidden -translate-y-1/2 flex-col gap-2 sm:flex"
      >
        {storySections.map((section, index) => (
          <span
            key={section.id}
            className={`h-1.5 w-1.5 rounded-full ${
              index === activeIndex ? "bg-[#f0d2ae]" : "bg-white/30"
            }`}
          />
        ))}
      </nav>
    </div>
  );
}
