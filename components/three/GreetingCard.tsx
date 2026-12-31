"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { easing } from "maath";
import type { Group } from "three";
import { greetingCard } from "@/lib/message";
import { getExperience, openCard } from "@/lib/experience-store";
import { storyCue } from "@/lib/scroll-story";
import { useExperience } from "@/lib/use-experience";

const CAPTION_FONT = "/fonts/caption-sans.ttf";

export function GreetingCard() {
  const group = useRef<Group>(null);
  const cover = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const [typed, setTyped] = useState("");
  const cardOpen = useExperience((state) => state.cardOpen);
  const fullMessage = useMemo(
    () => `${greetingCard.message}\n\n${greetingCard.signature}`,
    [],
  );

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      const { cardOpen, reducedMotion } = getExperience();
      if (!cardOpen) {
        if (index !== 0) {
          index = 0;
          setTyped("");
        }
        return;
      }

      if (reducedMotion) {
        setTyped(fullMessage);
        return;
      }

      if (index <= fullMessage.length) {
        setTyped(fullMessage.slice(0, index));
        index += 1;
      }
    }, 18);

    return () => window.clearInterval(timer);
  }, [fullMessage]);

  useFrame((_, delta) => {
    if (!group.current || !cover.current) return;
    const { activeSection, cardOpen, pointerX, pointerY, reducedMotion } = getExperience();
    const cue = storyCue(activeSection);
    group.current.visible = cue.card > 0.02;
    const mobile = window.innerWidth < 768;
    const openShift = cardOpen ? (mobile ? 0.62 : 0.42) : 0;
    const entrance = 1 - cue.card;
    easing.damp3(
      group.current.position,
      [
        (mobile ? 0.02 : 1.05) + openShift + pointerX * 0.1 + entrance * 2.2,
        (mobile ? 1.48 : -0.05) + entrance * -1.8,
        1.35,
      ],
      0.3,
      delta,
    );
    easing.dampE(
      group.current.rotation,
      [
        reducedMotion ? 0 : pointerY * -0.12,
        entrance * 0.8 + (reducedMotion ? 0 : pointerX * 0.16),
        reducedMotion ? 0 : pointerX * -0.04,
      ],
      0.28,
      delta,
    );
    const baseScale = mobile ? 0.4 + cue.card * 0.28 : 0.55 + cue.card * 0.5;
    group.current.scale.setScalar(baseScale * (hovered ? 1.05 : 1));
    easing.dampE(
      cover.current.rotation,
      cardOpen ? [0, mobile ? -2.05 : -2.35, 0] : [0, 0, 0],
      reducedMotion ? 0.08 : 0.28,
      delta,
    );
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
        openCard();
      }}
    >
      <mesh position={[0.02, 0, -0.02]} receiveShadow>
        <boxGeometry args={[2.15, 2.7, 0.04]} />
        <meshStandardMaterial color="#f7eadc" roughness={0.62} />
      </mesh>

      {cardOpen ? (
        <>
          <Text
            font={CAPTION_FONT}
            position={[0, 1.12, 0.03]}
            fontSize={0.14}
            color="#8a4b55"
            anchorX="center"
            maxWidth={1.8}
          >
            {greetingCard.insideTitle}
          </Text>
          <Text
            font={CAPTION_FONT}
            position={[0, -0.02, 0.03]}
            fontSize={0.105}
            color="#24161a"
            anchorX="center"
            anchorY="middle"
            maxWidth={1.72}
            lineHeight={1.28}
            textAlign="center"
          >
            {typed || " "}
          </Text>
        </>
      ) : null}

      <group ref={cover} position={[-1.075, 0, 0.03]}>
        <mesh position={[1.075, 0, 0]} castShadow>
          <boxGeometry args={[2.15, 2.7, 0.035]} />
          <meshStandardMaterial color="#b5455d" roughness={0.4} metalness={0.08} />
        </mesh>
        <Text
          font={CAPTION_FONT}
          position={[1.075, 0.15, 0.06]}
          fontSize={0.2}
          color="#f6d7b0"
          anchorX="center"
          maxWidth={1.8}
          textAlign="center"
        >
          {greetingCard.coverTitle}
        </Text>
        <Text
          font={CAPTION_FONT}
          position={[1.075, -0.85, 0.06]}
          fontSize={0.08}
          color="#f4e6d8"
          anchorX="center"
        >
          {greetingCard.coverHint}
        </Text>
      </group>
    </group>
  );
}
