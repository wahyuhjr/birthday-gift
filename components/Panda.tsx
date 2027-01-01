import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as T from "three";
import { RoundedBox } from "@react-three/drei";
import { ink, white, peach, Lump, Stroke, clay } from "./Clay";
import type { Act } from "./Stage";

const sign = document.createElement("canvas");
sign.width = 768;
sign.height = 260;
const ctx = sign.getContext("2d")!;
ctx.fillStyle = white;
ctx.fillRect(0, 0, 768, 260);
ctx.fillStyle = ink;
ctx.textAlign = "center";
ctx.font = "bold 75px Georgia";
ctx.fillText("Selamat ulang", 384, 106);
ctx.fillText("tahun, Annisa.", 384, 198);
const paper = new T.CanvasTexture(sign);
paper.colorSpace = T.SRGBColorSpace;

function Face() {
  return (
    <>
      <Lump p={[0, 0, 0]} s={[1.29, 1.055, 0.955]} c={white} />
      {[-1, 1].map((d) => (
        <group key={d}>
          <Lump p={[d * 0.94, 0.74, -0.08]} s={[0.42, 0.407, 0.32]} c={ink} />
          <Lump
            p={[d * 0.94, 0.75, 0.126]}
            s={[0.25, 0.23, 0.105]}
            c="#514440"
          />
          <Lump
            p={[d * 0.522, -0.045, 0.825]}
            s={[0.302, 0.37, 0.111]}
            c={ink}
            r={[0, d * 0.34, d * 0.56]}
          />
          <group position={[d * 0.495, -0.05, 0.94]} rotation-y={d * 0.27}>
            <group name="eye">
              <Lump p={[0, 0, 0]} s={[0.115, 0.137, 0.056]} c="#171412" />
              <Lump
                p={[-0.032, 0.048, 0.051]}
                s={[0.033, 0.032, 0.014]}
                c={white}
              />
            </group>
            <group name="lid">
              <Stroke
                points={[
                  [-0.146, 0.017, 0],
                  [0, -0.04, 0.025],
                  [0.146, 0.017, 0],
                ]}
                c="#100e0d"
                w={0.028}
              />
            </group>
          </group>
          <Lump
            p={[d * 0.787, -0.326, 0.692]}
            s={[0.176, 0.098, 0.043]}
            c="#ed9e90"
            r={[0.25, d * 0.58, d * 0.12]}
          />
        </group>
      ))}
      <Lump p={[0, -0.281, 0.897]} s={[0.333, 0.222, 0.124]} c="#fff6e7" />
      <Lump p={[0, -0.195, 1.023]} s={[0.122, 0.081, 0.06]} c={ink} />
      <group name="smile">
        <Stroke
          points={[
            [-0.123, -0.32, 1.01],
            [0, -0.368, 1.017],
            [0.123, -0.32, 1.01],
          ]}
          w={0.017}
          c={ink}
        />
      </group>
      <group name="yawn" position={[0, -0.39, 1.016]}>
        <Lump p={[0, 0, 0]} s={[0.106, 0.123, 0.033]} c={ink} />
      </group>
    </>
  );
}
function Scarf() {
  return (
    <group position={[0, 1.37, 0.07]}>
      <Lump
        c={peach}
        p={[0, 0, 0]}
        s={[0.969, 0.239, 0.92]}
        r={[0, 0, -0.08]}
      />
      <group position={[0.51, -0.29, 0.809]} rotation-z={0.24}>
        <RoundedBox
          args={[0.35, 0.72, 0.145]}
          radius={0.067}
          material={clay(peach)}
          castShadow
        />
        {[-1, 1].map((d) => (
          <Stroke
            key={d}
            points={[
              [d * 0.095, -0.2, 0.079],
              [d * 0.056, -0.08, 0.079],
              [0, 0.048, 0.079],
            ]}
            w={0.014}
            c={white}
          />
        ))}
        <Stroke
          points={[
            [-0.06, -0.104, 0.08],
            [0, -0.103, 0.08],
            [0.06, -0.104, 0.08],
          ]}
          w={0.014}
          c={white}
        />
        {[-2, -1, 0, 1, 2].map((i) => (
          <Lump
            key={i}
            c={peach}
            p={[i * 0.062, -0.373, 0]}
            s={[0.03, 0.09, 0.043]}
          />
        ))}
      </group>
    </group>
  );
}
const ease = (a: number, b: number, x: number) =>
  T.MathUtils.smoothstep(x, a, b);
