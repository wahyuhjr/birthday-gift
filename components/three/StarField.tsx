"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { Group, Points } from "three";
import { getExperience } from "@/lib/experience-store";

export function StarField() {
  const group = useRef<Group>(null);
  const dust = useRef<Points>(null);
  const positions = useMemo(() => {
    const count = 280;
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const seed = (i + 1) * 12.9898;
      const rand = (offset: number) => {
        const value = Math.sin(seed + offset) * 43758.5453;
        return value - Math.floor(value);
      };
      data[i * 3] = (rand(1.1) - 0.5) * 22;
      data[i * 3 + 1] = (rand(2.2) - 0.5) * 14;
      data[i * 3 + 2] = (rand(3.3) - 0.5) * 16 - 4;
    }
    return data;
  }, []);

  useFrame(() => {
    const { scroll, pointerX, pointerY, reducedMotion } = getExperience();
    if (!group.current) return;
    const drift = reducedMotion ? 0.2 : 1;
    group.current.position.x = pointerX * 0.25 * drift;
    group.current.position.y = -scroll * 1.4 * drift - pointerY * 0.15 * drift;
    group.current.rotation.y = scroll * 0.15 * drift;
    if (dust.current && !reducedMotion) {
      dust.current.rotation.y += 0.0008;
    }
  });

  return (
    <group ref={group}>
      <Stars radius={80} depth={40} count={1600} factor={3} saturation={0} fade speed={0.4} />
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#f6d7b0" size={0.035} transparent opacity={0.7} depthWrite={false} />
      </points>
    </group>
  );
}
