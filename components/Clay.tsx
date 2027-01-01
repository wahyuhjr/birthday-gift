import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const ink = "#312d2b",
  white = "#fff9ef",
  peach = "#e89584",
  green = "#829958";
export type Point = [number, number, number];
const grain = new Uint8Array(256 * 256);
for (let i = 0; i < grain.length; i++) {
  const x = i % 256,
    y = i >> 8;
  grain[i] =
    128 +
    32 * Math.sin(x * 0.42 + 6 * Math.sin(y * 0.06) + y * 0.14) +
    145 * (Math.random() - 0.5);
}
const texture = new T.DataTexture(grain, 256, 256, T.RedFormat);
texture.wrapS = texture.wrapT = T.RepeatWrapping;
texture.magFilter = T.LinearFilter;
texture.needsUpdate = true;

function handmade(n: number) {
  const geo = new T.SphereGeometry(1, n, n / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const f =
      1 +
      0.009 * Math.sin(6 * x + z) * Math.cos(7 * y - z) +
      0.003 * Math.cos(17 * y + 12 * x) * Math.sin(16 * z);
    p.setXYZ(i, x * f, y * f, z * f);
  }
  geo.computeVertexNormals();
  return geo;
}
const ball = handmade(48),
  small = handmade(20);
const paints = new Map<string, T.MeshStandardMaterial>();
export function clay(color: string) {
  if (!paints.has(color))
    paints.set(
      color,
      new T.MeshStandardMaterial({
        color,
        bumpMap: texture,
        bumpScale: 0.07,
        roughness: 1,
      }),
    );
  return paints.get(color)!;
}
export function Lump({
  p,
  s,
  c,
  r = [0, 0, 0],
}: {
  p: Point;
  s: Point;
  c: string;
  r?: Point;
}) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={p}
      scale={s}
      rotation={r}
      geometry={Math.max(...s) > 0.65 ? ball : small}
      material={clay(c)}
    />
  );
}
export function Stroke({
  points,
  w,
  c,
}: {
  points: Point[];
  w: number;
  c: string;
}) {
  return (
    <mesh material={clay(c)}>
      <tubeGeometry
        args={[
          new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v))),
          12,
          w,
          6,
          false,
        ]}
      />
    </mesh>
  );
}

