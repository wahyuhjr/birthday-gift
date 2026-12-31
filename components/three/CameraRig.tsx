"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { getExperience } from "@/lib/experience-store";
import { sampleCamera } from "@/lib/scroll-story";

export function CameraRig() {
  const camera = useThree((state) => state.camera);

  useFrame((state, delta) => {
    const { scroll, pointerX, pointerY, reducedMotion, introReady } = getExperience();
    const parallax = reducedMotion ? 0.12 : 1;
    const sampled = sampleCamera(scroll);
    const t = state.clock.elapsedTime;
    const sway = reducedMotion || !introReady ? 0 : 1;
    const swayX = Math.sin(t * 0.32) * 0.14 * sway;
    const swayY = Math.cos(t * 0.27) * 0.08 * sway;

    easing.damp3(
      camera.position,
      [
        sampled.position[0] + pointerX * 0.42 * parallax + swayX,
        sampled.position[1] - pointerY * 0.24 * parallax + swayY,
        sampled.position[2],
      ],
      0.42,
      delta,
    );
    camera.lookAt(
      sampled.look[0] + pointerX * 0.16 * parallax,
      sampled.look[1] - pointerY * 0.08 * parallax,
      sampled.look[2],
    );
  });

  return null;
}
