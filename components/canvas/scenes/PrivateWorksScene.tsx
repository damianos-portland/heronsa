"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = THREE.MathUtils.clamp;

interface B {
  pos: [number, number, number];
  size: [number, number, number];
  color: string;
  emissive: string;
  emissiveIntensity: number;
  roughness: number;
  metalness: number;
  delay: number;
}

// Hotel, commercial, residential cluster and an industrial facility — each a
// distinct material identity, rising in sequence.
const BUILDINGS: B[] = [
  // Luxury hotel tower (glass)
  { pos: [-9, 0, -4], size: [2.4, 11, 2.4], color: "#16202c", emissive: "#1E66FF", emissiveIntensity: 0.35, roughness: 0.12, metalness: 0.9, delay: 0.0 },
  // Commercial block (steel)
  { pos: [-3.5, 0, -3], size: [4, 5, 3], color: "#373d45", emissive: "#2BD9FF", emissiveIntensity: 0.1, roughness: 0.3, metalness: 0.7, delay: 0.12 },
  // Industrial facility (matte, large span) + chimney
  { pos: [9, 0, -5], size: [5.5, 3.2, 4], color: "#262a30", emissive: "#FFB020", emissiveIntensity: 0.12, roughness: 0.7, metalness: 0.4, delay: 0.28 },
  { pos: [11.3, 0, -6], size: [0.7, 5.5, 0.7], color: "#2e333a", emissive: "#FFB020", emissiveIntensity: 0.25, roughness: 0.6, metalness: 0.5, delay: 0.42 },
];

function Building({ b }: { b: B }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const lp = local(useApp.getState().progress, "privateWorks");
    const e = smooth(clamp((lp - b.delay) / 0.4, 0, 1));
    const h = b.size[1] * e + 0.001;
    if (ref.current) {
      ref.current.position.set(b.pos[0], h / 2, b.pos[2]);
      ref.current.scale.set(b.size[0], h, b.size[2]);
    }
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={b.color}
        emissive={b.emissive}
        emissiveIntensity={b.emissiveIntensity}
        roughness={b.roughness}
        metalness={b.metalness}
      />
    </mesh>
  );
}

/* Residential cluster — maisonettes growing as a small neighbourhood. */
function Residential() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const cells = useMemo(() => {
    const arr: { x: number; z: number; h: number; delay: number }[] = [];
    let s = 11;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
    for (let i = 0; i < 9; i++) {
      arr.push({
        x: 2.5 + (i % 3) * 1.7 + rnd() * 0.3,
        z: -2 - Math.floor(i / 3) * 1.7,
        h: 1.4 + rnd() * 1.6,
        delay: 0.18 + rnd() * 0.3,
      });
    }
    return arr;
  }, []);

  useFrame(() => {
    const lp = local(useApp.getState().progress, "privateWorks");
    cells.forEach((c, i) => {
      const e = smooth(clamp((lp - c.delay) / 0.35, 0, 1));
      const h = c.h * e + 0.001;
      dummy.position.set(c.x, h / 2, c.z);
      dummy.scale.set(1.1, h, 1.1);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(i, dummy.matrix);
    });
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 9]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#4a5058" roughness={0.85} metalness={0.1} />
    </instancedMesh>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
      <planeGeometry args={[70, 40]} />
      <meshStandardMaterial color="#0c0e11" roughness={1} />
    </mesh>
  );
}

export default function PrivateWorksScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "privateWorks", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <Ground />
      {BUILDINGS.map((b, i) => (
        <Building key={i} b={b} />
      ))}
      <Residential />
    </group>
  );
}
