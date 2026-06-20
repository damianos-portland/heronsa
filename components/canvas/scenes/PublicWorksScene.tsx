"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = THREE.MathUtils.clamp;

// Abstract national network laid out in the XZ plane (centred near z=-6).
const ROADS: { a: [number, number]; b: [number, number]; accent: string }[] = [
  { a: [-9, 3], b: [5, -3], accent: "#1E66FF" },
  { a: [5, -3], b: [3, -14], accent: "#1E66FF" },
  { a: [-11, -11], b: [9, -9], accent: "#2BD9FF" },
  { a: [1, 4], b: [-6, -13], accent: "#3FA9FF" },
  { a: [-6, -13], b: [11, -13], accent: "#1E66FF" },
];

const NODES: [number, number][] = [
  [-9, 3], [5, -3], [3, -14], [-6, -13], [11, -13], [9, -9], [-11, -11],
];

function Road({
  a,
  b,
  accent,
  index,
  count,
}: {
  a: [number, number];
  b: [number, number];
  accent: string;
  index: number;
  count: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  const ang = Math.atan2(-dz, dx);
  const ux = dx / len;
  const uz = dz / len;

  useFrame((state) => {
    const lp = local(useApp.getState().progress, "publicWorks");
    const delay = (index / count) * 0.35;
    const e = smooth(clamp((lp - delay) / 0.45, 0, 1));
    const cur = Math.max(len * e, 0.001);
    if (ref.current) {
      ref.current.position.set(a[0] + ux * (cur / 2), 0.04, a[1] + uz * (cur / 2));
      ref.current.scale.set(cur, 0.09, 0.75);
      ref.current.rotation.y = ang;
    }
    if (pulse.current) {
      const frac = (state.clock.elapsedTime * 0.22 + index * 0.27) % 1;
      const d = len * frac;
      pulse.current.position.set(a[0] + ux * d, 0.13, a[1] + uz * d);
      pulse.current.visible = e > 0.92;
    }
  });

  return (
    <>
      <mesh ref={ref}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#2f343c"
          emissive={accent}
          emissiveIntensity={0.5}
          roughness={0.45}
          metalness={0.5}
        />
      </mesh>
      <mesh ref={pulse} scale={0.16}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={3} toneMapped={false} />
      </mesh>
    </>
  );
}

function Node({ p, index }: { p: [number, number]; index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const lp = local(useApp.getState().progress, "publicWorks");
    const reveal = clamp(lp * 2 - index * 0.05, 0, 1);
    const pulse = (Math.sin(state.clock.elapsedTime * 2.2 + index) + 1) / 2;
    if (ref.current) {
      ref.current.position.set(p[0], 0.2, p[1]);
      ref.current.scale.setScalar((0.18 + pulse * 0.1) * reveal + 0.001);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 14, 14]} />
      <meshStandardMaterial color="#2BD9FF" emissive="#2BD9FF" emissiveIntensity={2.6} toneMapped={false} />
    </mesh>
  );
}

/* A short bridge span that assembles deck-by-deck across a crossing. */
function Bridge() {
  const refs = useRef<THREE.Mesh[]>([]);
  const N = 6;
  useFrame(() => {
    const lp = local(useApp.getState().progress, "publicWorks");
    for (let i = 0; i < N; i++) {
      const m = refs.current[i];
      if (!m) continue;
      const delay = 0.4 + (i / N) * 0.35;
      const e = smooth(clamp((lp - delay) / 0.25, 0, 1));
      const x = -3 + i * 1.2;
      m.position.set(x, THREE.MathUtils.lerp(4, 0.25, e), -8);
      const visible = e > 0.01;
      m.visible = visible;
      m.scale.set(1.1, 0.18, 1.6);
      (m.material as THREE.MeshStandardMaterial).opacity = e;
    }
  });
  return (
    <>
      {Array.from({ length: N }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) refs.current[i] = el;
          }}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#8A93A0" roughness={0.4} metalness={0.7} transparent />
        </mesh>
      ))}
    </>
  );
}

function MapBase() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]}>
      <planeGeometry args={[60, 50]} />
      <meshStandardMaterial color="#0b0d10" roughness={1} />
    </mesh>
  );
}

export default function PublicWorksScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "publicWorks", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <MapBase />
      {ROADS.map((r, i) => (
        <Road key={i} {...r} index={i} count={ROADS.length} />
      ))}
      {NODES.map((p, i) => (
        <Node key={i} p={p} index={i} />
      ))}
      <Bridge />
    </group>
  );
}