// Batch the unmoving set into a single textured mesh.
export function buildSet() {
  const parts: T.BufferGeometry[] = [];
  function add(
    g: T.BufferGeometry,
    c: string,
    p: Point,
    r: Point = [0, 0, 0],
    s: Point = [1, 1, 1],
  ) {
    const color = new T.Color(c);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    g.scale(...s)
      .rotateX(r[0])
      .rotateY(r[1])
      .rotateZ(r[2])
      .translate(...p);
    parts.push(g);
  }
  function lump(c: string, p: Point, s: Point, a = 0) {
    add((s[0] > 2 ? ball : small).clone(), c, p, [0, 0, a], s);
  }
  function leaf(
    x: number,
    y: number,
    z: number,
    a: number,
    l: number,
    c: string,
  ) {
    const g = small.clone(),
      v = g.attributes.position;
    for (let i = 0; i < v.count; i++) {
      const t = (v.getY(i) + 1) / 2;
      v.setXYZ(
        i,
        v.getX(i) * 0.145 * Math.sin(t * Math.PI),
        t,
        v.getZ(i) * 0.038 + t * t * 0.23 + Math.abs(v.getX(i)) * 0.055,
      );
    }
    g.computeVertexNormals();
    add(g, c, [x, y, z], [0, 0, a], [l, l, l]);
  }
  const light = "#adbb77",
    dark = "#617945";
  function bamboo(x: number, z: number, h: number, a: number, width: number) {
    const steps = Math.ceil(h / 1.18),
      len = h / steps;
    function at(t: number): Point {
      return [x - Math.sin(a) * t, Math.cos(a) * t, z];
    }
    for (let j = 0; j < steps; j++) {
      const y = j * len;
      add(
        new T.CylinderGeometry(width * 0.94, width, len, 20),
        j % 2 ? green : "#93a766",
        at(y + len / 2),
        [0, 0, a],
      );
      add(
        new T.CylinderGeometry(width * 1.1, width * 1.06, 0.074, 20),
        light,
        at(y + len - 0.04),
        [0, 0, a],
      );
      add(
        new T.CylinderGeometry(width * 1.02, width, 0.03, 20),
        dark,
        at(y + len - 0.095),
        [0, 0, a],
      );
      if (j === steps - 1)
        add(
          new T.CylinderGeometry(width * 0.72, width * 0.72, 0.01, 20),
          dark,
          at(h),
          [0, 0, a],
        );
      if (j > 0) {
        const [bx, by] = at(y),
          d = j % 2 ? 1 : -1;
        for (let k = 0; k < 4; k++)
          leaf(
            bx,
            by,
            z + 0.09,
            d * (0.48 + k * 0.49),
            (0.73 + 0.22 * Math.sin(4 * j + k)) * width * 7,
            [dark, green, light, green][k],
          );
      }
    }
  }
  lump("#c4af8d", [0, -0.15, 0], [3.03, 0.32, 1.96]);
  lump("#afba7b", [0, -0.015, 0], [3.02, 0.29, 1.98]);
  bamboo(-1.65, -0.82, 3.53, 0.135, 0.136);
  bamboo(-2.24, -0.36, 2.65, 0.12, 0.104);
  bamboo(1.62, -0.96, 4.39, -0.075, 0.154);
  bamboo(2.32, -0.59, 3.86, -0.115, 0.115);
  bamboo(1.16, -1.25, 3.29, 0.11, 0.097);
  for (const d of [-1, 1])
    for (let k = 0; k < 4; k++)
      leaf(
        d * 2.12,
        d === 1 ? 3.93 : 3.36,
        -0.68,
        d * (0.73 + k * 0.52),
        0.66 + 0.19 * k,
        [dark, light, green, dark][k],
      );
  // A bent branch and a ribbed paper lantern.
  const branch = new T.CatmullRomCurve3(
    [
      [1.87, 3.56, -0.94],
      [1.68, 4.18, -0.69],
      [1.12, 4.43, -0.42],
      [0.43, 4.43, -0.31],
    ].map((p) => new T.Vector3(...p)),
  );
  add(new T.TubeGeometry(branch, 18, 0.037, 8), dark, [0, 0, 0]);
  for (let i = 0; i < 5; i++)
    leaf(
      0.84,
      4.45,
      -0.35,
      1.07 + i * 0.36,
      0.71 + i * 0.058,
      [green, light, dark, green, dark][i],
    );
  add(new T.CylinderGeometry(0.012, 0.012, 0.4), ink, [1.22, 4.29, -0.48]);
  lump(peach, [1.22, 3.72, -0.48], [0.36, 0.39, 0.36]);
  for (let j = -4; j <= 4; j++)
    add(
      new T.TorusGeometry(
        0.358 * Math.sqrt(1 - (j * 0.195) ** 2),
        0.014,
        6,
        32,
      ),
      "#f5ad98",
      [1.22, 3.72 + j * 0.076, -0.48],
      [Math.PI / 2, 0, 0],
    );
  for (const d of [-1, 1])
    add(new T.CylinderGeometry(0.128, 0.128, 0.08), ink, [
      1.22,
      3.72 + d * 0.385,
      -0.48,
    ]);
  add(new T.CylinderGeometry(0.022, 0.054, 0.21), peach, [1.22, 3.21, -0.48]);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const x = d * (1.67 + 0.21 * j),
        z = 0.36 + 0.48 * Math.cos(j);
      lump(
        j % 2 ? "#b3b480" : green,
        [x, 0.19, z],
        [0.4, 0.24 + 0.08 * Math.sin(j), 0.4],
      );
      for (let i = 0; i < 4; i++)
        leaf(
          x,
          0.21,
          z + 0.05,
          d * (i * 0.63 - 1.1),
          0.55 + 0.45 * Math.cos(j + i * 0.48),
          [green, light, dark, green][i],
        );
    }
    for (let j = 0; j < 3; j++) {
      const x = d * (1.38 + j * 0.31),
        z = 1.26 - 0.19 * j;
      lump(
        j === 1 ? "#a69a83" : "#d5c7af",
        [x, 0.17, z],
        [0.24, 0.13 + 0.07 * j, 0.21],
      );
    }
    for (let j = 0; j < 3; j++) {
      const x = d * (1.68 + j * 0.37),
        y = 0.49 + 0.22 * Math.sin(4 * j + d),
        z = 1.25 - 0.2 * j;
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257;
        lump(
          j === 1 ? peach : white,
          [x - 0.082 * Math.sin(a), y + 0.082 * Math.cos(a), z],
          [0.066, 0.092, 0.05],
          a,
        );
      }
      lump("#dfac72", [x, y, z + 0.043], [0.062, 0.06, 0.046]);
    }
  }
  const geometry = mergeGeometries(parts);
  const material = clay(white).clone();
  material.vertexColors = true;
  return { geometry, material };
}
