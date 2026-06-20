"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { featuredProjects } from "@/content/projects";
import { projectsGr } from "@/content/projects.gr";

export default function Projects() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "projects");
  const visible = inBand(progress, "projects", 0.02);
  const title = (slug: string, en: string) => (gr && projectsGr[slug]?.title) || en;

  const activeIndex = Math.min(
    featuredProjects.length - 1,
    Math.floor(lp * featuredProjects.length)
  );
  const active = featuredProjects[activeIndex];

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="grid w-full grid-cols-1 gap-8 px-5 md:grid-cols-2 md:px-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("projects.scene")}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: active.accent }}
            />
            <span className="font-mono text-[11px] uppercase tracking-widest text-titanium-300/70">
              {active.category} · {active.location}
            </span>
            <StatusBadge status={active.status} progress={active.progress} />
          </div>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-700 leading-[0.95] text-white md:text-6xl">
            {title(active.slug, active.title)}
          </h2>
          <p className="mt-4 max-w-md text-sm font-300 leading-relaxed text-titanium-300/80">
            {(gr && projectsGr[active.slug]?.summary) || active.summary}
          </p>
          <a
            href={`/projects/${active.slug}`}
            className="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full border border-energy/60 px-5 py-2 font-mono text-[11px] uppercase tracking-widest text-energy transition hover:bg-energy hover:text-white"
          >
            {t("projects.enter")}
          </a>
        </div>

        <ul className="hidden flex-col justify-center gap-1 md:flex">
          {featuredProjects.map((p, i) => {
            const on = i === activeIndex;
            return (
              <li
                key={p.slug}
                className="flex items-baseline gap-4 border-b border-white/5 py-2 transition-all duration-300"
                style={{ opacity: on ? 1 : 0.4, paddingLeft: on ? 12 : 0 }}
              >
                <span className="font-mono text-xs" style={{ color: on ? p.accent : "#5A626E" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="font-display text-lg font-500"
                  style={{ color: on ? "#fff" : "#8A93A0" }}
                >
                  {title(p.slug, p.title)}
                </span>
              </li>
            );
          })}
          <li className="pt-3">
            <a
              href="/projects"
              className="pointer-events-auto font-mono text-[11px] uppercase tracking-widest text-titanium-300/60 transition hover:text-white"
            >
              {t("projects.viewAll")}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

function StatusBadge({ status, progress }: { status: string; progress: number }) {
  const live = status === "in_progress";
  const t = useT();
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
      style={{
        color: live ? "#FFB020" : "#22C55E",
        background: live ? "rgba(255,176,32,0.1)" : "rgba(34,197,94,0.1)",
      }}
    >
      {live ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" /> : null}
      {live ? `${t("status.building")} · ${progress}%` : t("status.completed")}
    </span>
  );
}
