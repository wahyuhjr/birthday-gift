"use client";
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
          <div className="dedication">Untuk Annisa Putri Alamsyah</div>
          <h1>
            Selamat
            <br />
            ulang tahun,
            <br />
            <em>Annisa</em>
            <svg viewBox="0 0 65 62" aria-hidden="true">
              <path
                d="M27 56C18 47 -5 20 7 11Q18 3 29 25C38 -8 67 0 57 22Q51 35 24 56"
                fill="none"
                stroke="#df9182"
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
          {still || awake
            ? "Lihat cerita kita"
            : "Gulir untuk membangunkan panda"}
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
    return (((i % columns) + 0.5) / columns - 0.5) * 100;
  });
  const offset = useSpring(position, { stiffness: 190, damping: 25 });
  const x = useTransform(offset, (v) => v + "%");
  return (
    <section ref={ref} className={tags ? "gallery notes" : "gallery"}>
      <div className="frame">
        <h2>
          {tags ? (
            <>
              Hal kecil <em>tentang kamu</em>
            </>
          ) : (
            <>
              Cerita <em>kita</em>
            </>
          )}
        </h2>
        <p>
          {tags
            ? "Empat hal yang diam-diam kuhafal."
            : "Ketuk fotonya untuk membaca ceritaku."}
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
            Sepucuk surat
            <br />
            <em>untukmu</em>
          </h2>
          <p>Ketuk hati di amplopnya, ya.</p>
          <Stage progress={progress} kind="letter" />
        </div>
        <GreetingCard progress={progress} />
      </div>
    </section>
  );
}
export function Closing() {
  const { ref, progress } = useChapter();
  const [out, set] = useState(false);
  return (
    <section className="closing" ref={ref}>
      <div className="frame">
        <Stage
          kind="cake"
          progress={progress}
          out={out}
          blow={() => set(true)}
        />
        <div aria-live="polite">
          {out ? (
            <>
              <h2>
                Selamat ulang tahun, sayang.
                <br />
                <em>Aku sayang kamu.</em>
              </h2>
              <p className="date">2 Januari</p>
            </>
          ) : (
            <>
              <h2>
                Satu <em>harapan</em>
              </h2>
              <p>Pejamkan mata sebentar. Sudah siap?</p>
              <button className="blow" onClick={() => set(true)}>
                Tiup lilin bersama
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
