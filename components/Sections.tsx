"use client";
import { blowsNeeded, greetingDelayMs } from "@/lib/candles";
import { useStill } from "./useStill";
import { motion, useSpring, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { Stage } from "./Stage";
import { Memory } from "./Memories";
import { GreetingCard } from "./GreetingCard";
import { memoryPhotos } from "@/lib/photos";
import { littleThings } from "@/lib/littleThings";

function useChapter() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: progress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  return { ref, progress };
}
export function Intro() {
  const still = useStill();
  const [awake, setAwake] = useState(false);
  const { ref, progress } = useChapter();
  useEffect(() => progress.on("change", (p) => setAwake(p > 0.83)), [progress]);
  return (
    <section ref={ref} className="opening">
      <div className="frame">
        <div className="introText">
          <div className="dedication">For Annisa Putri Alamsyah</div>
          <h1>
            Happy
            <br />
            Birthday,
            <br />
            <em>Annisa</em>
            <svg viewBox="0 0 65 62" aria-hidden="true">
              <path
                d="M27 56C18 47 -5 20 7 11Q18 3 29 25C38 -8 67 0 57 22Q51 35 24 56"
                fill="none"
                stroke="#aa72c9"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h1>
        </div>
        <Stage kind="intro" progress={progress} />
        <button
          className="scroll flex items-center gap-3"
          onClick={() =>
            window.scrollTo({
              top:
                still || awake
                  ? ref.current!.offsetHeight
                  : window.scrollY +
                    ref.current!.getBoundingClientRect().bottom -
                    innerHeight +
                    1,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <span>↓</span>{" "}
          {still || awake ? "Our story" : "Scroll to wake the panda"}
        </button>
      </div>
    </section>
  );
}
export function Gallery({ tags = false }: { tags?: boolean }) {
  const { ref, progress } = useChapter();
  const items = tags ? littleThings : memoryPhotos;
  const still = useStill();
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const media = matchMedia("(max-aspect-ratio: 9/10)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const columns = mobile ? Math.ceil(items.length / 2) : items.length;
  const position = useTransform(progress, (p) => {
    const i = Math.min(
      items.length - 1,
      Math.floor((p + 0.12 / items.length) * items.length),
    );
    const centerOffset = i >= columns ? (2 * columns - items.length) / 2 : 0;
    return (((i % columns) + centerOffset + 0.5) / columns - 0.5) * 100;
  });
  const offset = useSpring(position, { stiffness: 190, damping: 25 });
  const x = useTransform(offset, (v) => v + "%");
  return (
    <section ref={ref} className={tags ? "gallery notes" : "gallery"}>
      <div className="frame">
        <h2>
          {tags ? (
            <>
              Little things <em>about you</em>
            </>
          ) : (
            <>
              Our <em>story</em>
            </>
          )}
        </h2>
        <p>
          {tags
            ? "Four things I know by heart."
            : "Tap a photo to read my note."}
        </p>
        <div className="line">
          {items.map((_, i) => (
            <Memory
              key={i}
              progress={progress}
              index={i}
              tags={tags}
              count={items.length}
            />
          ))}
        </div>
        <motion.div className="helper" style={still ? {} : { x }}>
          <Stage
            progress={progress}
            kind={tags ? "tags" : "photos"}
            count={items.length}
          />
        </motion.div>
      </div>
    </section>
  );
}
export function Letter() {
  const { ref, progress } = useChapter();
  return (
    <section ref={ref} className="letterPage">
      <div className="frame">
        <div>
          <h2>
            A letter
            <br />
            <em>for you</em>
          </h2>
          <p>Tap the heart to open it.</p>
          <Stage progress={progress} kind="letter" />
        </div>
        <GreetingCard progress={progress} />
      </div>
    </section>
  );
}
export function Closing() {
  const { ref, progress } = useChapter();
  const still = useStill();
  const [blows, setBlows] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const finished = blows === blowsNeeded;
  function blow() {
    setBlows((n) => Math.min(n + 1, blowsNeeded));
  }
  useEffect(() => {
    if (!finished || still) return;
    const timer = window.setTimeout(() => setRevealed(true), greetingDelayMs);
    return () => window.clearTimeout(timer);
  }, [finished, still]);

  return (
    <section className="closing" ref={ref}>
      <div className="frame">
        <Stage kind="cake" progress={progress} blows={blows} blow={blow} />
        <div aria-live="polite" aria-atomic="true">
          {revealed || (still && finished) ? (
            <div className="birthdayWish">
              <h2>
                Happy birthday,
                <br />
                <em>Annisa Putri Alamsyah</em>
              </h2>
              <p className="date">2 January 2027</p>
            </div>
          ) : (
            <div className={finished ? "wishPrompt finishing" : "wishPrompt"}>
              <h2>
                Make a <em>wish</em>
              </h2>
              <p>Tap the cake or candles three times.</p>
              <button className="blow" onClick={blow} disabled={finished}>
                {
                  [
                    "Blow together",
                    "Keep blowing",
                    "One last puff",
                    "Candles out",
                  ][blows]
                }
                <span>
                  {blows} / {blowsNeeded}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
