"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { InstancedMesh } from "three";
import { Color, Object3D } from "three";
import { getExperience } from "@/lib/experience-store";

const COUNT = 36;
const COLORS = ["#f0d2ae", "#e38b9a", "#fff4ea", "#c4546b", "#f6d7b0"];

export function CelebrationBurst() {
  const mesh = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, index) => {
        const rand = (offset: number) => {
          const value = Math.sin((index + 1) * 17.13 + offset) * 43758.5453;
          return value - Math.floor(value);
        };
        return {
          x: (rand(1.1) - 0.5) * 0.4,
          y: rand(2.2) * 0.3,
          z: (rand(3.3) - 0.5) * 0.4,
          vx: (rand(4.4) - 0.5) * 2.4,
          vy: 1.4 + rand(5.5) * 2.2,
          vz: (rand(6.6) - 0.5) * 2.4,
          spin: rand(7.7) * Math.PI,
          color: COLORS[index % COLORS.length],
        };
      }),
    [],
  );
  const startedAt = useRef(-1);
  const lastBurst = useRef(0);

  useFrame((state) => {
    if (!mesh.current) return;
    const { burstId, reducedMotion } = getExperience();
    if (burstId !== lastBurst.current) {
      lastBurst.current = burstId;
      startedAt.current = state.clock.elapsedTime;
    }

    const elapsed = startedAt.current < 0 ? 99 : state.clock.elapsedTime - startedAt.current;
    const active = elapsed < 1.8 && !reducedMotion;

    seeds.forEach((seed, index) => {
      if (!active) {
        dummy.scale.setScalar(0);
      } else {
        const t = elapsed;
        dummy.position.set(seed.x + seed.vx * t, seed.y + seed.vy * t - 1.8 * t * t, seed.z + seed.vz * t);
        dummy.rotation.set(seed.spin + t * 4, t * 3, seed.spin);
        dummy.scale.setScalar(Math.max(0, 1 - t / 1.8) * 0.08);
      }
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
      mesh.current?.setColorAt(index, new Color(seed.color));
    });

    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} position={[0, 0.2, 1.2]}>
      <boxGeometry args={[1, 1, 0.35]} />
      <meshStandardMaterial roughness={0.4} />
    </instancedMesh>
  );
}
