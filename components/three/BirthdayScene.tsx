"use client";

import { Suspense, useEffect, useState } from "react";
import { Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { Balloons } from "@/components/three/Balloons";
import { BirthdayCake } from "@/components/three/BirthdayCake";
import { CameraRig } from "@/components/three/CameraRig";
import { CelebrationBurst } from "@/components/three/CelebrationBurst";
import { GiftBox } from "@/components/three/GiftBox";
import { GreetingCard } from "@/components/three/GreetingCard";
import { Heart } from "@/components/three/Heart";
import { PhotoMemories } from "@/components/three/PhotoMemories";
import { StarField } from "@/components/three/StarField";
import { getExperience, subscribeExperience } from "@/lib/experience-store";
import { memoryPhotos } from "@/lib/photos";

function LazyMemories() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      const section = getExperience().activeSection;
      if (section === "kenangan" || section === "kado" || getExperience().scroll > 0.28) {
        setReady(true);
      }
    };
    sync();
    return subscribeExperience(sync);
  }, []);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <PhotoMemories photos={memoryPhotos} />
    </Suspense>
  );
}

export function BirthdayScene() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <>
      <color attach="background" args={["#140b16"]} />
      <fog attach="fog" args={["#140b16", 9, 20]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        castShadow={!mobile}
        position={[4.5, 6, 3]}
        intensity={1.3}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 2.2, -2]} intensity={16} color="#f0b7c4" />
      <spotLight position={[0, 5, 2]} intensity={10} angle={0.5} penumbra={0.8} color="#ffe6c7" />

      <CameraRig />
      <StarField />
      <Sparkles count={mobile ? 28 : 46} scale={[10, 6, 10]} size={2.2} speed={0.25} color="#f4c2c2" />

      <Heart position={[-2.8, 0.2, -1.6]} scale={0.16} color="#e38b9a" speed={0.8} />
      <Heart position={[2.9, -0.1, -1.2]} scale={0.2} color="#c4546b" speed={1.1} />
      <Heart position={[-1.4, 1.5, -2.4]} scale={0.12} color="#f0d2ae" speed={0.9} />
      <Heart position={[1.8, 1.2, -2.8]} scale={0.14} color="#e8c39e" speed={1.2} />

      <Balloons />
      <GiftBox />
      <BirthdayCake />
      <LazyMemories />
      <Suspense fallback={null}>
        <GreetingCard />
      </Suspense>
      <CelebrationBurst />

      <EffectComposer>
        <Bloom intensity={mobile ? 0.16 : 0.24} luminanceThreshold={0.74} mipmapBlur />
        <Vignette offset={0.28} darkness={0.52} />
      </EffectComposer>
    </>
  );
}
