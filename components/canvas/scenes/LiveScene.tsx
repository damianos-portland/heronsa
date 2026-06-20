"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";
import { inProgressProjects } from "@/content/projects";

const CENTER = new THREE.Vector3(0, 3.5, -4);

/* A holographic globe of live operations with pulsing active-site markers —
   the "mission control" centrepiece of the journey. */
function Globe() {
  const wire = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const lp = local(useApp.getState().progress, "live");
    const s = 1 + lp * 0.15;
    if (wire.current) {
      wire.current.rotation.y = state.clock.elapsedTime * 0.18;
      wire.current.scale.setScalar(2.6 * s);
    }
    if (inner.current) {
      inner.current.rotation.y = -state.clock.elapsedTime * 0.1;
      inner.current.scale.setScalar(2.5 * s);
    }
  });
  return (
    <group position={CENTER.toArray()}>
      <mesh ref={inner}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial
          color="#0A0E16"
          emissive="#0a2a4a"
          emissiveIntensity={0.5}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      <mesh ref={wire}>
        <sphereGeometry args={[1, 18, 18]} />
        <meshBasicMaterial color="#2BD9FF" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

/* Pulsing markers for active sites, orbiting the globe surface. */
function Markers() {
  const refs = useRef<THREE.Mesh[]>([]);
  const seeds = useMemo(
    () =>
      inProgressProjects.map((_, i) => ({
        a: i * 1.7,
        b: i * 0.9 + 0.5,
        r: 2.7,
      })),
    []
  );
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const lp = local(useApp.getState().progress, "live");
    seeds.forEach((s, i) => {
      const m = refs.current[i];
      if (!m) return;
      const a = s.a + t * 0.2;
      const x = CENTER.x + Math.cos(a) * Math.cos(s.b) * s.r;
      const y = CENTER.y + Math.sin(s.b) * s.r;
      const z = CENTER.z + Math.sin(a) * Math.cos(s.b) * s.r;
      m.position.set(x, y, z);
      const pulse = (Math.sin(t * 2.5 + i) + 1) / 2;
      m.scale.setScalar((0.06 + pulse * 0.06) * THREE.MathUtils.clamp(lp * 3, 0, 1));
    });
  });
  return (
    <>
      {seeds.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial
            color="#FFB020"
            emissive="#FFB020"
            emissiveIntensity={3}
            toneMapped={false}
          />
        </mesh>
      ))}
    </>
  );
}

export default function LiveScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "live", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <Globe />
      <Markers />
    </group>
  );
}
