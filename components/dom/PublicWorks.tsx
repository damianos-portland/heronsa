"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { publicProjects } from "@/content/projects";
import { projectsGr } from "@/content/projects.gr";

const TAGS = {
  en: ["Highways", "Fiber Networks", "Bridges", "Hydraulics", "Schools"],
  gr: ["Αυτοκινητόδρομοι", "Δίκτυα Οπτικών Ινών", "Γέφυρες", "Υδραυλικά", "Σχολεία"],
};

export default function PublicWorks() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "publicWorks");
  const visible = inBand(progress, "publicWorks", 0.02);

  const i = Math.min(publicProjects.length - 1, Math.floor(lp * publicProjects.length));
  const active = publicProjects[i];

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-end pb-[12vh] transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="w-full px-5 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
          {t("public.scene")}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-700 leading-[0.95] text-white md:text-5xl">
          {t("public.title")}
        </h2>

        <div className="mt-5 flex flex-wrap gap-2">
          {(gr ? TAGS.gr : TAGS.en).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-titanium-300/70"
            >
              {tag}
            </span>
          ))}
        </div>

        {active && (
          <div className="mt-7 max-w-lg rounded-xl border border-white/10 bg-concrete-900/70 p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full" style={{ background: active.accent }} />
              <span className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/60">
                {active.category} · {active.location}
              </span>
            </div>
            <p className="mt-3 font-display text-xl font-600 text-white">
              {(gr && projectsGr[active.slug]?.title) || active.title}
            </p>
            <p className="mt-2 text-sm font-300 text-titanium-300/75">
              {(gr && projectsGr[active.slug]?.summary) || active.summary}
            </p>
            <a
              href={`/projects/${active.slug}`}
              className="pointer-events-auto mt-4 inline-block font-mono text-[11px] uppercase tracking-widest text-energy transition hover:text-white"
            >
              {t("projects.enter")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
