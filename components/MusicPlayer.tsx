"use client";

import { useEffect, useRef, useState } from "react";
import { birthdaySong } from "@/lib/birthday";

export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = audio.current!;
    const listeners = new AbortController();
    const options = { signal: listeners.signal, capture: true };
    function start(event?: Event) {
      if (event && control.current?.contains(event.target as Node)) return;
      if (player.paused)
        void player.play().catch(() => {
          // A blocked autoplay attempt can be retried during a user gesture.
        });
    }
    // Once playback starts, later taps must respect a manual pause.
    player.addEventListener("play", () => listeners.abort(), options);
    window.addEventListener("click", start, options);
    window.addEventListener("touchend", start, options);
    window.addEventListener("keydown", start, options);
    start();
    return () => listeners.abort();
  }, []);

  const { title, artist, url } = birthdaySong;
  const action = failed ? "Coba lagi" : playing ? "Jeda" : "Putar";
  function toggle() {
    const player = audio.current!;
    if (!player.paused) return player.pause();
    if (player.error) player.load();
    void player.play().catch(() => setFailed(true));
  }

  return (
    <>
      <audio
        ref={audio}
        src={url}
        loop
        preload="metadata"
        onPlay={() => {
          setPlaying(true);
          setFailed(false);
        }}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        ref={control}
        className="music flex items-center gap-2"
        aria-label={`${action} lagu ${title} dari ${artist}`}
        onClick={toggle}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="currentColor" />
          <path
            fill="var(--white)"
            d={playing ? "M8 7h3v10H8zM13 7h3v10h-3z" : "M9 6.5 18 12 9 17.5Z"}
          />
        </svg>
        <span className="flex flex-col text-left leading-tight">
          <strong className="font-semibold">
            {title} · {artist}
          </strong>
          <span className="text-[11px]">{action}</span>
        </span>
      </button>
    </>
  );
}
