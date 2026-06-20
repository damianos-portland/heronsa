"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { team } from "@/content/team";

export default function People() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "people");
  const visible = inBand(progress, "people", 0.02);

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="w-full px-5 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
          {t("people.scene")}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-700 leading-tight text-white md:text-5xl">
          {t("people.title")}
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {team.map((m, idx) => {
            const reveal = lp * team.length > idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-concrete-900/70 p-4 transition-all duration-500"
                style={{
                  opacity: reveal ? 1 : 0.2,
                  transform: reveal ? "translateY(0)" : "translateY(14px)",
                }}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <span className="font-mono text-[11px] text-blueprint">
                    {m.name
                      ? m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")
                      : "·"}
                  </span>
                </div>
                <p className="font-display text-sm font-600 leading-tight text-white">
                  {m.name || t("people.leadership")}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase leading-tight tracking-widest text-titanium-300/55">
                  {gr ? m.roleGr : m.role}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-titanium-300/40">
          {t("people.footer")}
        </p>
      </div>
    </section>
  );
}
