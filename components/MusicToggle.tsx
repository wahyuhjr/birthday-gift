"use client";

import { useEffect, useState } from "react";
import { birthdayMusicSrc } from "@/lib/birthday";
import { disposeBirthdayMusic, getBirthdayMusic } from "@/lib/audio";

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      disposeBirthdayMusic();
    };
  }, []);

  if (!birthdayMusicSrc) return null;

  const musicSrc = birthdayMusicSrc;

  return (
    <button
      type="button"
      className="text-[11px] tracking-[0.22em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--ink)]"
      aria-pressed={playing}
      onClick={() => {
        const music = getBirthdayMusic(musicSrc);
        if (playing) {
          music.pause();
          setPlaying(false);
          return;
        }
        music.play();
        setPlaying(true);
      }}
    >
      {playing ? "Jeda" : "Musik"}
    </button>
  );
}
