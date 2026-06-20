"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";
import { team } from "@/content/team";

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = THREE.MathUtils.clamp;

/* Floating duotone "portrait" frames — the human side of engineering.
   Silhouette placeholders until client photos arrive. */
function Portrait({
  index,
  count,
}: {
  index: number;
  count: number;
}) {
  const group = useRef<THREE.Group>(null);
  const col = index % 3;
  const row = Math.floor(index / 3);
  const x = (col - 1) * 3.2;
  const y = 4 + (row === 0 ? 0.9 : -1.3);
  const z = -4;

  useFrame((state) => {
    const lp = local(useApp.getState().progress, "people");
    const delay = (index / count) * 0.4;
    const e = smooth(clamp((lp - delay) / 0.45, 0, 1));
    if (group.current) {
      group.current.position.set(
        x,
        y + Math.sin(state.clock.elapsedTime * 0.6 + index) * 0.12,
        z
      );
      group.current.scale.setScalar(e + 0.001);
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[2.2, 2.8]} />
        <meshStandardMaterial color="#161a20" roughness={0.9} metalness={0.1} />
      </mesh>
      {/* silhouette head + shoulders */}
      <mesh position={[0, 0.35, 0.02]}>
        <circleGeometry args={[0.5, 24]} />
        <meshStandardMaterial color="#2a313b" roughness={1} />
      </mesh>
      <mesh position={[0, -0.7, 0.02]}>
        <planeGeometry args={[1.5, 1]} />
        <meshStandardMaterial color="#2a313b" roughness={1} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(2.2, 2.8)]} />
        <lineBasicMaterial color="#2BD9FF" transparent opacity={0.5} />
      </lineSegments>
    </group>
  );
}

export default function PeopleScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "people", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      {team.map((_, i) => (
        <Portrait key={i} index={i} count={team.length} />
      ))}
    </group>
  );
}
