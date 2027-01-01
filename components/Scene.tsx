import { Canvas } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { PCFShadowMap } from "three";
import { Panda } from "./Panda";
import { Lump, buildSet, white, peach, clay, green } from "./Clay";
import type { Act } from "./Stage";

const set = buildSet();
function Cake({ out }: { out: boolean }) {
  return (
    <group position={[1.02, 0.27, 1]}>
      <Lump c={white} p={[0, 0, 0]} s={[0.912, 0.08, 0.88]} />
      <RoundedBox
        args={[1.29, 0.67, 1.18]}
        radius={0.28}
        position-y={0.36}
        castShadow
        material={clay(peach)}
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
          <mesh position-y={1} material={clay(d === 1 ? peach : green)}>
            <cylinderGeometry args={[0.056, 0.056, 0.61]} />
          </mesh>
          <mesh position-y={1.338}>
            <cylinderGeometry args={[0.013, 0.012, 0.085]} />
            <meshBasicMaterial color="#302.54" />
          </mesh>
          {!out && (
            <Lump
              p={[0, 1.483, 0]}
              s={[0.079, 0.156, 0.079]}
              c="#f5a556"
              r={[0, 0, -0.18]}
            />
          )}
        </group>
      ))}
    </group>
  );
}
export default function Scene({
  act,
  out,
  active,
  ready,
  kind,
}: { kind: string } & {
  act: React.RefObject<Act>;
  out: boolean;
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
      {kind === "cake" && <Cake out={out} />}
    </Canvas>
  );
}
