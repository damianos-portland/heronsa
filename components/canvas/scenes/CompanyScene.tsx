"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { local, envelope } from "@/lib/scenes";
import { milestones } from "@/content/company";

const dummy = new THREE.Object3D();
const color = new THREE.Color();
const BASE = new THREE.Color(0.18, 0.2, 0.24);
const ENERGY = new THREE.Color("#1E66FF");

/* A digital city that rises from the ground as the timeline advances. */
function City() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const COUNT = 60;

  const blocks = useMemo(() => {
    const arr: {
      x: number;
      z: number;
      w: number;
      d: number;
      h: number;
      delay: number;
    }[] = [];
    let seed = 7;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < COUNT; i++) {
      const x = (rnd() - 0.5) * 30;
      const z = -2 - rnd() * 22;
      const w = 0.8 + rnd() * 1.8;
      const d = 0.8 + rnd() * 1.8;
      const h = 1.5 + rnd() * 9;
      const dist = Math.abs(x) / 16 + (-z) / 24;
      arr.push({ x, z, w, d, h, delay: dist * 0.5 });
    }
    return arr;
  }, []);

  useFrame(() => {
    const lp = local(useApp.getState().progress, "company");
    blocks.forEach((b, i) => {
      const t = THREE.MathUtils.clamp((lp - b.delay) / 0.5, 0, 1);
      const e = t * t * (3 - 2 * t);
      const h = b.h * e + 0.001;
      dummy.position.set(b.x, h / 2, b.z);
      dummy.scale.set(b.w, h, b.d);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(i, dummy.matrix);
      // taller, more "complete" buildings glow faintly toward the energy hue
      color.copy(BASE).lerp(ENERGY, e * 0.18 * (b.h / 10));
      mesh.current?.setColorAt(i, color);
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
      if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.55} metalness={0.5} />
    </instancedMesh>
  );
}

/* Six landmark towers = the company milestones (1991 -> 2016), rising in
   sequence with glowing energy caps. */
function Landmarks() {
  const caps = useRef<THREE.InstancedMesh>(null);
  const shafts = useRef<THREE.InstancedMesh>(null);
  const N = milestones.length;

  useFrame(() => {
    const lp = local(useApp.getState().progress, "company");
    milestones.forEach((m, i) => {
      const x = (i - (N - 1) / 2) * 4.2;
      const z = -5;
      const delay = (i / N) * 0.55;
      const t = THREE.MathUtils.clamp((lp - delay) / 0.4, 0, 1);
      const e = t * t * (3 - 2 * t);
      const full = 13 * m.height;
      const h = full * e + 0.001;

      dummy.position.set(x, h / 2, z);
      dummy.scale.set(1.4, h, 1.4);
      dummy.updateMatrix();
      shafts.current?.setMatrixAt(i, dummy.matrix);

      // glowing cap sits on top
      dummy.position.set(x, h + 0.2, z);
      dummy.scale.set(1.5 * e, 0.4 * e + 0.001, 1.5 * e);
      dummy.updateMatrix();
      caps.current?.setMatrixAt(i, dummy.matrix);
    });
    if (shafts.current) shafts.current.instanceMatrix.needsUpdate = true;
    if (caps.current) caps.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={shafts} args={[undefined, undefined, N]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#2a2f37" roughness={0.3} metalness={0.85} />
      </instancedMesh>
      <instancedMesh ref={caps} args={[undefined, undefined, N]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#1E66FF"
          emissive="#1E66FF"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -8]}>
      <planeGeometry args={[80, 60]} />
      <meshStandardMaterial color="#0d0f12" roughness={1} />
    </mesh>
  );
}

export default function CompanyScene() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "company", 0.05) > 0.01;
  });
  return (
    <group ref={group}>
      <Ground />
      <City />
      <Landmarks />
    </group>
  );
}
