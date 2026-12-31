"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import type { Group, Mesh } from "three";
import { blowCandles, getExperience } from "@/lib/experience-store";
import { storyCue } from "@/lib/scroll-story";

const CANDLES = [-0.28, 0, 0.28];

export function BirthdayCake() {
  const group = useRef<Group>(null);
  const flames = useRef<Mesh[]>([]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { activeSection, candlesBlown, pointerX, reducedMotion } = getExperience();
    const cue = storyCue(activeSection);
    const entrance = 1 - cue.wish;
    easing.damp3(
      group.current.position,
      [pointerX * 0.12 + entrance * 2.4, -0.85 + entrance * -1.6, 0.9],
      0.32,
      delta,
    );
    easing.dampE(
      group.current.rotation,
      [0, entrance * -0.8 + (reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.4) * 0.08), 0],
      0.35,
      delta,
    );
    group.current.scale.setScalar(0.15 + cue.wish * 0.95);
    group.current.visible = cue.wish > 0.02;

    flames.current.forEach((flame, index) => {
      if (!flame) return;
      const flicker = reducedMotion ? 1 : 0.85 + Math.sin(state.clock.elapsedTime * 10 + index) * 0.15;
      flame.scale.setScalar(candlesBlown ? 0.001 : flicker);
      flame.visible = !candlesBlown;
    });
  });

  return (
    <group
      ref={group}
      onClick={(event) => {
        event.stopPropagation();
        blowCandles();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.85, 0.9, 0.44, 32]} />
        <meshStandardMaterial color="#f4d7c8" roughness={0.45} />
      </mesh>
      <mesh castShadow position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.62, 0.66, 0.32, 32]} />
        <meshStandardMaterial color="#f7e4d8" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <cylinderGeometry args={[0.64, 0.64, 0.06, 32]} />
        <meshStandardMaterial color="#e38b9a" roughness={0.4} />
      </mesh>

      {CANDLES.map((x, index) => (
        <group key={x} position={[x, 0.92, 0]}>
          <mesh>
            <cylinderGeometry args={[0.035, 0.035, 0.32, 12]} />
            <meshStandardMaterial color="#fff4ea" />
          </mesh>
          <mesh
            ref={(node) => {
              if (node) flames.current[index] = node;
            }}
            position={[0, 0.24, 0]}
          >
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#ffd27a" emissive="#ffb347" emissiveIntensity={1.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