export function Panda({ act }: { act: React.RefObject<Act> }) {
  const rig = useRef<T.Group>(null!);
  const spring = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  useFrame(({ clock, camera }, delta) => {
    const { current: body } = rig,
      { current: s } = spring;
    const { progress: p, kind, still, boop, x, y, blown } = act.current;
    const dt = Math.min(delta, 0.032);
    s.vx += ((x - s.x) * 95 - 16 * s.vx) * dt;
    s.x += s.vx * dt;
    s.vy += ((y - s.y) * 95 - 16 * s.vy) * dt;
    s.y += s.vy * dt;
    const t = (performance.now() - boop) / 1000;
    const shy = still ? 0 : ease(0.12, 0.43, t) * (1 - ease(1, 1.52, t));
    const squash = still
      ? 0
      : Math.sin(Math.min(t * 12, Math.PI * 2)) * Math.exp(-5 * t);
    const wake = kind === "intro" && !still ? ease(0.03, 0.68, p) : 1;
    const rub = Math.sin(Math.PI * wake);
    const show = kind === "intro" ? ease(0.62, 0.95, p) : 0;
    const walk = kind === "letter" && !still ? ease(0, 0.57, p) : 1;
    const back = kind === "letter" ? ease(0.59, 0.91, p) : 0;
    const blow =
      kind === "cake" && !still
        ? Math.sin(Math.PI * Math.min(1, (performance.now() - blown) / 940))
        : 0;
    const hop =
      kind === "photos" || kind === "tags"
        ? Math.sin(Math.PI * ((p * act.current.count) % 1))
        : 0;
    body.position.x =
      kind === "cake"
        ? -0.69
        : kind === "letter"
          ? -2.8 * (1 - walk) - back * 0.42
          : hop * 0.17;
    body.position.y =
      0.22 + 0.104 * Math.abs(Math.sin(5 * Math.PI * walk)) + 0.09 * hop;
    body.rotation.z = Math.sin(5 * Math.PI * walk) * 0.12 - 0.07 * hop;
    const breath = still ? 0 : 0.012 * Math.sin(clock.elapsedTime * 2.05);
    body.scale.set(1 + squash * 0.23, 1 + breath - squash * 0.31, 1);
    const head = body.getObjectByName("head")!;
    head.position.set(
      -0.146 * (1 - wake),
      1.82 + 0.48 * wake - 0.2 * shy,
      0.24 + 0.152 * (1 - wake),
    );
    head.rotation.set(
      -0.035 + (1 - wake) * 0.135 + s.y * 0.21 - 0.21 * rub + 0.22 * shy,
      s.x * 0.36 - 0.125 * (1 - wake) + 0.32 * blow,
      0.33 * (1 - wake) - 0.12 * shy + 0.09 * back,
    );
    const open = wake > 0.85 && shy < 0.25 && t > 0.23 && blow < 0.15;
    for (const eye of head.getObjectsByProperty("name", "eye")) {
      eye.visible = open;
      eye.position.set(s.x * 0.063, -s.y * 0.052, 0);
    }
    for (const lid of head.getObjectsByProperty("name", "lid"))
      lid.visible = !open;
    const mouth = head.getObjectByName("yawn")!;
    mouth.scale.y = rub + blow * 0.55;
    mouth.visible = mouth.scale.y > 0.15;
    head.getObjectByName("smile")!.visible = !mouth.visible;
    for (const d of [-1, 1]) {
      const paw = body.getObjectByName("paw" + d)!;
      const lift = Math.max(shy, rub);
      const reach = d === 1 ? hop : 0;
      paw.position.set(
        d * (0.766 + 0.13 * show * (1 - lift) - 0.27 * lift + 0.37 * reach),
        0.91 +
          0.21 * wake +
          lift *
            (0.62 +
              wake * 0.27 +
              d * 0.1 * (1 - wake) +
              0.085 * Math.sin(24 * p + d)) +
          0.82 * reach,
        0.8 + lift * 0.67 + show * 0.49 * (1 - lift) + reach * 0.36,
      );
      paw.rotation.z = d * (0.65 - 0.58 * lift - 0.9 * reach);
    }
    const board = body.getObjectByName("board")!;
    board.visible = show > 0.01;
    board.scale.setScalar(show);
    board.position.y = show * 0.982;
    if (kind === "intro") camera.zoom = 1 + 0.048 * ease(0, 1, p);
    camera.updateProjectionMatrix();
  });
  return (
    <group ref={rig}>
      <Lump p={[0, 0.79, 0]} s={[0.962, 0.966, 0.786]} c={ink} />
      <Lump p={[0, 0.69, 0.24]} s={[0.852, 0.844, 0.65]} c={white} />
      <Scarf />
      {[-1, 1].map((d) => (
        <group key={d}>
          <group
            position={[0.676 * d, 0.366, 0.678]}
            rotation={[0.23, d * 0.24, d * 0.15]}
          >
            <Lump p={[0, 0, 0]} s={[0.412, 0.43, 0.47]} c={ink} />
            <Lump p={[0, -0.05, 0.451]} s={[0.166, 0.134, 0.033]} c="#c88479" />
            {[-1, 0, 1].map((j) => (
              <Lump
                key={j}
                p={[j * 0.133, 0.139 - 0.04 * Math.abs(j), 0.431]}
                s={[0.05, 0.063, 0.034]}
                c="#d79285"
              />
            ))}
          </group>
          <group name={"paw" + d}>
            <Lump p={[0, 0, 0]} s={[0.254, 0.385, 0.26]} c={ink} />
          </group>
        </group>
      ))}
      <group name="head">
        <Face />
      </group>
      <group name="board" position={[0, 1, 1.31]} rotation={[-0.11, 0, 0.054]}>
        <mesh>
          <boxGeometry args={[1.84, 0.65, 0.047]} />
          <meshStandardMaterial map={paper} />
        </mesh>
      </group>
    </group>
  );
}
