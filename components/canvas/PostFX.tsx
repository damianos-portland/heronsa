"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

export default function PostFX() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.55}
        luminanceThreshold={0.62}
        luminanceSmoothing={0.2}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.18} darkness={0.95} />
    </EffectComposer>
  );
}
