"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { privateProjects } from "@/content/projects";
import { projectsGr } from "@/content/projects.gr";

const TAGS = {
  en: ["Hotels", "Residential", "Commercial", "Industrial"],
  gr: ["Ξενοδοχεία", "Κατοικίες", "Εμπορικά", "Βιομηχανικά"],
};

export default function PrivateWorks() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "privateWorks");
  const visible = inBand(progress, "privateWorks", 0.02);

  const i = Math.min(
    privateProjects.length - 1,
    Math.floor(lp * privateProjects.length)
  );
  const active = privateProjects[i];

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="grid w-full grid-cols-1 gap-8 px-5 md:grid-cols-2 md:px-10">
        <div className="self-center">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("private.scene")}
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-700 leading-[0.95] text-white md:text-5xl">
            {t("private.title")}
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
        </div>

        {active && (
          <div className="self-center md:justify-self-end">
            <div className="max-w-sm rounded-xl border border-white/10 bg-concrete-900/70 p-6 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full" style={{ background: active.accent }} />
                <span className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/60">
                  {active.category} · {active.location}
                </span>
              </div>
              <p className="mt-3 font-display text-2xl font-700 text-white">
                {(gr && projectsGr[active.slug]?.title) || active.title}
              </p>
              <p className="mt-2 text-sm font-300 leading-relaxed text-titanium-300/75">
                {(gr && projectsGr[active.slug]?.summary) || active.summary}
              </p>
              <a
                href={`/projects/${active.slug}`}
                className="pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full border border-energy/60 px-5 py-2 font-mono text-[11px] uppercase tracking-widest text-energy transition hover:bg-energy hover:text-white"
              >
                {t("projects.enter")}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
