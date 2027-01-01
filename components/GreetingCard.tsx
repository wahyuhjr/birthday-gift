import { useStill } from "./useStill";
import { greetingCard as card } from "@/lib/message";
import { useState, useRef, useLayoutEffect } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
export function GreetingCard({ progress }: { progress: MotionValue<number> }) {
  const [open, set] = useState(false);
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
    <motion.div
      ref={letter}
      style={still || open ? {} : { x, y, rotate, scale }}
      className={"envelope " + (open ? "opened" : "")}
    >
      <div className="flap" />
      <article data-lenis-prevent aria-hidden={!open}>
        <strong>{card.insideTitle}</strong>
        {card.message.map((line, i) => (
          <p style={{ animationDelay: 1 + i * 0.57 + "s" }} key={line}>
            {line}
          </p>
        ))}
        <strong style={{ animationDelay: "2.8s" }}>{card.signature}</strong>
      </article>
      <div className="pocket" />
      <button
        aria-expanded={open}
        aria-label={open ? "Close letter" : "Open letter"}
        onClick={() => set(!open)}
      >
        {open ? "×" : "♥"}
      </button>
    </motion.div>
  );
}
