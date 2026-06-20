"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";

const SCENES = [
  { id: "Blueprint", at: 0 },
  { id: "Foundations", at: 0.05 },
  { id: "The Company", at: 0.13 },
  { id: "Services", at: 0.23 },
  { id: "Mega Projects", at: 0.34 },
  { id: "Public Works", at: 0.45 },
  { id: "Private Works", at: 0.55 },
  { id: "Live Center", at: 0.65 },
  { id: "Certifications", at: 0.76 },
  { id: "The People", at: 0.85 },
  { id: "Contact", at: 0.93 },
];

export default function ConstructionGauge() {
  const progress = useApp((s) => s.progress);
  const [label, setLabel] = useState("Blueprint");

  useEffect(() => {
    let cur = SCENES[0].id;
    for (const s of SCENES) if (progress >= s.at) cur = s.id;
    setLabel(cur);
  }, [progress]);

  return (
    <div className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
      <span className="font-mono text-[10px] uppercase tracking-widest2 text-titanium-300/70">
        {label}
      </span>
      <div className="relative h-48 w-[3px] overflow-hidden rounded-full bg-white/10">
        <div
          className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-energy to-blueprint transition-[height] duration-150"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <span className="font-mono text-[10px] text-energy">
        {String(Math.round(progress * 100)).padStart(2, "0")}%
      </span>
    </div>
  );
}
