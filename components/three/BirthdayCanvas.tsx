"use client";

import { Canvas } from "@react-three/fiber";
import { BirthdayScene } from "@/components/three/BirthdayScene";

export default function BirthdayCanvas() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      className="h-full w-full touch-pan-y"
      dpr={mobile ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [0, 0.4, 8.6], fov: mobile ? 48 : 40 }}
      gl={{ antialias: !mobile, alpha: false, powerPreference: "high-performance" }}
      shadows={mobile ? false : "percentage"}
    >
      <BirthdayScene />
    </Canvas>
  );
}
