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
      className="music flex items-center gap-2"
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
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 17V6l11-2v11M9 10l11-2" />
        <ellipse cx="6" cy="18" rx="3" ry="2.4" />
        <ellipse cx="17" cy="16" rx="3" ry="2.4" />
      </svg>
      {playing ? "Jeda" : "Musik"}
    </button>
  );
}
