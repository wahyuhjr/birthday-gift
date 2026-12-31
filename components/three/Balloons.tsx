"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { getExperience, popBalloon } from "@/lib/experience-store";

const BALLOONS = [
  { id: "b1", position: [-2.6, 1.4, -1.2] as const, color: "#d76b82" },
  { id: "b2", position: [-1.7, 2.1, -2.1] as const, color: "#e8c39e" },
  { id: "b3", position: [2.4, 1.6, -1.4] as const, color: "#c4546b" },
  { id: "b4", position: [1.6, 2.3, -2.4] as const, color: "#f0d2ae" },
  { id: "b5", position: [0.2, 2.6, -2.8] as const, color: "#b5455d" },
];

function Balloon({
  id,
  position,
  color,
}: {
  id: string;
  position: readonly [number, number, number];
  color: string;
}) {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!group.current) return;
    const { scroll, pointerX, poppedBalloons, reducedMotion, activeSection } = getExperience();
    const popped = poppedBalloons.includes(id);
    const hiddenForCard = activeSection === "kartu";
    const finaleLift = activeSection === "penutup" ? 1.4 : 0;
    const t = state.clock.elapsedTime;
    const float = reducedMotion ? 0 : Math.sin(t * 1.05 + position[0]) * 0.28;
    group.current.visible = !popped && !hiddenForCard;
    group.current.position.set(
      position[0] + pointerX * 0.34 + (reducedMotion ? 0 : Math.sin(t * 0.45 + position[1]) * 0.12),
      position[1] + float - scroll * 1.15 + finaleLift,
      position[2],
    );
    group.current.rotation.z = reducedMotion ? 0 : Math.sin(t * 0.8 + position[0]) * 0.16;
    group.current.rotation.y = reducedMotion ? 0 : Math.sin(t * 0.35 + position[2]) * 0.25;
    const target = hovered && !popped ? 1.12 : 1;
    group.current.scale.setScalar(target);
  });

  return (
    <group
      ref={group}
      position={position}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(event) => {
        event.stopPropagation();
        popBalloon(id);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshStandardMaterial color={color} roughness={0.28} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.4, 0]}>
        <coneGeometry args={[0.06, 0.1, 10]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 1, 6]} />
        <meshStandardMaterial color="#f6e6d8" />
      </mesh>
    </group>
  );
}

export function Balloons() {
  return (
    <group>
      {BALLOONS.map((balloon) => (
        <Balloon key={balloon.id} {...balloon} />
      ))}
    </group>
  );
}
