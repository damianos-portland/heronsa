"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/ui/SiteHeader";
import RadialGauge from "@/components/ui/RadialGauge";
import { projects, inProgressProjects } from "@/content/projects";
import { liveKpis } from "@/lib/kpis";

function Clock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/Athens" })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono text-xs text-titanium-300/70" suppressHydrationWarning>
      {now} EET
    </span>
  );
}

export default function LiveCenter() {
  const kpis = liveKpis();
  const ordered = [...projects].sort((a, b) => {
    if (a.status !== b.status) return a.status === "in_progress" ? -1 : 1;
    return b.progress - a.progress;
  });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 md:px-10">
        {/* command bar */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-signal" />
              <span className="font-mono text-[11px] uppercase tracking-widest2 text-signal">
                Live
              </span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-700 text-white md:text-5xl">
              Construction Center
            </h1>
          </div>
          <Clock />
        </div>

        {/* KPI strip */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.key} className="bg-concrete-900/80 p-5">
              <p className="font-display text-4xl font-700 text-white">
                {k.value}
                <span className="text-energy">{k.suffix}</span>
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-titanium-300/60">
                {k.label}
              </p>
            </div>
          ))}
        </div>

        {/* in-progress callout */}
        <h2 className="mt-12 font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
          On site now · {inProgressProjects.length} active
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {inProgressProjects.map((p) => (
            <div
              key={p.slug}
              className="rounded-xl border border-white/10 bg-concrete-900/70 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="font-display text-lg font-600 leading-tight text-white transition hover:text-energy"
                  >
                    {p.title}
                  </Link>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-titanium-300/55">
                    {p.location} · ETA {p.eta}
                  </p>
                </div>
                <RadialGauge value={p.progress} color={p.accent} size={72} stroke={5} />
              </div>
              <div className="mt-5 space-y-2.5">
                {p.phases.map((ph) => (
                  <div key={ph.name}>
                    <div className="flex justify-between font-mono text-[10px] text-titanium-300/55">
                      <span className="uppercase tracking-widest">{ph.name}</span>
                      <span>{ph.progress}%</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${ph.progress}%`, background: p.accent }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* full register */}
        <h2 className="mt-14 font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
          Project register
        </h2>
        <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left">
            <thead className="bg-white/5 font-mono text-[10px] uppercase tracking-widest text-titanium-300/50">
              <tr>
                <th className="px-5 py-3">Project</th>
                <th className="hidden px-5 py-3 sm:table-cell">Category</th>
                <th className="hidden px-5 py-3 md:table-cell">Location</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {ordered.map((p) => {
                const live = p.status === "in_progress";
                return (
                  <tr key={p.slug} className="transition hover:bg-white/5">
                    <td className="px-5 py-3">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="font-display text-sm font-500 text-white transition hover:text-energy"
                      >
                        {p.title}
                      </Link>
                    </td>
                    <td className="hidden px-5 py-3 font-mono text-[11px] text-titanium-300/60 sm:table-cell">
                      {p.category}
                    </td>
                    <td className="hidden px-5 py-3 font-mono text-[11px] text-titanium-300/60 md:table-cell">
                      {p.location}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: live ? "#FFB020" : "#22C55E" }}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${live ? "animate-pulse" : ""}`}
                          style={{ background: live ? "#FFB020" : "#22C55E" }}
                        />
                        {live ? "Building" : "Done"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="ml-auto flex w-28 items-center gap-2">
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${p.progress}%`, background: p.accent }}
                          />
                        </div>
                        <span className="w-9 text-right font-mono text-[11px] text-titanium-300/70">
                          {p.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-titanium-300/40">
          ⚠ Demo data — wire to CMS so HERON updates completion % live.
        </p>
      </main>
    </>
  );
}
