"use client";

import { company } from "@/content/company";
import { useT } from "@/lib/i18n";
import LangSwitch from "@/components/ui/LangSwitch";

/** Fixed top brand bar + language switch. */
export default function Chrome() {
  const t = useT();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 md:px-10">
      <a
        href="/"
        className="pointer-events-auto font-display text-lg font-700 tracking-widest2 text-white"
      >
        {company.name}
        <span className="ml-1 align-super text-[10px] font-400 text-energy">S.A.</span>
      </a>
      <nav className="pointer-events-auto flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest text-titanium-300/80 md:gap-6">
        <a href="#company" className="hidden transition hover:text-white md:inline">{t("nav.company")}</a>
        <a href="#services" className="hidden transition hover:text-white md:inline">{t("nav.services")}</a>
        <a href="#projects" className="hidden transition hover:text-white md:inline">{t("nav.projects")}</a>
        <a
          href="#contact"
          className="hidden rounded-full border border-energy/60 px-4 py-1.5 text-energy transition hover:bg-energy hover:text-white md:inline"
        >
          {t("nav.cta")}
        </a>
        <LangSwitch />
      </nav>
    </header>
  );
}
