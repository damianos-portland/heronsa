"use client";

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.25} color="#9fb4c9" />
      {/* Key light — cool cinematic */}
      <directionalLight
        position={[6, 12, 8]}
        intensity={2.2}
        color="#dCe8ff"
      />
      {/* Energy fill from below (the "power" rising) */}
      <pointLight position={[0, -9, 4]} intensity={12} color="#1E66FF" distance={18} decay={2.2} />
      {/* Blueprint rim */}
      <pointLight position={[-8, 2, -6]} intensity={5} color="#2BD9FF" distance={22} decay={2.2} />
      <fog attach="fog" args={["#0A0B0D", 12, 32]} />
    </>
  );
}
