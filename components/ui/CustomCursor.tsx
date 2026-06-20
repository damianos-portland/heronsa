"use client";

import { useEffect, useRef, useState } from "react";

/* Blueprint crosshair cursor that grows over interactive elements. */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
    else return;

    const pos = { x: -100, y: -100 };
    const rg = { x: -100, y: -100 };
    let raf = 0;

    const move = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const el = e.target as HTMLElement;
      const interactive = !!el.closest("a,button,input,textarea,[role=button]");
      if (ring.current)
        ring.current.style.setProperty("--s", interactive ? "2.2" : "1");
    };
    window.addEventListener("mousemove", move);

    const loop = () => {
      rg.x += (pos.x - rg.x) * 0.18;
      rg.y += (pos.y - rg.y) * 0.18;
      if (dot.current)
        dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      if (ring.current)
        ring.current.style.transform = `translate(${rg.x}px, ${rg.y}px) translate(-50%,-50%) scale(var(--s,1))`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.body.style.cursor = "";
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-energy"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-blueprint/60 transition-[border-color] duration-200"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
