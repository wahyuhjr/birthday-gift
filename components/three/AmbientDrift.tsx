"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";
import { getExperience } from "@/lib/experience-store";
import { seeded } from "@/lib/motion";

export function AmbientDrift() {
  const points = useRef<Points>(null);
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const count = mobile ? 48 : 96;
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (seeded(i, 1.3) - 0.5) * 12;
      data[i * 3 + 1] = (seeded(i, 2.6) - 0.5) * 8;
      data[i * 3 + 2] = (seeded(i, 3.9) - 0.5) * 8;
    }
    return data;
  }, [count]);

  useFrame((state, delta) => {
    if (!points.current) return;
    const { reducedMotion, pointerX } = getExperience();
    if (reducedMotion) return;
    points.current.rotation.y += delta * 0.04;
    points.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.25;
    points.current.position.x = pointerX * 0.2;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffe6c7" size={mobile ? 0.03 : 0.038} transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}
