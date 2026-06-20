"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";
import { featuredProjects } from "@/content/projects";

/* Featured projects rise from a digital terrain as monoliths; the active
   one (cycled by scroll) lights up. */
function Monument({
  index,
  count,
  accent,
}: {
  index: number;
  count: number;
  accent: string;
}) {
  const shaft = useRef<THREE.Mesh>(null);
  const cap = useRef<THREE.Mesh>(null);
  const capMat = useRef<THREE.MeshStandardMaterial>(null);
  const x = (index - (count - 1) / 2) * 4;
  const z = -4;
  const fullH = 4 + (index % 3) * 1.6;

  useFrame(() => {
    const lp = local(useApp.getState().progress, "projects");
    const delay = (index / count) * 0.4;
    const t = THREE.MathUtils.clamp((lp - delay) / 0.4, 0, 1);
    const e = t * t * (3 - 2 * t);
    const h = fullH * e + 0.001;

    if (shaft.current) {
      shaft.current.position.set(x, h / 2, z);
      shaft.current.scale.set(1.8, h, 1.8);
    }
    const activeIndex = Math.min(count - 1, Math.floor(lp * count));
    const on = index === activeIndex;
    if (cap.current) {
      cap.current.position.set(x, h + 0.15, z);
      cap.current.scale.setScalar((on ? 1.9 : 1.4) * e + 0.001);
    }
    if (capMat.current) capMat.current.emissiveIntensity = (on ? 3.2 : 1) * e;
  });

  return (
    <group>
      <mesh ref={shaft}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#23272e" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh ref={cap}>
        <boxGeometry args={[1, 0.3, 1]} />
        <meshStandardMaterial
          ref={capMat}
          color={accent}
          emissive={accent}
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function Terrain() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
      <planeGeometry args={[60, 40]} />
      <meshStandardMaterial color="#0c0e11" roughness={1} metalness={0.1} />
    </mesh>
  );
}

export default function ProjectsScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "projects", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <Terrain />
      {featuredProjects.map((p, i) => (
        <Monument
          key={p.slug}
          index={i}
          count={featuredProjects.length}
          accent={p.accent}
        />
      ))}
    </group>
  );
}
