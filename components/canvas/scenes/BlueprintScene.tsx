"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useApp } from "@/lib/store";
import { envelope } from "@/lib/scenes";

/* Infinite blueprint grid shader — fades with distance, energy pulse sweeps. */
const gridVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const gridFrag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vWorld;
  uniform float uTime;
  uniform vec3 uGrid;
  uniform vec3 uEnergy;

  float gridLine(vec2 p, float scale, float w) {
    vec2 g = abs(fract(p * scale - 0.5) - 0.5) / fwidth(p * scale);
    float line = min(g.x, g.y);
    return 1.0 - min(line / w, 1.0);
  }

  void main() {
    vec2 p = vWorld.xz;
    float minor = gridLine(p, 1.0, 1.0) * 0.18;
    float major = gridLine(p, 0.2, 1.2) * 0.6;
    float g = clamp(minor + major, 0.0, 1.0);

    // radial distance fade — tighter so the floor reads as black negative space
    float d = length(p);
    float fade = smoothstep(24.0, 3.0, d);

    // energy pulse sweeping outward
    float pulse = smoothstep(0.05, 0.0, abs(fract(d * 0.06 - uTime * 0.12) - 0.5) - 0.47);

    vec3 col = mix(uGrid, uEnergy, pulse * 0.9);
    float a = g * fade + pulse * fade * 0.4;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
  }
`;

function Grid() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uGrid: { value: new THREE.Color("#2BD9FF") },
      uEnergy: { value: new THREE.Color("#1E66FF") },
    }),
    []
  );
  useFrame((_, dt) => {
    if (mat.current) mat.current.uniforms.uTime.value += dt;
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[120, 120, 1, 1]} />
      <shaderMaterial
        ref={mat}
        vertexShader={gridVert}
        fragmentShader={gridFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* Floating technical drawings drifting in parallax. */
function Drawings() {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        pos: [
          (Math.sin(i * 12.9) * 0.5 + Math.cos(i * 4.1) * 0.5) * 16,
          1 + (i % 5) * 1.6,
          (Math.cos(i * 7.3) * 0.5) * 18 - 6,
        ] as [number, number, number],
        rot: (i % 2 ? 1 : -1) * (0.1 + (i % 4) * 0.05),
        scale: 0.8 + (i % 3) * 0.5,
        speed: 0.05 + (i % 4) * 0.02,
      })),
    []
  );
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((c, i) => {
      c.position.y += Math.sin(t * items[i].speed + i) * 0.0015;
      c.rotation.z = items[i].rot + Math.sin(t * 0.1 + i) * 0.05;
    });
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} rotation={[0, 0, it.rot]} scale={it.scale}>
          <planeGeometry args={[2.4, 1.6]} />
          <meshBasicMaterial
            color="#2BD9FF"
            transparent
            opacity={0.06}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
          {/* frame outline */}
          <lineSegments>
            <edgesGeometry args={[new THREE.PlaneGeometry(2.4, 1.6)]} />
            <lineBasicMaterial color="#2BD9FF" transparent opacity={0.4} />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}

/* Self-drawing HERON landmark wireframe (a stylised tower). */
function Landmark() {
  const ref = useRef<THREE.LineSegments>(null);
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(2.2, 6, 2.2, 2, 6, 2);
    return new THREE.EdgesGeometry(g);
  }, []);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.12;
  });
  return (
    <lineSegments ref={ref} geometry={geo} position={[0, 3, -2]}>
      <lineBasicMaterial color="#2BD9FF" transparent opacity={0.5} />
    </lineSegments>
  );
}

export default function BlueprintScene() {
  const group = useRef<THREE.Group>(null);
  // Fade the whole blueprint as we dive into foundations.
  useFrame(() => {
    const p = useApp.getState().progress;
    if (group.current) group.current.visible = envelope(p, "blueprint", 0.06) > 0.01;
  });
  return (
    <group ref={group}>
      <Grid />
      <Drawings />
      <Landmark />
    </group>
  );
}
