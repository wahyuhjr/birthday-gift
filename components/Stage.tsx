"use client";
import { useStill } from "./useStill";
import { blowsNeeded } from "@/lib/candles";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView, type MotionValue } from "motion/react";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
type Kind = "intro" | "letter" | "tags" | "photos" | "cake";
export type Act = {
  progress: number;
  kind: Kind;
  still: boolean;
  boop: number;
  x: number;
  y: number;
  blown: number;
  count: number;
};
let available: boolean | undefined;
export function Stage({
  kind,
  progress,
  count = 1,
  blows = 0,
  blow,
}: {
  kind: Kind;
  progress: MotionValue<number>;
  count?: number;
  blows?: number;
  blow?: () => void;
}) {
  const out = blows === blowsNeeded;
  const host = useRef<HTMLDivElement>(null);
  const still = useStill();
  const active = useInView(host);
  const near = useInView(host, { margin: "300px" });
  const act = useRef<Act>({
    progress: 0,
    kind,
    still,
    x: 0,
    y: 0,
    boop: -5000,
    blown: -5000,
    count,
  });
  const [ready, setReady] = useState(false);
  const [woke, setWoke] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    if (available === undefined) {
      const probe = document.createElement("canvas").getContext("webgl2");
      probe?.getExtension("WEBGL_lose_context")?.loseContext();
      available = !!probe;
    }
    if (available) requestAnimationFrame(() => setSupported(true));
  }, []);
  useEffect(() => {
    if (blows) act.current.blown = performance.now();
  }, [blows, act]);
  useEffect(() => {
    const node = host.current!;
    const update = (p: number) => {
      act.current.progress = p;
      if (kind === "intro") setWoke(p > 0.48);
      node.style.setProperty("--sleep", String(Math.max(0, 1 - p * 5)));
    };
    update(progress.get());
    return progress.on("change", update);
  }, [progress, act, kind]);
  useEffect(() => {
    if (!active || still) return;
    function follow(e: PointerEvent) {
      const box = host.current!.getBoundingClientRect();
      act.current.x = Math.tanh(
        ((e.clientX - box.left - box.width * 0.5) / box.width) * 3,
      );
      act.current.y = Math.tanh(
        ((e.clientY - box.top - box.height * 0.48) / box.height) * 3,
      );
    }
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
    };
  }, [act, active, still]);
  return (
    <div className={"stage " + kind} ref={host}>
      <div className="baseShade" />
      {(!ready || !near || still) && (
        <div
          className="poster"
          style={{
            backgroundImage:
              "url(/" +
              (kind === "cake"
                ? out
                  ? "out"
                  : "cake"
                : kind === "intro" && !still && !woke
                  ? "sleep"
                  : "awake") +
              ".webp)",
          }}
        />
      )}
      {near && supported && !still && (
        <Scene
          kind={kind}
          act={act}
          active={active}
          blows={blows}
          ready={() => setReady(true)}
        />
      )}
      {kind === "intro" && !still && (
        <span aria-hidden className="zzz">
          z <b>z</b> <i>z</i>
        </span>
      )}
      {!still && supported && (
        <button
          aria-label="Boop the panda"
          className="boop"
          onClick={() => {
            const now = performance.now();
            if (now - act.current.boop > 2200) act.current.boop = now;
          }}
        />
      )}
      {blow && !out && (
        <button
          className="flame"
          aria-label={`Blow on the candles, ${blowsNeeded - blows} remaining`}
          onClick={blow}
        />
      )}
    </div>
  );
}
