import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/ui/SiteHeader";
import RadialGauge from "@/components/ui/RadialGauge";
import { projects, getProject } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const p = getProject(params.slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

export default function ProjectDetail({
  params,
}: {
  params: { slug: string };
}) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const live = p.status === "in_progress";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    locationCreated: { "@type": "Place", name: p.location },
    creator: { "@type": "Organization", name: "HERON Construction S.A." },
  };

  return (
    <>
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 py-20 md:px-10">
        <div
          className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ background: p.accent }}
        />
        <div className="relative mx-auto max-w-5xl">
          <Link
            href="/projects"
            className="font-mono text-[11px] uppercase tracking-widest text-titanium-300/60 transition hover:text-white"
          >
            ← All projects
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
            <span className="font-mono text-[11px] uppercase tracking-widest text-titanium-300/70">
              {p.category} · {p.location}
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
              style={{
                color: live ? "#FFB020" : "#22C55E",
                background: live ? "rgba(255,176,32,.1)" : "rgba(34,197,94,.1)",
              }}
            >
              {live ? `Building · ${p.progress}%` : "Completed"}
              {p.year ? ` · ${p.year}` : ""}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-700 leading-[0.95] text-white md:text-6xl">
            {p.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base font-300 leading-relaxed text-titanium-300/85">
            {p.summary}
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-5 py-14 md:px-10">
        {/* Specs */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 md:grid-cols-4">
          {p.specs.map((s) => (
            <div key={s.label} className="bg-concrete-900/80 p-5">
              <p className="font-mono text-[9px] uppercase tracking-widest text-titanium-300/50">
                {s.label}
              </p>
              <p className="mt-2 font-display text-lg font-600 text-white">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Construction phases + gauge */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-2xl font-600 text-white">
              Construction phases
            </h2>
            <div className="mt-6 space-y-5">
              {p.phases.map((ph) => (
                <div key={ph.name}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-titanium-300/80">
                      {ph.name}
                    </span>
                    <span className="font-mono text-xs text-titanium-300/60">
                      {ph.progress}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${ph.progress}%`, background: p.accent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-concrete-900/60 p-8">
            <RadialGauge value={p.progress} color={p.accent} size={120} stroke={8} label="Overall" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/60">
              {live ? `ETA ${p.eta}` : "Delivered"}
            </p>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-600 text-white">
            Engineering highlights
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {p.highlights.map((h) => (
              <li
                key={h}
                className="rounded-xl border border-white/10 bg-concrete-900/50 p-5 text-sm font-300 text-titanium-300/85"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Gallery + map placeholders (await client media) */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-white/15 bg-concrete-900/40"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/40">
                Photo / drone media
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between rounded-xl border border-white/10 bg-concrete-900/50 p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/50">
              Location
            </p>
            <p className="mt-1 font-display text-lg text-white">{p.location}</p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-titanium-300/40">
            Interactive map →
          </span>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/live"
            className="rounded-full border border-white/25 px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-white transition hover:border-white"
          >
            Live Construction Center →
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-white/25 px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-white transition hover:border-white"
          >
            More projects →
          </Link>
        </div>
      </main>
    </>
  );
}
