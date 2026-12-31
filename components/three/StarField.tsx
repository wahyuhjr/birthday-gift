"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { Group, Points, PointsMaterial } from "three";
import { getExperience } from "@/lib/experience-store";
import { seeded } from "@/lib/motion";

function makeDust(count: number, spread: number) {
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    data[i * 3] = (seeded(i, 1.1) - 0.5) * spread;
    data[i * 3 + 1] = (seeded(i, 2.2) - 0.5) * spread * 0.7;
    data[i * 3 + 2] = (seeded(i, 3.3) - 0.5) * spread * 0.8 - 4;
  }
  return data;
}

export function StarField() {
  const group = useRef<Group>(null);
  const dust = useRef<Points>(null);
  const twinkleA = useRef<PointsMaterial>(null);
  const twinkleB = useRef<PointsMaterial>(null);
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const dustPositions = useMemo(() => makeDust(mobile ? 140 : 280, 22), [mobile]);
  const sparkPositions = useMemo(() => makeDust(mobile ? 70 : 140, 16), [mobile]);

  useFrame((state) => {
    const { scroll, pointerX, pointerY, reducedMotion } = getExperience();
    if (!group.current) return;
    const drift = reducedMotion ? 0.2 : 1;
    const t = state.clock.elapsedTime;
    group.current.position.x = pointerX * 0.28 * drift;
    group.current.position.y = -scroll * 1.6 * drift - pointerY * 0.16 * drift;
    group.current.rotation.y = scroll * 0.18 * drift + (reducedMotion ? 0 : t * 0.015);
    if (dust.current && !reducedMotion) {
      dust.current.rotation.y += 0.0012;
      dust.current.position.y = Math.sin(t * 0.25) * 0.15;
    }
    if (twinkleA.current) {
      twinkleA.current.opacity = reducedMotion ? 0.55 : 0.35 + (Math.sin(t * 2.1) * 0.5 + 0.5) * 0.5;
      twinkleA.current.size = reducedMotion ? 0.04 : 0.03 + (Math.sin(t * 2.1) * 0.5 + 0.5) * 0.03;
    }
    if (twinkleB.current) {
      twinkleB.current.opacity = reducedMotion ? 0.4 : 0.28 + (Math.sin(t * 1.6 + 1.4) * 0.5 + 0.5) * 0.55;
    }
  });

  return (
    <group ref={group}>
      <Stars
        radius={80}
        depth={40}
        count={mobile ? 700 : 1800}
        factor={3.2}
        saturation={0}
        fade
        speed={mobile ? 0.35 : 0.7}
      />
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={twinkleA}
          color="#f6d7b0"
          size={0.04}
          transparent
          opacity={0.7}
          depthWrite={false}
        />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparkPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={twinkleB}
          color="#f4c2c2"
          size={0.055}
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
