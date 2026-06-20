"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { milestones } from "@/content/company";

export default function Company() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "company");
  const visible = inBand(progress, "company", 0.02);

  // active milestone tracks scroll through the timeline
  const activeIndex = Math.min(
    milestones.length - 1,
    Math.floor(lp * milestones.length)
  );
  const active = milestones[activeIndex];

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-end pb-[12vh] transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="w-full px-5 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
          {t("company.scene")}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-600 leading-tight text-white md:text-5xl">
          {t("company.title")}
        </h2>

        {/* active milestone copy */}
        <div className="mt-6 min-h-[64px] max-w-xl">
          <p className="font-display text-2xl font-700 text-energy md:text-3xl">
            {active.year} — {gr ? active.titleGr : active.title}
          </p>
          <p className="mt-1 text-sm font-300 text-titanium-300/85">
            {gr ? active.bodyGr : active.body}
          </p>
        </div>

        {/* timeline rail */}
        <div className="mt-8 flex items-center gap-2 md:gap-4">
          {milestones.map((m, i) => {
            const done = i <= activeIndex;
            return (
              <div key={m.year} className="flex flex-1 flex-col gap-2">
                <div className="h-[2px] w-full overflow-hidden bg-white/10">
                  <div
                    className="h-full bg-energy transition-all duration-500"
                    style={{ width: done ? "100%" : "0%" }}
                  />
                </div>
                <span
                  className="font-mono text-[10px] transition-colors md:text-xs"
                  style={{ color: done ? "#F4F6F8" : "rgba(184,190,199,0.4)" }}
                >
                  {m.year}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
