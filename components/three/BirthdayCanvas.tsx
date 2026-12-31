"use client";

import { Canvas } from "@react-three/fiber";
import { BirthdayScene } from "@/components/three/BirthdayScene";

export default function BirthdayCanvas() {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.85, 8.4], fov: 40 }}
      gl={{ antialias: true, alpha: false }}
      shadows="percentage"
    >
      <BirthdayScene />
    </Canvas>
  );
}
