import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import { blowsNeeded } from "@/lib/candles";
import {
  CatmullRomCurve3,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  TubeGeometry,
  Vector3,
} from "three";
import { Panda } from "./Panda";
import { Lump, buildSet, white, lilac, clay, green } from "./Clay";
import type { Act } from "./Stage";

const set = buildSet();
type CandleProps = { act: React.RefObject<Act>; blows: number };

const curl = new CatmullRomCurve3([
  new Vector3(0, 0, 0),
  new Vector3(0.1, 0.17, 0),
  new Vector3(0.04, 0.38, 0.03),
  new Vector3(0.22, 0.6, 0),
  new Vector3(0.14, 0.88, -0.04),
]);

function CandleLight({ act, blows, side }: CandleProps & { side: number }) {
  const fire = useRef<Group>(null!);
  const smoke = useRef<Mesh<TubeGeometry, MeshBasicMaterial>>(null!);
  useFrame(() => {
    // The breath reaches the wick nearest the panda first.
    const t = Math.max(
      0,
      (performance.now() - act.current.blown) / 1000 - (side === 1 ? 0.08 : 0),
    );
    const last = blows === blowsNeeded;
    const gust = blows && t < 0.62 ? Math.sin((Math.PI * t) / 0.62) : 0;
    const settle = MathUtils.smoothstep(t, 0, 0.48);
    const height = 1 - 0.18 * Math.max(0, blows - 1 + settle);
    const size = last
      ? 0.64 * (1 - MathUtils.smoothstep(t, 0.12, 0.44))
      : height;
    fire.current.visible = size > 0.001;
    fire.current.rotation.z = -0.08 - gust * (0.89 + 0.19 * Math.sin(t * 24));
    fire.current.scale.set(
      size * (1 - 0.3 * gust),
      size * (1 + 0.18 * gust),
      size,
    );

    const puff = MathUtils.clamp((t - 0.36) / 1.02, 0, 1);
    const trail = smoke.current;
    trail.visible = last && puff > 0 && puff < 1;
    if (trail.visible) {
      const segments = Math.ceil(puff * 36);
      trail.geometry.setDrawRange(0, segments * 6 * 6);
      trail.position.set(0.24 * puff, 0.52 * puff * puff, 0);
      trail.scale.x = 1 + side * 0.22;
      trail.material.opacity = 0.55 * Math.sin(Math.PI * puff);
    }
  });
  return (
    <group position-y={1.37}>
      <group ref={fire}>
        <Lump p={[0, 0.138, 0]} s={[0.086, 0.164, 0.086]} c="#ff983b" />
        <Lump p={[0, 0.1, 0.056]} s={[0.052, 0.094, 0.046]} c="#ffebad" />
      </group>
      <mesh ref={smoke} visible={false}>
        <tubeGeometry args={[curl, 36, 0.018, 6, false]} />
        <meshBasicMaterial transparent depthWrite={false} color="#82718c" />
      </mesh>
    </group>
  );
}

function Cake({ act, blows }: CandleProps) {
  return (
    <group position={[1.02, 0.27, 1]}>
      <Lump c={white} p={[0, 0, 0]} s={[0.912, 0.08, 0.88]} />
      <RoundedBox
        args={[1.29, 0.67, 1.18]}
        radius={0.28}
        position-y={0.36}
        castShadow
        material={clay(lilac)}
      />
      <Lump c={white} p={[0, 0.64, 0]} s={[0.72, 0.163, 0.687]} />
      {Array.from({ length: 9 }, (_, i) => (
        <Lump
          key={i}
          c={white}
          p={[0.572 * Math.cos(i * 0.7), 0.763, 0.52 * Math.sin(i * 0.7)]}
          s={[0.13, 0.133, 0.13]}
        />
      ))}
      {[-1, 1].map((d) => (
        <group key={d} position-x={d * 0.208}>
          <mesh position-y={1} material={clay(d === 1 ? lilac : green)}>
            <cylinderGeometry args={[0.056, 0.056, 0.61]} />
          </mesh>
          <mesh position-y={1.338}>
            <cylinderGeometry args={[0.013, 0.012, 0.085]} />
            <meshBasicMaterial color="#302638" />
          </mesh>
          <CandleLight act={act} blows={blows} side={d} />
        </group>
      ))}
    </group>
  );
}
export default function Scene({
  act,
  blows,
  active,
  ready,
  kind,
}: { kind: string } & {
  act: React.RefObject<Act>;
  blows: number;
  active: boolean;
  ready: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 4.8, 12], fov: 28 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      shadows={{ type: PCFShadowMap }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 2.04, 0);
        requestAnimationFrame(() => requestAnimationFrame(ready));
      }}
    >
      <hemisphereLight intensity={1.23} color="#fff8ed" groundColor="#f4ded1" />
      <directionalLight
        position={[-4, 7, 4]}
        intensity={2.54}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.012}
        shadow-bias={-0.0003}
        shadow-radius={4}
      />
      {(kind === "intro" || kind === "cake") && (
        <mesh {...set} castShadow receiveShadow dispose={null} />
      )}
      <Panda act={act} />
      {kind === "cake" && <Cake act={act} blows={blows} />}
    </Canvas>
  );
}
