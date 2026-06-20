"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";

/* Cinematic preloader — a blueprint that "completes" then lifts away. */
export default function Loader() {
  const t = useT();
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const DUR = 1900;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / DUR);
      const e = 1 - Math.pow(1 - k, 3);
      setPct(Math.round(e * 100));
      if (k < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setGone(true), 450);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void transition-all duration-700"
      style={{
        opacity: gone ? 0 : 1,
        transform: gone ? "translateY(-100%)" : "translateY(0)",
        pointerEvents: gone ? "none" : "auto",
      }}
    >
      <div className="font-display text-5xl font-700 tracking-widest2 text-white md:text-7xl">
        HERON
      </div>
      <div className="mt-8 h-[2px] w-56 overflow-hidden bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-energy to-blueprint"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-3 font-mono text-[10px] uppercase tracking-widest2 text-titanium-300/60">
        {t("loader.text")} · {String(pct).padStart(3, "0")}%
      </div>
    </div>
  );
}
