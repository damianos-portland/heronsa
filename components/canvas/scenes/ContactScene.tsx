"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";

const CENTER = new THREE.Vector3(0, 1.5, -2);

/* The journey bookend: a calm "command core" beacon descends and pulses —
   the blueprint coming full circle. */
function CommandCore() {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const lp = local(useApp.getState().progress, "contact");
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y = t * 0.25;
      outer.current.rotation.x = t * 0.12;
      outer.current.scale.setScalar(0.8 + lp * 0.4);
    }
    if (inner.current) {
      const pulse = (Math.sin(t * 1.6) + 1) / 2;
      inner.current.scale.setScalar(0.3 + pulse * 0.08 + lp * 0.2);
    }
  });
  return (
    <group position={CENTER.toArray()}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.6, 0]} />
        <meshBasicMaterial color="#2BD9FF" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#0A0B0D"
          emissive="#1E66FF"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* Rising energy particles around the core. */
function Particles() {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const N = 120;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = CENTER.x + (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = Math.random() * 8;
      pos[i * 3 + 2] = CENTER.z + (Math.random() - 0.5) * 10;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useFrame((_, dt) => {
    const arr = geo.attributes.position.array as Float32Array;
    for (let i = 1; i < arr.length; i += 3) {
      arr[i] += dt * 0.4;
      if (arr[i] > 8) arr[i] = 0;
    }
    geo.attributes.position.needsUpdate = true;
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#2BD9FF" size={0.04} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

export default function ContactScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "contact", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <CommandCore />
      <Particles />
    </group>
  );
}
