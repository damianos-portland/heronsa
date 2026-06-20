"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";
import { certifications } from "@/content/certifications";

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = THREE.MathUtils.clamp;
const CENTER = new THREE.Vector3(0, 4, -4);
const R = 4.2;

/* Holographic ISO certificate slabs orbiting in a dark vault. */
function Slab({
  index,
  count,
  accent,
}: {
  index: number;
  count: number;
  accent: string;
}) {
  const group = useRef<THREE.Group>(null);
  const a0 = (index / count) * Math.PI * 2;

  useFrame((state) => {
    const lp = local(useApp.getState().progress, "certifications");
    const a = a0 + state.clock.elapsedTime * 0.18;
    const x = CENTER.x + Math.cos(a) * R;
    const z = CENTER.z + Math.sin(a) * R;
    const delay = (index / count) * 0.4;
    const e = smooth(clamp((lp - delay) / 0.45, 0, 1));
    if (group.current) {
      group.current.position.set(x, CENTER.y + Math.sin(a * 1.5) * 0.4, z);
      group.current.rotation.y = -a + Math.PI / 2;
      group.current.scale.setScalar(e + 0.001);
    }
  });

  return (
    <group ref={group}>
      {/* glass panel */}
      <mesh>
        <boxGeometry args={[2.2, 3, 0.08]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.5}
          transparent
          opacity={0.22}
          metalness={0.6}
          roughness={0.15}
          toneMapped={false}
        />
      </mesh>
      {/* glowing frame */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2.2, 3, 0.08)]} />
        <lineBasicMaterial color={accent} transparent opacity={0.9} toneMapped={false} />
      </lineSegments>
      {/* inner seal ring */}
      <mesh position={[0, 0, 0.06]}>
        <torusGeometry args={[0.6, 0.04, 8, 32]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  );
}

function VaultCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.1;
  });
  return (
    <mesh ref={ref} position={CENTER.toArray()}>
      <icosahedronGeometry args={[1.4, 0]} />
      <meshBasicMaterial color="#2BD9FF" wireframe transparent opacity={0.12} />
    </mesh>
  );
}

export default function CertificationsScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "certifications", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <VaultCore />
      {certifications.map((c, i) => (
        <Slab key={c.code} index={i} count={certifications.length} accent={c.accent} />
      ))}
    </group>
  );
}
