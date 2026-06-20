"use client";

import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { local, inBand } from "@/lib/scenes";
import { certifications } from "@/content/certifications";

export default function Certifications() {
  const progress = useApp((s) => s.progress);
  const gr = useApp((s) => s.lang) === "gr";
  const t = useT();
  const lp = local(progress, "certifications");
  const visible = inBand(progress, "certifications", 0.02);

  const i = Math.min(
    certifications.length - 1,
    Math.floor(lp * certifications.length)
  );
  const active = certifications[i];

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="grid w-full grid-cols-1 gap-8 px-5 md:grid-cols-2 md:px-10">
        <div className="self-center">
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("cert.scene")}
          </p>
          <h2 className="mt-3 max-w-md font-display text-3xl font-700 leading-[0.95] text-white md:text-5xl">
            {t("cert.title")}
          </h2>
          <p
            className="mt-7 font-mono text-6xl font-500 leading-none transition-colors duration-300"
            style={{ color: active.accent }}
          >
            {active.code}
          </p>
          <h3 className="mt-3 font-display text-2xl font-600 text-white">
            {gr ? active.nameGr : active.name}
          </h3>
          <p className="mt-3 max-w-md text-sm font-300 leading-relaxed text-titanium-300/80">
            {gr ? active.scopeGr : active.scope}
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-titanium-300/45">
            {active.issuer} · {active.validity}
          </p>
        </div>

        <ul className="hidden flex-col justify-center gap-1 md:flex">
          {certifications.map((c, idx) => {
            const on = idx === i;
            return (
              <li
                key={c.code}
                className="flex items-baseline gap-4 border-b border-white/5 py-3 transition-all duration-300"
                style={{ opacity: on ? 1 : 0.4, paddingLeft: on ? 12 : 0 }}
              >
                <span
                  className="font-mono text-sm"
                  style={{ color: on ? c.accent : "#5A626E" }}
                >
                  {c.code}
                </span>
                <span
                  className="font-display text-base font-500"
                  style={{ color: on ? "#fff" : "#8A93A0" }}
                >
                  {gr ? c.nameGr : c.name}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
