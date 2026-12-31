"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { getExperience } from "@/lib/experience-store";
import { storyCue } from "@/lib/scroll-story";

export function CameraRig() {
  const camera = useThree((state) => state.camera);

  useFrame((_, delta) => {
    const { activeSection, pointerX, pointerY, reducedMotion } = getExperience();
    const cue = storyCue(activeSection);
    const parallax = reducedMotion ? 0.15 : 1;

    const targetX = pointerX * 0.45 * parallax + cue.memories * 0.2;
    const targetY = 0.35 - pointerY * 0.28 * parallax + cue.wish * 0.15;
    const targetZ = 8.8 - cue.birthday * 0.7 - cue.wish * 1.1 - cue.gift * 0.8 - cue.card * 0.5;

    easing.damp3(camera.position, [targetX, targetY, targetZ], 0.35, delta);
    camera.lookAt(pointerX * 0.15 * parallax, 0.15 - pointerY * 0.08 * parallax, 0);
  });

  return null;
}
