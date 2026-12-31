"use client";

import { Suspense } from "react";
import { Center, ContactShadows, OrbitControls, Sparkles, Stars, Text3D } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useControls } from "leva";
import { GiftBox } from "@/components/three/GiftBox";
import { PhotoMemories } from "@/components/three/PhotoMemories";
import { memoryPhotos } from "@/lib/photos";

const TITLE_FONT = "/fonts/helvetiker_bold.typeface.json";

function SceneContent() {
  const controls = useControls("Adegan", {
    giftSpin: { value: 0.35, min: 0, max: 1.2, step: 0.01 },
    photoOrbit: { value: 0.12, min: 0, max: 0.6, step: 0.01 },
    sparkles: { value: 48, min: 0, max: 120, step: 1 },
    bloom: { value: 0.22, min: 0, max: 1.5, step: 0.01 },
  });

  return (
    <>
      <color attach="background" args={["#140b16"]} />
      <fog attach="fog" args={["#140b16", 8, 18]} />

      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[4.5, 6, 3]}
        intensity={1.35}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 2.2, -2]} intensity={18} color="#f0b7c4" />
      <spotLight position={[0, 5, 2]} intensity={12} angle={0.5} penumbra={0.8} color="#ffe6c7" />

      <Stars radius={70} depth={36} count={2200} factor={3.2} saturation={0} fade speed={0.5} />
      <Sparkles
        count={controls.sparkles}
        scale={[9, 5, 9]}
        size={2.4}
        speed={0.28}
        color="#f4c2c2"
      />

      <GiftBox spinSpeed={controls.giftSpin} />

      <Suspense fallback={null}>
        <Center position={[0, 1.85, -0.4]}>
          <Text3D
            font={TITLE_FONT}
            size={0.22}
            height={0.06}
            bevelEnabled
            bevelThickness={0.012}
            bevelSize={0.008}
            bevelSegments={4}
            curveSegments={8}
          >
            Happy Birthday
            <meshStandardMaterial color="#f6d7b0" roughness={0.32} metalness={0.18} />
          </Text3D>
        </Center>
      </Suspense>

      <PhotoMemories photos={memoryPhotos} orbitSpeed={controls.photoOrbit} />

      <ContactShadows position={[0, -1.15, 0]} opacity={0.45} scale={12} blur={2.4} far={4} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3.1}
        maxPolarAngle={Math.PI / 1.85}
        autoRotate
        autoRotateSpeed={0.35}
      />

      <EffectComposer>
        <Bloom intensity={controls.bloom} luminanceThreshold={0.72} mipmapBlur />
        <Vignette offset={0.25} darkness={0.55} />
      </EffectComposer>
    </>
  );
}

export function BirthdayScene() {
  return <SceneContent />;
}
