"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { PerformanceMonitor, AdaptiveDpr } from "@react-three/drei";
import { useState } from "react";
import CameraRig from "./CameraRig";
import Lighting from "./Lighting";
import PostFX from "./PostFX";
import BlueprintScene from "./scenes/BlueprintScene";
import FoundationsScene from "./scenes/FoundationsScene";
import CompanyScene from "./scenes/CompanyScene";
import ServicesScene from "./scenes/ServicesScene";
import ProjectsScene from "./scenes/ProjectsScene";
import PublicWorksScene from "./scenes/PublicWorksScene";
import PrivateWorksScene from "./scenes/PrivateWorksScene";
import LiveScene from "./scenes/LiveScene";
import CertificationsScene from "./scenes/CertificationsScene";
import PeopleScene from "./scenes/PeopleScene";
import ContactScene from "./scenes/ContactScene";

/**
 * One persistent canvas for the entire journey. Scenes self-manage
 * visibility from the global scroll progress in the store.
 */
export default function CanvasRoot() {
  const [degraded, setDegraded] = useState(false);

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 2]}
        camera={{ position: [0, 3.2, 14], fov: 42, near: 0.1, far: 200 }}
      >
        <color attach="background" args={["#0A0B0D"]} />
        <PerformanceMonitor
          onDecline={() => setDegraded(true)}
          onIncline={() => setDegraded(false)}
        />
        <AdaptiveDpr pixelated />
        <CameraRig />
        <Lighting />
        <Suspense fallback={null}>
          <BlueprintScene />
          <FoundationsScene />
          <CompanyScene />
          <ServicesScene />
          <ProjectsScene />
          <PublicWorksScene />
          <PrivateWorksScene />
          <LiveScene />
          <CertificationsScene />
          <PeopleScene />
          <ContactScene />
        </Suspense>
        {!degraded && <PostFX />}
      </Canvas>
    </div>
  );
}
