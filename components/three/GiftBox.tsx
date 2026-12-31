"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import type { Group } from "three";

type GiftBoxProps = {
  spinSpeed?: number;
};

export function GiftBox({ spinSpeed = 0.35 }: GiftBoxProps) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    easing.dampE(
      group.current.rotation,
      [0.08, state.clock.elapsedTime * spinSpeed, 0],
      0.35,
      delta,
    );
    easing.damp3(
      group.current.position,
      [0, Math.sin(state.clock.elapsedTime * 0.9) * 0.08 - 0.28, 1.85],
      0.4,
      delta,
    );
  });

  return (
    <group ref={group} position={[0, -0.28, 1.85]} scale={1.12}>
      <mesh castShadow receiveShadow position={[0, 0.38, 0]}>
        <boxGeometry args={[1.25, 0.76, 1.25]} />
        <meshStandardMaterial color="#b5455d" roughness={0.38} metalness={0.08} />
      </mesh>

      <mesh castShadow position={[0, 0.82, 0]} rotation={[0.08, 0.18, 0.04]}>
        <boxGeometry args={[1.34, 0.16, 1.34]} />
        <meshStandardMaterial color="#c4546b" roughness={0.34} metalness={0.1} />
      </mesh>

      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[0.16, 0.8, 1.28]} />
        <meshStandardMaterial color="#e8c39e" roughness={0.28} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[1.28, 0.8, 0.16]} />
        <meshStandardMaterial color="#e8c39e" roughness={0.28} metalness={0.35} />
      </mesh>

      <mesh position={[0, 0.96, 0]} rotation={[0.08, 0.18, 0.04]}>
        <torusGeometry args={[0.16, 0.045, 12, 24]} />
        <meshStandardMaterial color="#f0d2ae" roughness={0.25} metalness={0.4} />
      </mesh>
      <mesh position={[-0.16, 1.02, 0.04]} rotation={[0.4, 0.2, 0.6]}>
        <torusGeometry args={[0.12, 0.038, 12, 24]} />
        <meshStandardMaterial color="#f0d2ae" roughness={0.25} metalness={0.4} />
      </mesh>
      <mesh position={[0.16, 1.02, -0.02]} rotation={[0.3, -0.3, -0.5]}>
        <torusGeometry args={[0.12, 0.038, 12, 24]} />
        <meshStandardMaterial color="#f0d2ae" roughness={0.25} metalness={0.4} />
      </mesh>
    </group>
  );
}
