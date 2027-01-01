import { birthdaySong } from "@/lib/birthday";

export function MusicLink() {
  const { title, artist, url } = birthdaySong;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="music flex items-center gap-2"
      aria-label={`Buka ${title} dari ${artist} di Spotify (tab baru)`}
    >
      <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="currentColor" />
        <g fill="none" stroke="var(--white)" strokeLinecap="round">
          <path d="M4.5 8.2Q12 5.9 19.6 9.7" strokeWidth="2.1" />
          <path d="M5.7 12Q12 10 18 13.4" strokeWidth="1.8" />
          <path d="M6.5 15.5Q12 14 16.7 16.8" strokeWidth="1.5" />
        </g>
      </svg>
      <span className="flex flex-col leading-tight">
        <strong className="font-semibold">{title} · {artist}</strong>
        <span className="text-[11px]">Buka Spotify ↗</span>
      </span>
    </a>
  );
}
