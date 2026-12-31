"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Shape } from "three";
import type { Group } from "three";
import { getExperience } from "@/lib/experience-store";

type HeartProps = {
  position: [number, number, number];
  scale?: number;
  color?: string;
  speed?: number;
};

export function Heart({
  position,
  scale = 0.18,
  color = "#e38b9a",
  speed = 1,
}: HeartProps) {
  const group = useRef<Group>(null);
  const shape = useMemo(() => {
    const heart = new Shape();
    heart.moveTo(0, 0.3);
    heart.bezierCurveTo(0, 0.3, -0.05, 0, -0.25, 0);
    heart.bezierCurveTo(-0.55, 0, -0.55, 0.35, -0.55, 0.35);
    heart.bezierCurveTo(-0.55, 0.55, -0.35, 0.77, 0, 1);
    heart.bezierCurveTo(0.35, 0.77, 0.55, 0.55, 0.55, 0.35);
    heart.bezierCurveTo(0.55, 0.35, 0.55, 0, 0.25, 0);
    heart.bezierCurveTo(0.1, 0, 0, 0.3, 0, 0.3);
    return heart;
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const { scroll, pointerX, reducedMotion } = getExperience();
    const t = state.clock.elapsedTime * speed;
    const float = reducedMotion ? 0 : Math.sin(t) * 0.2;
    group.current.position.set(
      position[0] + pointerX * 0.16 + (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.08),
      position[1] + float - scroll * 0.9,
      position[2],
    );
    group.current.rotation.z = reducedMotion ? 0 : Math.sin(t * 0.7) * 0.22;
    group.current.rotation.y = reducedMotion ? 0.2 : t * 0.35;
    const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 1.6) * 0.06;
    group.current.scale.setScalar(scale * pulse);
  });

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh rotation={[0, 0, Math.PI]}>
        <extrudeGeometry args={[shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.12} emissive={color} emissiveIntensity={0.12} />
      </mesh>
    </group>
  );
}
