"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useApp } from "@/lib/store";

/**
 * Drives the whole journey: Lenis inertial scroll -> normalized global
 * progress (0..1) in the store, which the camera rig & scenes read.
 * Respects prefers-reduced-motion (disables smoothing + immersive WebGL).
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const setProgress = useApp((s) => s.setProgress);
  const setImmersive = useApp((s) => s.setImmersive);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setImmersive(false);

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: !reduce,
      lerp: 0.09,
    });

    let raf = 0;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(Math.min(1, Math.max(0, p)));
    };

    lenis.on("scroll", onScroll);
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [setProgress, setImmersive]);

  return <>{children}</>;
}
