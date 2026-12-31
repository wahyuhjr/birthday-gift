"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Image as DreiImage, Text } from "@react-three/drei";
import { easing } from "maath";
import type { Group } from "three";
import type { MemoryPhoto } from "@/lib/photos";
import { getExperience, setExperience } from "@/lib/experience-store";
import { storyCue } from "@/lib/scroll-story";

const CAPTION_FONT = "/fonts/caption-sans.ttf";

type PhotoMemoriesProps = {
  photos: MemoryPhoto[];
};

function PhotoFallback() {
  return (
    <mesh>
      <planeGeometry args={[0.94, 1.18]} />
      <meshStandardMaterial color="#3a2433" roughness={0.8} />
    </mesh>
  );
}

function PhotoFrame({ photo }: { photo: MemoryPhoto }) {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!group.current) return;
    const { pointerX, pointerY, reducedMotion } = getExperience();
    const tilt = hovered && !reducedMotion ? 1 : 0.25;
    easing.dampE(
      group.current.rotation,
      [pointerY * 0.18 * tilt, pointerX * 0.28 * tilt, 0],
      0.25,
      delta,
    );
  });

  return (
    <group
      ref={group}
      scale={hovered ? 1.1 : 1}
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
        setExperience({ activePhoto: photo.src });
      }}
    >
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.02, 1.28]} />
        <meshStandardMaterial color="#f4e6d8" roughness={0.7} />
      </mesh>
      <Suspense fallback={<PhotoFallback />}>
        <DreiImage
          url={photo.src}
          scale={[0.94, 1.18]}
          radius={0.05}
          transparent
          toneMapped={false}
        />
      </Suspense>
      {photo.caption ? (
        <Text
          font={CAPTION_FONT}
          position={[0, -0.78, 0.02]}
          fontSize={0.09}
          color="#f6e6d8"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.3}
        >
          {photo.caption}
        </Text>
      ) : null}
    </group>
  );
}

export function PhotoMemories({ photos }: PhotoMemoriesProps) {
  const group = useRef<Group>(null);
  const frames = useRef<Group[]>([]);
  const enteredAt = useRef(-1);
  const layout = useMemo(() => {
    return photos.map((photo, index) => {
      const t = photos.length <= 1 ? 0.5 : index / (photos.length - 1);
      const angle = t * Math.PI * 2.4 - 0.6;
      const radius = 1.55 + t * 1.35;
      return {
        photo,
        position: [
          Math.sin(angle) * radius,
          (t - 0.5) * 1.7,
          Math.cos(angle) * radius - 0.35,
        ] as [number, number, number],
        scatter: [
          Math.sin(angle) * (radius + 2.4),
          (t - 0.5) * 3.2,
          Math.cos(angle) * (radius + 1.8) - 1.4,
        ] as [number, number, number],
      };
    });
  }, [photos]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { activeSection, pointerX, reducedMotion } = getExperience();
    const cue = storyCue(activeSection);
    group.current.visible = cue.memories > 0.02;
    if (cue.memories > 0.5 && enteredAt.current < 0) {
      enteredAt.current = state.clock.elapsedTime;
    }
    if (cue.memories < 0.5) enteredAt.current = -1;

    const elapsed = enteredAt.current < 0 ? 0 : state.clock.elapsedTime - enteredAt.current;
    group.current.scale.setScalar(0.45 + cue.memories * 0.72);
    group.current.position.x = pointerX * 0.18;
    group.current.position.y = 0.35 + (1 - cue.memories) * -1.4;
    if (!reducedMotion) {
      group.current.rotation.y += delta * 0.16;
    } else {
      group.current.rotation.y = state.clock.elapsedTime * 0.02;
    }

    layout.forEach((item, index) => {
      const frame = frames.current[index];
      if (!frame) return;
      const local = reducedMotion ? 1 : Math.min(1, Math.max(0, (elapsed - index * 0.12) / 0.7));
      const eased = local * local * (3 - 2 * local);
      frame.position.set(
        item.scatter[0] + (item.position[0] - item.scatter[0]) * eased,
        item.scatter[1] + (item.position[1] - item.scatter[1]) * eased,
        item.scatter[2] + (item.position[2] - item.scatter[2]) * eased,
      );
      frame.scale.setScalar(0.2 + eased * 0.8);
    });
  });

  if (photos.length === 0) return null;

  return (
    <group ref={group}>
      {layout.map(({ photo, scatter }, index) => (
        <group
          key={photo.src}
          position={scatter}
          ref={(node) => {
            if (node) frames.current[index] = node;
          }}
        >
          <Billboard follow>
            <PhotoFrame photo={photo} />
          </Billboard>
        </group>
      ))}
    </group>
  );
}
