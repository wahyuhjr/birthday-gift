"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import type { Group } from "three";
import { getExperience, openGift } from "@/lib/experience-store";
import { storyCue } from "@/lib/scroll-story";

export function GiftBox() {
  const group = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!group.current || !lid.current) return;
    const { activeSection, giftOpen, pointerX, reducedMotion } = getExperience();
    const cue = storyCue(activeSection);
    const visible = Math.max(cue.intro * 0.85, cue.birthday * 0.22, cue.gift);
    const t = state.clock.elapsedTime;
    const bob = reducedMotion ? 0 : Math.sin(t * 1.15) * 0.1;
    const entrance = 1 - visible;

    easing.damp3(
      group.current.position,
      [
        pointerX * 0.14 + entrance * 1.8,
        -0.55 + bob + entrance * -2.2,
        1.15 + cue.gift * 0.45,
      ],
      0.32,
      delta,
    );
    easing.dampE(
      group.current.rotation,
      [
        0.04 + (reducedMotion ? 0 : Math.sin(t * 0.7) * 0.04),
        reducedMotion ? 0.2 : t * 0.28 + entrance * 1.4,
        reducedMotion ? 0 : Math.sin(t * 0.9) * 0.05,
      ],
      0.35,
      delta,
    );
    group.current.visible = visible > 0.05;
    group.current.scale.setScalar(0.55 + visible * 0.58 + (hovered ? 0.06 : 0));

    easing.dampE(
      lid.current.rotation,
      giftOpen ? [-2.15, 0.04, 0] : [0.02, 0.04, 0],
      0.28,
      delta,
    );
    easing.damp3(lid.current.position, [0, 0.76, -0.67], 0.28, delta);
  });

  return (
    <group
      ref={group}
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
        openGift();
      }}
    >
      <mesh castShadow receiveShadow position={[0, 0.38, 0]}>
        <boxGeometry args={[1.25, 0.76, 1.25]} />
        <meshStandardMaterial color="#b5455d" roughness={0.38} metalness={0.08} />
      </mesh>

      <group ref={lid} position={[0, 0.76, -0.67]} rotation={[0.02, 0.04, 0]}>
        <mesh castShadow position={[0, 0.08, 0.67]}>
          <boxGeometry args={[1.34, 0.16, 1.34]} />
          <meshStandardMaterial color="#c4546b" roughness={0.34} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.22, 0.67]}>
          <torusGeometry args={[0.16, 0.045, 12, 24]} />
          <meshStandardMaterial color="#f0d2ae" roughness={0.25} metalness={0.4} />
        </mesh>
      </group>

      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[0.16, 0.8, 1.28]} />
        <meshStandardMaterial color="#e8c39e" roughness={0.28} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[1.28, 0.8, 0.16]} />
        <meshStandardMaterial color="#e8c39e" roughness={0.28} metalness={0.35} />
      </mesh>
    </group>
  );
}
