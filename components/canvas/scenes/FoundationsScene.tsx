"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";

const GROUND_Y = -8;
const GRID = 3; // 3x3 footings
const SPACE = 3.2;

const dummy = new THREE.Object3D();

/** Concrete footings that extrude up + steel columns that rise with scroll. */
function Structure() {
  const footings = useRef<THREE.InstancedMesh>(null);
  const columns = useRef<THREE.InstancedMesh>(null);
  const rebar = useRef<THREE.InstancedMesh>(null);

  const cells = useMemo(() => {
    const arr: { x: number; z: number; delay: number }[] = [];
    for (let i = 0; i < GRID; i++)
      for (let j = 0; j < GRID; j++) {
        const x = (i - (GRID - 1) / 2) * SPACE;
        const z = (j - (GRID - 1) / 2) * SPACE;
        arr.push({ x, z, delay: (Math.abs(x) + Math.abs(z)) * 0.06 });
      }
    return arr;
  }, []);

  useFrame(() => {
    const p = useApp.getState().progress;
    const lp = local(p, "foundations");

    cells.forEach((c, i) => {
      const t = THREE.MathUtils.clamp((lp - c.delay) / 0.5, 0, 1);
      const e = t * t * (3 - 2 * t);

      // footing
      const fh = 0.6 * e + 0.001;
      dummy.position.set(c.x, GROUND_Y + fh / 2, c.z);
      dummy.scale.set(1.6, fh, 1.6);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      footings.current?.setMatrixAt(i, dummy.matrix);

      // steel column rising on top of footing
      const colT = THREE.MathUtils.clamp((lp - c.delay - 0.18) / 0.5, 0, 1);
      const ce = colT * colT * (3 - 2 * colT);
      const ch = 5.5 * ce + 0.001;
      dummy.position.set(c.x, GROUND_Y + 0.6 + ch / 2, c.z);
      dummy.scale.set(0.32, ch, 0.32);
      dummy.updateMatrix();
      columns.current?.setMatrixAt(i, dummy.matrix);

      // rebar tuft (thin tall) appears before concrete
      const rh = 1.1 * e + 0.001;
      dummy.position.set(c.x, GROUND_Y + 0.6 + rh / 2, c.z);
      dummy.scale.set(0.05, rh, 0.05);
      dummy.updateMatrix();
      rebar.current?.setMatrixAt(i, dummy.matrix);
    });

    if (footings.current) footings.current.instanceMatrix.needsUpdate = true;
    if (columns.current) columns.current.instanceMatrix.needsUpdate = true;
    if (rebar.current) rebar.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={footings} args={[undefined, undefined, cells.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3a3f47" roughness={0.95} metalness={0.05} />
      </instancedMesh>

      <instancedMesh ref={columns} args={[undefined, undefined, cells.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#8A93A0" roughness={0.35} metalness={0.85} />
      </instancedMesh>

      <instancedMesh ref={rebar} args={[undefined, undefined, cells.length]}>
        <cylinderGeometry args={[0.5, 0.5, 1, 6]} />
        <meshStandardMaterial color="#FFB020" roughness={0.6} metalness={0.6} />
      </instancedMesh>
    </group>
  );
}

/* Excavation floor + a subtle ground plane for the foundations to sit in. */
function Excavation() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND_Y, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#14161A" roughness={1} metalness={0} />
    </mesh>
  );
}

export default function FoundationsScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "foundations", 0.08) > 0.01;
  });
  return (
    <group ref={group}>
      <Excavation />
      <Structure />
    </group>
  );
}
