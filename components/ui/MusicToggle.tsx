"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { birthdayMusicSrc } from "@/lib/birthday";
import { disposeBirthdayMusic, getBirthdayMusic } from "@/lib/audio";
import { useExperience } from "@/lib/use-experience";

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useExperience((state) => state.reducedMotion);

  useEffect(() => {
    return () => {
      disposeBirthdayMusic();
    };
  }, []);

  if (!birthdayMusicSrc) return null;

  const musicSrc = birthdayMusicSrc;

  const toggle = () => {
    const music = getBirthdayMusic(musicSrc);
    if (playing) {
      music.pause();
      setPlaying(false);
      return;
    }

    music.play();
    setPlaying(true);
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={reducedMotion ? undefined : { scale: 1.04 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      className="rounded-full border border-[#f0d2ae]/45 bg-[#2a1524]/75 px-4 py-2 text-[11px] tracking-[0.18em] text-[#f6d7b0] uppercase backdrop-blur-md"
    >
      {playing ? "Jeda musik" : "Putar musik"}
    </motion.button>
  );
}
