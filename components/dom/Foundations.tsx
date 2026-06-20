"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { pillars } from "@/content/stats";

function useCountUp(target: number, active: boolean) {
  const [n, setN] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const dur = 1100;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setN(Math.round(target * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target]);
  return n;
}

function Pillar({
  p,
  active,
  gr,
}: {
  p: (typeof pillars)[number];
  active: boolean;
  gr: boolean;
}) {
  const n = useCountUp(p.value, active);
  return (
    <div
      className="flex-1 border-l border-white/10 pl-5 transition-all duration-700"
      style={{
        opacity: active ? 1 : 0.15,
        transform: active ? "translateY(0)" : "translateY(20px)",
      }}
    >
      <p className="mb-4 font-mono text-[10px] uppercase tracking-widest2 text-blueprint">
        {gr ? p.kickerGr : p.kicker}
      </p>
      <p className="font-display text-6xl font-700 text-white md:text-7xl">
        {n}
        <span className="text-energy">{p.suffix}</span>
      </p>
      <h3 className="mt-3 font-display text-lg font-500 text-titanium-100">
        {gr ? p.titleGr : p.title}
      </h3>
      <p className="mt-2 max-w-xs text-sm font-300 leading-relaxed text-titanium-300/80">
        {gr ? p.bodyGr : p.body}
      </p>
    </div>
  );
}

export default function Foundations() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "foundations");
  const active = lp > 0.4;
  const visible = inBand(progress, "foundations", 0.02);

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="w-full px-5 md:px-10">
        <div
          className="mb-12 transition-all duration-700"
          style={{ opacity: lp > 0.15 ? 1 : 0 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("foundations.scene")}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-600 leading-tight text-white md:text-6xl">
            {t("foundations.title")}
          </h2>
        </div>
        <div className="flex flex-col gap-10 md:flex-row md:gap-6">
          {pillars.map((p) => (
            <Pillar key={p.id} p={p} active={active} gr={gr} />
          ))}
        </div>
      </div>
    </section>
  );
}
