"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/dom/Hero";
import Foundations from "@/components/dom/Foundations";
import Company from "@/components/dom/Company";
import Services from "@/components/dom/Services";
import Projects from "@/components/dom/Projects";
import PublicWorks from "@/components/dom/PublicWorks";
import PrivateWorks from "@/components/dom/PrivateWorks";
import Live from "@/components/dom/Live";
import Certifications from "@/components/dom/Certifications";
import People from "@/components/dom/People";
import Contact from "@/components/dom/Contact";
import Chrome from "@/components/ui/Chrome";
import ConstructionGauge from "@/components/ui/ConstructionGauge";
import Loader from "@/components/ui/Loader";
import CustomCursor from "@/components/ui/CustomCursor";
import SoundToggle from "@/components/ui/SoundToggle";

// WebGL is client-only and must not block first paint / SSR.
const CanvasRoot = dynamic(() => import("@/components/canvas/CanvasRoot"), {
  ssr: false,
});

export default function Experience() {
  return (
    <SmoothScroll>
      <Loader />
      <CustomCursor />
      <CanvasRoot />

      <Chrome />
      <ConstructionGauge />
      <SoundToggle />

      {/* DOM content overlays (fixed, scroll-progress driven) */}
      <Hero />
      <Foundations />
      <Company />
      <Services />
      <Projects />
      <PublicWorks />
      <PrivateWorks />
      <Live />
      <Certifications />
      <People />
      <Contact />

      {/* Scroll track — each block is one chapter of scroll distance; the
          bands in lib/scenes.ts map across this total height. */}
      <main className="relative z-0">
        <div className="h-[100vh]" aria-hidden />

        <section className="h-[140vh]" aria-hidden />

        <section id="company" className="h-[180vh] px-5 pt-[14vh] md:px-10">
          <h2 className="sr-only">The Company — 30+ years of engineering excellence</h2>
          <p className="sr-only">
            Founded in 1991 by Giorgos Charalambopoulos, HERON Construction S.A.
            grew through ELXI (2005), APOLLONIOS (2006), HERON Ltd (2007) and
            HERON S.A. (2016), delivering public, private and industrial works
            across Greece and abroad.
          </p>
        </section>

        <section id="services" className="h-[200vh] px-5 md:px-10">
          <h2 className="sr-only">Services</h2>
          <ul className="sr-only">
            <li>Road construction and highway fiber-optic networks</li>
            <li>Industrial facilities, factories and pipelines</li>
            <li>Buildings — hotels, residential and commercial</li>
            <li>Electromechanical installations and traffic management</li>
            <li>Hydraulics, irrigation and sewerage networks</li>
            <li>Green and environmental projects</li>
            <li>Renewable energy and Zero Energy Home systems</li>
            <li>Project management for large developments and ports</li>
          </ul>
        </section>

        <section id="projects" className="h-[160vh] px-5 md:px-10">
          <h2 className="sr-only">Mega projects</h2>
          <p className="sr-only">
            Ionia Odos, E65 Central Greece Motorway, Costa Navarino (TEMES),
            oil pipeline network in Ghana, Asteras Vouliagmenis and public
            school buildings.
          </p>
        </section>

        <section id="public-works" className="h-[170vh] px-5 md:px-10">
          <h2 className="sr-only">Public works</h2>
          <p className="sr-only">
            Highways and motorway fiber networks (Ionia Odos, E65), bridges,
            hydraulics and irrigation, public school buildings — the public
            infrastructure HERON builds across Greece.
          </p>
        </section>

        <section id="private-works" className="h-[160vh] px-5 md:px-10">
          <h2 className="sr-only">Private works</h2>
          <p className="sr-only">
            Hotels and resorts (Costa Navarino, Asteras Vouliagmenis),
            residential developments, commercial centers and industrial
            facilities (Andravida production unit, Ghana pipeline).
          </p>
        </section>

        <section id="live" className="h-[170vh] px-5 md:px-10">
          <h2 className="sr-only">Live construction center</h2>
          <p className="sr-only">
            Real-time view of HERON projects under construction with completion
            status, locations and timelines.
          </p>
        </section>

        <section id="certifications" className="h-[150vh] px-5 md:px-10">
          <h2 className="sr-only">Certifications</h2>
          <p className="sr-only">
            HERON holds ISO 9001 (Quality), ISO 14001 (Environmental), ISO 45001
            (Health &amp; Safety) and ISO 39001 (Road Traffic Safety) management
            certifications.
          </p>
        </section>

        <section id="people" className="h-[130vh] px-5 md:px-10">
          <h2 className="sr-only">The people</h2>
          <p className="sr-only">
            HERON&apos;s leadership, engineers, project managers and technicians —
            one team since 1991, founded by Giorgos Charalambopoulos.
          </p>
        </section>

        <section id="contact" className="h-[120vh] px-5 md:px-10">
          <h2 className="sr-only">Contact HERON</h2>
          <p className="sr-only">
            Request a quote, submit a project, apply for a job or schedule a
            meeting. HQ: Gravias 17, Agia Paraskevi 153 42, Athens. Tel 210 68 52
            631. Email info@heronsa.gr.
          </p>
        </section>

        <div className="h-[30vh]" aria-hidden />
      </main>
    </SmoothScroll>
  );
}
