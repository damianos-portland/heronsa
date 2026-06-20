"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";
import { services } from "@/content/services";

const CENTER = new THREE.Vector3(0, 5, -2);
const RADIUS = 6.5;

function Node({
  index,
  count,
  accent,
}: {
  index: number;
  count: number;
  accent: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const baseAngle = (index / count) * Math.PI * 2;

  useFrame((state) => {
    const lp = local(useApp.getState().progress, "services");
    const spin = state.clock.elapsedTime * 0.12;
    const a = baseAngle + spin;
    const x = CENTER.x + Math.cos(a) * RADIUS;
    const y = CENTER.y + Math.sin(a) * RADIUS * 0.55;

    // sequential reveal
    const delay = (index / count) * 0.5;
    const t = THREE.MathUtils.clamp((lp - delay) / 0.4, 0, 1);
    const e = t * t * (3 - 2 * t);

    if (ref.current) {
      ref.current.position.set(x, y, CENTER.z);
      const s = 0.85 * e + 0.001;
      ref.current.scale.setScalar(s);
      ref.current.rotation.y = state.clock.elapsedTime * 0.4 + index;
      ref.current.rotation.x = state.clock.elapsedTime * 0.25;
    }
    if (mat.current) {
      // brighten as the active "front" node passes the top
      const front = (Math.sin(a) + 1) / 2; // 0..1
      mat.current.emissiveIntensity = (0.6 + front * 2.2) * e;
    }
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        ref={mat}
        color={accent}
        emissive={accent}
        emissiveIntensity={1}
        metalness={0.6}
        roughness={0.25}
        toneMapped={false}
      />
    </mesh>
  );
}

/* Central hub + connecting energy lines to each node. */
function Hub() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const lp = local(useApp.getState().progress, "services");
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
      ref.current.rotation.x = state.clock.elapsedTime * 0.2;
      ref.current.scale.setScalar(0.6 + lp * 0.3);
    }
  });
  return (
    <mesh ref={ref} position={[CENTER.x, CENTER.y, CENTER.z]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#0A0B0D"
        emissive="#2BD9FF"
        emissiveIntensity={0.8}
        metalness={0.9}
        roughness={0.2}
        wireframe
      />
    </mesh>
  );
}

export default function ServicesScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "services", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <Hub />
      {services.map((s, i) => (
        <Node key={s.id} index={i} count={services.length} accent={s.accent} />
      ))}
    </group>
  );
}
