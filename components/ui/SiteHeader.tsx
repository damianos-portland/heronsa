import Link from "next/link";
import { company } from "@/content/company";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-void/80 px-5 py-4 backdrop-blur md:px-10">
      <Link href="/" className="font-display text-lg font-700 tracking-widest2 text-white">
        {company.name}
        <span className="ml-1 align-super text-[10px] font-400 text-energy">S.A.</span>
      </Link>
      <nav className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-titanium-300/80">
        <Link href="/projects" className="transition hover:text-white">Projects</Link>
        <Link href="/live" className="transition hover:text-white">Live</Link>
        <Link href="/" className="transition hover:text-white">← Journey</Link>
      </nav>
    </header>
  );
}
