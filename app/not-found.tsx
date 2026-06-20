import Link from "next/link";

export const metadata = { title: "Page under construction · 404" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-6xl font-700 text-white md:text-8xl">
        Still under
        <br />
        construction.
      </h1>
      <p className="mt-5 max-w-md font-300 text-titanium-300/75">
        This part of the site hasn&apos;t been built yet. Even we can&apos;t
        finish everything at once.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-energy px-7 py-3 font-mono text-xs uppercase tracking-widest text-white transition hover:brightness-110"
      >
        ← Back to the blueprint
      </Link>
    </main>
  );
}
