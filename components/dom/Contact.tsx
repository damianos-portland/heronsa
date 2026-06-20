"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { inBand } from "@/lib/scenes";
import { company } from "@/content/company";

const TABS = [
  { id: "quote", key: "contact.tab.quote" },
  { id: "general", key: "contact.tab.general" },
  { id: "project", key: "contact.tab.project" },
  { id: "job", key: "contact.tab.job" },
  { id: "meeting", key: "contact.tab.meeting" },
] as const;

type TabId = (typeof TABS)[number]["id"];
type State = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  const progress = useApp((s) => s.progress);
  const t = useT();
  const visible = inBand(progress, "contact", 0.03);

  const [tab, setTab] = useState<TabId>("quote");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      kind: tab,
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      company: fd.get("company"),
      message: fd.get("message"),
    };
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed");
      setState("ok");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex items-center transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <div className="grid w-full grid-cols-1 items-center gap-8 px-5 md:grid-cols-[1fr_1.1fr] md:px-10">
        {/* left: invitation + HQ */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-blueprint">
            {t("contact.scene")}
          </p>
          <h2 className="mt-3 font-display text-4xl font-700 leading-[0.95] text-white md:text-6xl">
            {t("contact.title1")}
            <br />
            <span className="text-energy">{t("contact.title2")}</span>
          </h2>
          <div className="mt-7 space-y-1.5 font-mono text-[11px] uppercase tracking-widest text-titanium-300/70">
            <p>{company.hq.address}</p>
            <p>
              <a className="pointer-events-auto transition hover:text-white" href={`tel:${company.hq.phones[0].replace(/\s/g, "")}`}>
                {company.hq.phones[0]}
              </a>{" "}
              · {company.hq.phones[1]}
            </p>
            <p>
              <a className="pointer-events-auto text-energy transition hover:text-white" href={`mailto:${company.hq.email}`}>
                {company.hq.email}
              </a>
            </p>
          </div>
        </div>

        {/* right: command console */}
        <div className="pointer-events-auto rounded-2xl border border-white/10 bg-concrete-900/80 p-5 backdrop-blur md:p-7">
          <div className="mb-5 flex flex-wrap gap-1.5">
            {TABS.map((tb) => (
              <button
                key={tb.id}
                onClick={() => {
                  setTab(tb.id);
                  setState("idle");
                }}
                className="rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition"
                style={{
                  background: tab === tb.id ? "#1E66FF" : "rgba(255,255,255,0.05)",
                  color: tab === tb.id ? "#fff" : "rgba(184,190,199,0.7)",
                }}
              >
                {t(tb.key)}
              </button>
            ))}
          </div>

          {state === "ok" ? (
            <div className="py-10 text-center">
              <p className="font-display text-2xl font-600 text-success">{t("form.sent")}</p>
              <p className="mt-2 text-sm font-300 text-titanium-300/75">
                {t("form.sentBody")}
              </p>
              <button
                onClick={() => setState("idle")}
                className="mt-5 font-mono text-[11px] uppercase tracking-widest text-energy transition hover:text-white"
              >
                {t("form.again")}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field name="name" label={t("form.name")} required />
              <Field name="email" label={t("form.email")} type="email" required />
              <Field name="phone" label={t("form.phone")} />
              <Field name="company" label={t("form.company")} />
              <div className="sm:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-titanium-300/55">
                  {tab === "job"
                    ? t("form.message.job")
                    : tab === "meeting"
                    ? t("form.message.meeting")
                    : t("form.message")}
                </label>
                <textarea
                  name="message"
                  rows={3}
                  required
                  className="w-full resize-none rounded-lg border border-white/10 bg-void/60 px-3 py-2 text-sm text-white outline-none transition focus:border-energy"
                />
              </div>
              {state === "error" && (
                <p className="sm:col-span-2 font-mono text-[11px] text-signal">{error}</p>
              )}
              <button
                type="submit"
                disabled={state === "sending"}
                className="sm:col-span-2 mt-1 rounded-full bg-energy px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-white transition hover:brightness-110 disabled:opacity-60"
              >
                {state === "sending"
                  ? t("form.sending")
                  : t(TABS.find((tb) => tb.id === tab)!.key)}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-titanium-300/55">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-white/10 bg-void/60 px-3 py-2 text-sm text-white outline-none transition focus:border-energy"
      />
    </div>
  );
}
