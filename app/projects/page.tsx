import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/ui/SiteHeader";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected HERON S.A. projects — highways, fiber networks, resorts, industrial pipelines, schools and more across Greece and abroad.",
};

const sectorLabel: Record<string, string> = {
  public: "Public Works",
  private: "Private Works",
  industrial: "Industrial",
};

export default function ProjectsIndex() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-16 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
          Portfolio
        </p>
        <h1 className="mt-3 font-display text-4xl font-700 text-white md:text-6xl">
          Mega Projects
        </h1>
        <p className="mt-4 max-w-xl text-sm font-300 leading-relaxed text-titanium-300/80">
          Thirty years of public, private and industrial works. Each project is
          a digital twin — enter for specs, phases and engineering detail.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-concrete-900/60 p-6 transition hover:border-white/30"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-100 transition-transform"
                style={{ background: p.accent }}
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/60">
                  {sectorLabel[p.sector]}
                </span>
                <StatusDot status={p.status} progress={p.progress} />
              </div>
              <h2 className="mt-6 font-display text-xl font-600 leading-tight text-white">
                {p.title}
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-titanium-300/50">
                {p.category} · {p.location}
              </p>
              <p className="mt-4 line-clamp-2 text-sm font-300 text-titanium-300/70">
                {p.summary}
              </p>
              <span className="mt-6 inline-block font-mono text-[11px] uppercase tracking-widest text-energy">
                Enter →
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

function StatusDot({ status, progress }: { status: string; progress: number }) {
  const live = status === "in_progress";
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest"
      style={{ color: live ? "#FFB020" : "#22C55E" }}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${live ? "animate-pulse" : ""}`}
        style={{ background: live ? "#FFB020" : "#22C55E" }}
      />
      {live ? `${progress}%` : "Done"}
    </span>
  );
}
