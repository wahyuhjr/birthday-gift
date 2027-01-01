import { MusicPlayer } from "@/components/MusicPlayer";
import { Intro, Gallery, Letter, Closing } from "@/components/Sections";
export default function Home() {
  return (
    <>
      <header className="flex items-center gap-3">
        <svg width="40" height="38" viewBox="0 0 44 40" fill="#80559D">
          <path d="M4 36Q17 16 39 6Q26 19 4 36M13 25Q7 12 19 3Q21 16 13 25M22 17Q26 2 43 4Q35 14 22 17M17 24Q28 15 41 27Q27 29 17 24M11 31Q20 26 31 37Q20 38 11 31" />
        </svg>
        2 January 2027
      </header>
      <MusicPlayer />
      <main>
        <Intro />
        <Gallery />
        <Gallery tags />
        <Letter />
        <Closing />
      </main>
    </>
  );
}
