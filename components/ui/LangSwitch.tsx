"use client";

import { useEffect } from "react";
import { useApp, type Lang } from "@/lib/store";

export default function LangSwitch() {
  const lang = useApp((s) => s.lang);
  const setLang = useApp((s) => s.setLang);

  // hydrate stored preference after mount (avoids SSR mismatch)
  useEffect(() => {
    const saved = localStorage.getItem("heron-lang") as Lang | null;
    if (saved && saved !== lang) setLang(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function choose(l: Lang) {
    setLang(l);
    localStorage.setItem("heron-lang", l);
    document.documentElement.lang = l === "gr" ? "el" : "en";
  }

  return (
    <div className="pointer-events-auto flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest">
      {(["gr", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => choose(l)}
          className="px-1.5 py-0.5 transition"
          style={{ color: lang === l ? "#1E66FF" : "rgba(184,190,199,0.5)" }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
