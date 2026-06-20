"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { services } from "@/content/services";

export default function Services() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "services");
  const visible = inBand(progress, "services", 0.02);

  const activeIndex = Math.min(
    services.length - 1,
    Math.floor(lp * services.length)
  );
  const active = services[activeIndex];

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="grid w-full grid-cols-1 gap-10 px-5 md:grid-cols-2 md:px-10">
        {/* left: active service detail */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("services.scene")}
          </p>
          <p
            className="mt-6 font-mono text-7xl font-500 leading-none transition-colors duration-300"
            style={{ color: active.accent }}
          >
            {active.num}
          </p>
          <h2 className="mt-4 font-display text-4xl font-700 text-white md:text-6xl">
            {gr ? active.titleGr : active.title}
          </h2>
          <p className="mt-3 max-w-md font-display text-lg font-300 text-titanium-300">
            {gr ? active.taglineGr : active.tagline}
          </p>
          <p className="mt-4 max-w-md text-sm font-300 leading-relaxed text-titanium-300/75">
            {gr ? active.bodyGr : active.body}
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-titanium-300/60">
            <span style={{ color: active.accent }}>◆</span> {active.flagship}
          </p>
        </div>

        {/* right: the 8-world index */}
        <ul className="hidden flex-col justify-center gap-1 md:flex">
          {services.map((s, i) => {
            const on = i === activeIndex;
            return (
              <li
                key={s.id}
                className="flex items-baseline gap-4 border-b border-white/5 py-2 transition-all duration-300"
                style={{ opacity: on ? 1 : 0.4, paddingLeft: on ? 12 : 0 }}
              >
                <span
                  className="font-mono text-xs"
                  style={{ color: on ? s.accent : "#5A626E" }}
                >
                  {s.num}
                </span>
                <span
                  className="font-display text-lg font-500"
                  style={{ color: on ? "#fff" : "#8A93A0" }}
                >
                  {gr ? s.titleGr : s.title}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
