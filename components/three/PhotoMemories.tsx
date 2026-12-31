"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Float, Image as DreiImage, Text } from "@react-three/drei";
import type { Group } from "three";
import type { MemoryPhoto } from "@/lib/photos";

const CAPTION_FONT = "/fonts/caption-sans.ttf";

type PhotoMemoriesProps = {
  photos: MemoryPhoto[];
  orbitSpeed?: number;
};

function PhotoFallback() {
  return (
    <mesh>
      <planeGeometry args={[1.15, 1.44]} />
      <meshStandardMaterial color="#3a2433" roughness={0.8} />
    </mesh>
  );
}

function PhotoFrame({ photo }: { photo: MemoryPhoto }) {
  return (
    <Float speed={1.15} rotationIntensity={0.12} floatIntensity={0.28}>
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
    </Float>
  );
}

export function PhotoMemories({ photos, orbitSpeed = 0.12 }: PhotoMemoriesProps) {
  const group = useRef<Group>(null);
  const layout = useMemo(() => {
    const radius = photos.length > 4 ? 3.15 : 2.85;
    return photos.map((photo, index) => {
      const angle = (index / photos.length) * Math.PI * 2;
      return {
        photo,
        position: [
          Math.sin(angle) * radius,
          0.42 + Math.sin(index * 1.3) * 0.1,
          Math.cos(angle) * radius - 1.55,
        ] as [number, number, number],
      };
    });
  }, [photos]);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * orbitSpeed;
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
