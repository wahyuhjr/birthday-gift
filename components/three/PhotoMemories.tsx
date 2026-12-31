"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Image as DreiImage, Text } from "@react-three/drei";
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
  const [hovered, setHovered] = useState(false);

  return (
    <group
      scale={hovered ? 1.06 : 1}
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
      <DreiImage
        url={photo.src}
        scale={[0.94, 1.18]}
        radius={0.05}
        transparent
        toneMapped={false}
      />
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
  const layout = useMemo(() => {
    const radius = photos.length > 4 ? 2.7 : 2.4;
    return photos.map((photo, index) => {
      const angle = (index / Math.max(photos.length, 1)) * Math.PI * 2;
      return {
        photo,
        position: [
          Math.sin(angle) * radius,
          0.2 + Math.sin(index * 1.3) * 0.08,
          Math.cos(angle) * radius - 0.4,
        ] as [number, number, number],
      };
    });
  }, [photos]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { activeSection, pointerX, reducedMotion } = getExperience();
    const cue = storyCue(activeSection);
    group.current.visible = cue.memories > 0.02;
    group.current.scale.setScalar(0.35 + cue.memories * 0.7);
    group.current.position.x = pointerX * 0.15;
    group.current.position.y = (1 - cue.memories) * -1.2;
    if (!reducedMotion) {
      group.current.rotation.y += delta * 0.12;
    } else {
      group.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  if (photos.length === 0) return null;

  return (
    <group ref={group}>
      {layout.map(({ photo, position }) => (
        <Billboard key={photo.src} position={position} follow>
          <Suspense fallback={<PhotoFallback />}>
            <PhotoFrame photo={photo} />
          </Suspense>
        </Billboard>
      ))}
    </group>
  );
}
