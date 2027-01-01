import { useStill } from "./useStill";
import { greetingCard as card } from "@/lib/message";
import { useState, useRef, useLayoutEffect } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
export function GreetingCard({ progress }: { progress: MotionValue<number> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const still = useStill();
  const letter = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0, w: 0 });
  useLayoutEffect(() => {
    const envelope = letter.current!;
    const panda = envelope.parentElement!.querySelector<HTMLElement>(".stage")!;
    const measure = () =>
      setOrigin({
        x:
          panda.offsetLeft +
          panda.offsetWidth * 0.5 -
          envelope.offsetLeft -
          envelope.offsetWidth * 0.5,
        y:
          panda.offsetTop +
          panda.offsetHeight * 0.73 -
          envelope.offsetTop -
          envelope.offsetHeight * 0.5,
        w: panda.offsetWidth,
      });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(envelope.parentElement!);
    return () => observer.disconnect();
  }, []);
  const x = useTransform(
    progress,
    [0, 0.31, 0.58],
    [origin.x - origin.w * 0.37, origin.x - origin.w * 0.15, 0],
  );
  const y = useTransform(progress, [0, 0.31, 0.58], [origin.y, origin.y, 0]);
  const scale = useTransform(progress, [0, 0.31, 0.58], [0.23, 0.23, 1]);
  const rotate = useTransform(
    progress,
    [0, 0.13, 0.28, 0.42, 0.56],
    [-7, 4, -5, 3, 0],
  );
  return (
    <>
      <motion.div
        ref={letter}
        style={still ? {} : { x, y, rotate, scale }}
        className="envelope"
      >
        <div className="flap" />
        <div className="pocket" />
        <button
          aria-haspopup="dialog"
          aria-label="Open letter"
          onClick={() => {
            const paper = dialog.current!;
            paper.showModal();
            paper.scrollTop = 0;
          }}
        >
          ♥
        </button>
      </motion.div>
      <dialog
        ref={dialog}
        className="birthdayLetter"
        aria-labelledby="letter-title"
        data-lenis-prevent
      >
        <button
          aria-label="Close letter"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <article>
          <h3 id="letter-title">{card.insideTitle}</h3>
          {card.message.map((paragraph, i) => (
            <p
              key={paragraph}
              style={{ animationDelay: 0.85 + i * 0.18 + "s" }}
            >
              {paragraph}
            </p>
          ))}
          <strong>{card.signature}</strong>
        </article>
      </dialog>
    </>
  );
}
