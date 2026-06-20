"use client";

import { useApp } from "@/lib/store";
import { useT, type DictKey } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { inProgressProjects } from "@/content/projects";
import { projectsGr } from "@/content/projects.gr";
import { liveKpis } from "@/lib/kpis";
import RadialGauge from "@/components/ui/RadialGauge";

export default function Live() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "live");
  const visible = inBand(progress, "live", 0.02);
  const kpis = liveKpis();

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="w-full px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-signal" />
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("live.scene")}
          </p>
        </div>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-700 leading-tight text-white md:text-5xl">
          {t("live.title")}
        </h2>

        {/* KPI strip */}
        <div
          className="mt-7 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/5 sm:grid-cols-4"
          style={{ opacity: lp > 0.2 ? 1 : 0, transition: "opacity .6s" }}
        >
          {kpis.map((k) => (
            <div key={k.key} className="bg-concrete-900/80 p-4">
              <p className="font-display text-3xl font-700 text-white">
                {k.value}
                <span className="text-energy">{k.suffix}</span>
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-titanium-300/60">
                {t(`kpi.${k.key}` as DictKey)}
              </p>
            </div>
          ))}
        </div>

        {/* active project cards with radial gauges */}
        <div className="mt-6 flex flex-wrap gap-4">
          {inProgressProjects.slice(0, 3).map((p) => (
            <div
              key={p.slug}
              className="flex items-center gap-4 rounded-lg border border-white/10 bg-concrete-900/70 p-4"
            >
              <RadialGauge value={p.progress} color={p.accent} size={70} stroke={5} />
              <div>
                <p className="font-display text-sm font-500 text-white">
                  {(gr && projectsGr[p.slug]?.title) || p.title}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/60">
                  {p.location} · {t("live.eta")} {p.eta}
                </p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="/live"
          className="pointer-events-auto mt-7 inline-flex items-center gap-2 rounded-full bg-energy px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-white transition hover:brightness-110"
        >
          {t("live.open")}
        </a>
      </div>
    </section>
  );
}
