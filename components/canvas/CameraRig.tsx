"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";

// Keyframes: { at: progress, pos: [x,y,z], look: [x,y,z] }
// The dolly travels from hovering over the blueprint grid, then dives
// underground into the foundations.
const KEYS = [
  { at: 0.0, pos: [0, 3.2, 14], look: [0, 0.5, 0] }, // Blueprint
  { at: 0.09, pos: [0, -3.5, 9], look: [0, -7, 0] }, // Foundations (dive)
  { at: 0.15, pos: [0, 2, 21], look: [0, 2, -4] }, // emerge from the pit
  { at: 0.18, pos: [0, 7, 25], look: [0, 4, -4] }, // Company (skyline)
  { at: 0.29, pos: [0, 5, 18], look: [0, 5, -2] }, // Services Universe
  { at: 0.4, pos: [0, 2.5, 17], look: [0, 1.5, -3] }, // Mega Projects (terrain)
  { at: 0.5, pos: [0, 10, 19], look: [0, 0, -6] }, // Public Works (map view)
  { at: 0.6, pos: [0, 5, 23], look: [0, 5, -4] }, // Private Works (skyline)
  { at: 0.71, pos: [0, 6, 16], look: [0, 3, -4] }, // Live Center (globe)
  { at: 0.8, pos: [0, 4, 15], look: [0, 4, -4] }, // Certifications (vault)
  { at: 0.89, pos: [0, 4, 14], look: [0, 4, -3] }, // The People
  { at: 0.96, pos: [0, 2.5, 12], look: [0, 1, -2] }, // Contact (command core)
  { at: 1.0, pos: [1.5, 2.5, 12], look: [0, 0.8, 0] },
] as const;

const tmpPos = new THREE.Vector3();
const tmpLook = new THREE.Vector3();
const aPos = new THREE.Vector3();
const bPos = new THREE.Vector3();
const aLook = new THREE.Vector3();
const bLook = new THREE.Vector3();

function sample(p: number) {
  let i = 0;
  while (i < KEYS.length - 1 && p > KEYS[i + 1].at) i++;
  const a = KEYS[i];
  const b = KEYS[Math.min(i + 1, KEYS.length - 1)];
  const span = b.at - a.at || 1;
  const t = THREE.MathUtils.clamp((p - a.at) / span, 0, 1);
  const e = t * t * (3 - 2 * t); // smoothstep
  aPos.set(a.pos[0], a.pos[1], a.pos[2]);
  bPos.set(b.pos[0], b.pos[1], b.pos[2]);
  aLook.set(a.look[0], a.look[1], a.look[2]);
  bLook.set(b.look[0], b.look[1], b.look[2]);
  tmpPos.lerpVectors(aPos, bPos, e);
  tmpLook.lerpVectors(aLook, bLook, e);
}

export default function CameraRig() {
  const { camera } = useThree();

  useFrame(() => {
    const p = useApp.getState().progress;
    sample(p);
    camera.position.lerp(tmpPos, 0.08);
    camera.lookAt(tmpLook);
  });

  return null;
}
