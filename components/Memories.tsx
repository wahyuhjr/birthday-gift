import { useStill } from "./useStill";
import Image from "next/image";
import { useRef } from "react";
import { memoryPhotos } from "@/lib/photos";
import { littleThings } from "@/lib/littleThings";
import {
  motion,
  type MotionValue,
  useTransform,
  useSpring,
} from "motion/react";

export function Memory({
  tags,
  index,
  progress,
  count,
}: {
  tags: boolean;
  index: number;
  progress: MotionValue<number>;
  count: number;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const photo = memoryPhotos[index];
  const still = useStill();
  const start = index / count;
  const part = useTransform(progress, [start, start + 0.68 / count], [0, 1]);
  const value = useSpring(part, { stiffness: 260, damping: 22 });
  const y = useTransform(value, [0, 1], ["25svh", "0svh"]);
  const scale = useTransform(value, [0, 1], [0.38, 1]);
  const visibility = useTransform(value, (v) =>
    v < 0.05 ? "hidden" : "visible",
  );
  const rotate = useTransform(
    value,
    [0, 1],
    [index % 2 ? 16 : -14, [-5, 3, -2, 4, -3, 5][index % 6]],
  );
  return (
    <motion.div
      className="memory"
      style={
        still
          ? { visibility: "visible", opacity: 1, transform: "none" }
          : { visibility, opacity: value, y, rotate, scale }
      }
    >
      {tags ? (
        <p>{littleThings[index]}</p>
      ) : (
        <>
          <button
            aria-label={`View photo ${index + 1}: ${photo.alt}`}
            onClick={() => modal.current?.showModal()}
          >
            <Image
              unoptimized
              src={photo.src}
              width={400}
              height={400}
              alt={photo.alt}
              style={{ objectPosition: photo.focus }}
            />
          </button>
          <dialog
            aria-label={photo.alt}
            data-lenis-prevent
            ref={modal}
            onClick={() => modal.current?.close()}
          >
            <button aria-label="Close photo">×</button>
            <Image
              unoptimized
              src={photo.src}
              width={800}
              height={600}
              alt={photo.alt}
            />
            <p>{photo.caption}</p>
          </dialog>
        </>
      )}
    </motion.div>
  );
}
