"use client";

import { motion } from "framer-motion";
import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";

export default function Hero() {
  const progress = useApp((s) => s.progress);
  const t = useT();
  const opacity = Math.max(0, 1 - progress / 0.18);

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-center text-center"
      style={{ opacity, visibility: opacity <= 0.001 ? "hidden" : "visible" }}
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mb-6 font-mono text-[11px] uppercase tracking-widest2 text-blueprint"
      >
        {t("hero.kicker")}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="font-display text-[20vw] font-700 leading-[0.82] tracking-tight text-white md:text-[14vw]"
      >
        HERON
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.9 }}
        className="mt-4 max-w-xl px-6 font-display text-lg font-300 text-titanium-300 md:text-2xl"
      >
        {t("hero.tagline")}{" "}
        <span className="text-white">{t("hero.since")}</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-titanium-300/70">
          {t("hero.scroll")}
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-energy"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
