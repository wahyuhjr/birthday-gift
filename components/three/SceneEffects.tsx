"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import type { PointLight } from "three";
import { getExperience } from "@/lib/experience-store";

export function SceneEffects() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const glow = useRef<PointLight>(null);

  useFrame((state) => {
    if (!glow.current) return;
    const { reducedMotion } = getExperience();
    const pulse = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.5) * 0.5 + 0.5;
    glow.current.intensity = (mobile ? 7 : 10) + pulse * (mobile ? 3 : 6);
  });

  return (
    <>
      <pointLight ref={glow} position={[0, 1.4, 2.4]} intensity={10} color="#ffd7b0" distance={12} />
      <EffectComposer>
        <Bloom
          intensity={mobile ? 0.2 : 0.32}
          luminanceThreshold={0.68}
          mipmapBlur
        />
        <Vignette offset={0.28} darkness={0.52} />
      </EffectComposer>
    </>
  );
}
