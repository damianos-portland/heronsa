# HERON S.A. — "BUILDING THE FUTURE"
### Master Blueprint · Creative Direction · Technical Architecture
*A cinematic, scroll-driven interactive experience engineered to become the benchmark for construction & infrastructure websites in Europe.*

> **Project codename:** `heron-future`
> **Target awards:** Awwwards Site of the Year · FWA · CSS Design Awards
> **Document status:** v1.0 — Master pitch + production blueprint
> **Build target in this session:** Full Next.js + R3F + GSAP scaffold with Scene 01 (Blueprint) & Scene 02 (Foundations) live.

---

## 0. SOURCE-OF-TRUTH: AUTHENTIC COMPANY DATA

All copy below is extracted from the live site (`heronsa.gr`) and verified. **Items marked ⚠ require client confirmation.**

### Identity
- **Legal entity:** HERON CONSTRUCTION COMPANY S.A. (ΗΡΩΝ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ Α.Ε.)
- **Sector:** Construction · Infrastructure · Energy
- **Positioning:** *"A modern and dynamic company, active in the sectors of construction and energy."*
- **Founder:** Giorgos Charalambopoulos (Γιώργος Χαραλαμπόπουλος)

### Real history (corrected — NOT "1981")
| Year | Milestone |
|------|-----------|
| **1991** | Giorgos Charalambopoulos enters the field, directing major civil-engineering projects |
| **2004** | Shift into private projects; specialization in **composite / metal structures** |
| **2005** | **ELXI Construction** founded (building works) |
| **2006** | **APOLLONIOS Construction** founded (international works) |
| **2007** | **HERON Construction Company Ltd** established |
| **2016** | **HERON Construction Company S.A.** founded as its continuation |

> Headline becomes **"Building The Future Since 1991"** (30+ years — true and defensible).

### Services / capability matrix
- Study, design & construction of **private and public** works
- Building construction (houses → apartment blocks → hotels → settlements → sports facilities → commercial → industrial)
- **Metal / composite structures** (signature competence)
- Road construction & highways
- Electrical–mechanical (E/M) projects
- Hydraulics, irrigation, sewerage
- Environmental / green projects
- Tunnels & harbors / marine works
- Renovation works
- **Project management** (e.g. Athens Mall, port works)
- **Renewable energy** — full RES suite

### Renewable energy (distinct profit center)
Geothermal · Photovoltaic · Solar thermal · Under-floor heating · Fan-coil units (FCU) · **Zero Energy Home** systems.
Sectors served: residential · hotels · commercial/offices · industrial · pools · livestock/poultry · greenhouses · fish farming.
Differentiator: *"one of the few companies to successfully deploy sophisticated «Zero Energy Home» systems."*

### Flagship projects (real, scraped)
**Public / Infrastructure**
- **Ionia Odos** (highway) — fiber-optic networks
- **E65 Central Greece Motorway** — fiber-optic networks
- **Nea Odos, Olympia Odos, Aegean Odos, Arachova** — fiber-optic networks
- **PATHE** — traffic management system
- Parking stations · School building (Andros) · Hospital (Sparta) ⚠
- Electricity networks · Irrigation networks · Sewerage projects

**Private**
- **Costa Navarino (TEMES)** — infrastructure networks
- **Asteras Vouliagmenis** — infrastructure
- Pierre Fund building (Chania) · Multi-story parking (Chania)
- Maisonettes (Pikermi) · Buildings (Neos Kosmos, Chilonos, Agios Stefanos, Lykovrysi)
- Renovations (Chania Tax Office, Preveza, Penteli)
- School building (Corinth)

**Industrial**
- **Oil pipeline network — Ghana** (international flagship)
- Production unit (Andravida) · Kyrka building

### Certifications ⚠ (confirm registry numbers)
- **ISO 9001** — Quality Management
- **ISO 14001** — Environmental Management
- **ISO 45001** — Occupational Health & Safety
- **ISO 39001** — Road Traffic Safety Management (strong differentiator for a road builder)
- Greek contractor class / **πτυχίο** (MEEP) — confirm current class & categories

### Contact
- **HQ:** Gravias 17, Agia Paraskevi 153 42, Athens
- **Tel:** 210 68 52 631 · 210 68 52 632
- **Email:** info@heronsa.gr

> ⚠ **Leadership/management names, employee count, equipment fleet, exact contractor class, ISO certificate numbers, and high-res project media** are NOT on the current site. These are the only true content gaps — collect during onboarding. The architecture below has first-class slots for all of them.

---

## 1. UX STRATEGY

### 1.1 The core insight
Construction websites in Greece (and 95% of Europe) are **PDF brochures in a browser**: a logo, a stock hero, a grid of project thumbnails, a contact form. They communicate *"we exist."* They do not communicate **power, scale, or engineering mastery.**

HERON's actual product is **the ability to make things rise out of the ground.** The website's single job is to let a visitor **feel that capability in their body** before they read a single project name.

> **The thesis:** *Don't show buildings. Build one, live, under the user's scroll.*

### 1.2 Audience & jobs-to-be-done
| Persona | What they need | What converts them |
|---|---|---|
| **Public-sector / tender evaluator** | Proof of scale, certifications, completed public works, financial credibility | Live Construction Center + Certifications Vault + verifiable project specs |
| **Private developer / hotel owner** | Aesthetic confidence, on-time/on-budget proof, RES capability | Mega Projects cinematic + Zero Energy Home story |
| **Industrial client** | Heavy-engineering credibility (pipelines, factories, metal structures) | Ghana pipeline + Andravida + exploded engineering views |
| **Talent (engineers)** | Ambition, culture, growth | Careers Portal + The People scene |
| **Journalist / partner** | Quick credible facts | Fast-path skip-to-facts, press kit, structured data |

### 1.3 Two-speed experience (the key UX decision)
A 11-scene WebGL journey is breathtaking but can trap a tender evaluator who needs the cert number *now*. We solve this with **dual navigation**:

1. **Cinematic mode (default):** the continuous scroll journey.
2. **Index mode (always one tap away):** a persistent "blueprint index" (⊞ icon, top-right) that overlays a fast architectural sitemap — jump to any scene/fact instantly. Think Apple's product nav meets a CAD layer panel.

Every scene is also a **real URL** (`/foundations`, `/projects/ionia-odos`) so the journey is deep-linkable, shareable, and SEO-indexable. Scroll position ↔ route are synced.

### 1.4 Guiding principles
1. **Every scroll tick builds something.** Motion is never decorative; it always represents construction/assembly.
2. **Earn the WebGL.** Heavy 3D only where it adds meaning. Text/data scenes stay crisp DOM for accessibility & SEO.
3. **Performance is a feature of luxury.** 60fps or it's not premium. Aggressive LOD, instancing, and a graceful 2D fallback.
4. **Respect intent & body.** `prefers-reduced-motion` → a beautiful static/parallax version. Skip-to-content always present.
5. **Bilingual by architecture** (GR default, EN). Not an afterthought.

---

## 2. CREATIVE DIRECTION

### 2.1 The feeling
> *Tesla Energy's confidence × Foster+Partners' precision × SpaceX's mission-control gravity × Apple's restraint.*

Cold, exact, monumental — then warm at the human moments (The People, Contact). Cinematic lighting on photoreal concrete, brushed steel, titanium and glass against near-black.

### 2.2 Art direction pillars
- **Industrial Luxury:** matte black, raw concrete texture, a single electric-blue "energy" accent that behaves like power flowing through the structure.
- **Architectural Precision:** everything aligns to a visible/implied grid. Blueprint cyan hairlines. Engineering callouts, dimension lines, leader lines.
- **Material honesty:** PBR concrete, steel, glass — no plastic, no gloss-for-gloss's-sake.

### 2.3 Color system
```
--void           #0A0B0D   /* near-black base / sky underground */
--concrete-900   #14161A
--concrete-700   #21252B
--steel-500      #5A626E   /* mid structure */
--titanium-300   #B8BEC7
--white          #F4F6F8   /* primary text */
--blueprint      #2BD9FF   /* blueprint hairlines (cool cyan) */
--energy         #1E66FF   /* electric blue — power / CTA / progress */
--signal-amber   #FFB020   /* live status / "in progress" only */
--success-green  #22C55E   /* completed / RES */
```
Electric blue = **energy & action** (CTAs, progress bars, power lines). Cyan = **information & blueprint** (grids, specs, schematics). Amber appears *only* on live construction status. This semantic discipline is what separates award sites from "lots of glow."

### 2.4 Typography
- **Display / headlines:** a wide, technical grotesk — **Suisse Int'l / Neue Haas Grotesk Display** feel (license) or free stand-ins **Archivo Expanded** + **Space Grotesk**.
- **Engineering data / mono:** **JetBrains Mono** / **Space Mono** for specs, coordinates, percentages, dimension labels.
- **Greek:** must use a typeface with first-class Greek glyphs — **Archivo**, **Inter**, and **Space Grotesk** all ship Greek; verify weights.
- Big numbers (30+, completion %, km of road) are a **design element**, set in display weight with mono unit suffixes.

### 2.5 Motion language
- **Easing:** mostly `expo.out` / custom cubic — heavy objects that settle with mass, never bouncy.
- **Assembly grammar:** parts fly in along construction vectors (vertical for buildings, horizontal "paving" for roads, radial for networks) and lock with a subtle dust/spark micro-particle.
- **Camera:** a single continuous dolly path through 3D space; scroll = position on a spline. No hard cuts — only travel.

---

## 3. INFORMATION ARCHITECTURE

```
/                         Scene 01  The Blueprint (hero)
/foundations              Scene 02  Foundations (why HERON: 30+ yrs, excellence, reliability)
/company                  Scene 03  The Company (history timeline as rising city)
   /company/profile
   /company/vision
   /company/quality
/services                 Scene 04  Services Universe (8 worlds)
   /services/road-construction
   /services/industrial
   /services/buildings           (hotels / commercial / residential grouped)
   /services/electromechanical
   /services/hydraulics
   /services/green
   /services/energy              (RES + Zero Energy Home)
   /services/project-management
/projects                 Scene 05  Mega Projects (cinematic portfolio)
   /projects/[slug]              Digital-twin project detail
/public-works             Scene 06  Public Works (roads/bridges/networks + map)
/private-works            Scene 07  Private Works (hotels/industrial/residential/commercial)
/live                     Scene 08  Live Construction Center (mission-control dashboard)
/certifications           Scene 09  Certifications Vault (holographic ISO)
/people                   Scene 10  The People (leadership & culture)
/contact                  Scene 11  Contact Portal (quote / inquiry / meeting)
/careers                  Careers Portal (sub-experience of Scene 10/11)
/press                    Press kit / fact sheet (fast path)
```

**Cross-cutting components:** persistent Blueprint Index (⊞), progress "construction gauge" (shows how much of the journey/building is complete), language switch (GR/EN), skip-to-content, command-K search over projects.

---

## 4. SCENE-BY-SCENE BREAKDOWN

Each scene specifies: **narrative · 3D · motion · DOM/content · data · performance note.**

### SCENE 01 — THE BLUEPRINT  `/`
- **Narrative:** Visitor opens inside a living architectural drawing. HERON name resolves out of blueprint lines.
- **3D:** Infinite ground grid (custom shader, fades with distance). Floating 2D technical drawings (instanced planes) drift in parallax depth. A faint wireframe of HERON's logo / a landmark structure self-draws via animated `lineDashOffset`.
- **Motion:** Title masks up; sub-headline "Building The Future Since 1991"; a pulsing "Scroll to begin construction" with a descending chevron. Grid lines flow toward a vanishing point to invite downward scroll.
- **DOM/content:** `<h1>HERON</h1>`, tagline, scroll cue. Real, SEO-critical text in DOM, not canvas.
- **Performance:** Shader grid is ~nothing; drawings are instanced. This is the LCP scene — hero text must paint < 1.2s, WebGL hydrates after.

### SCENE 02 — FOUNDATIONS  `/foundations`
- **Narrative:** Camera dives **below grade**. Foundations, pile caps, rebar cages and steel frames assemble. The "why HERON" pillars surface as load-bearing elements.
- **3D:** Excavation reveal; concrete footings extrude upward; rebar (instanced cylinders) weaves in; a steel moment-frame bolts together.
- **Motion:** Three stat pillars rise like columns: **30+ Years**, **Engineering Excellence**, **Reliability** — each a concrete column with an engraved mono label and an animated count-up.
- **Data:** stats from `company.ts`.
- **Performance:** Reuse one rebar geometry via `InstancedMesh`; bake ambient occlusion into textures.

### SCENE 03 — THE COMPANY  `/company`
- **Narrative:** A digital city rises from the timeline. Each milestone (1991 → 2016) becomes an architectural landmark that grows taller as the company grows.
- **3D:** Procedural city blocks extrude in sync with scroll; the "tallest tower" = today. Milestone markers float as holographic plaques.
- **Motion:** Horizontal-into-depth timeline; selecting a year flies the camera to that landmark and reveals profile/vision/quality copy.
- **Content:** Profile, Vision & Strategy, Quality Management (real copy). The 6-step history table.
- **Data:** `milestones[]`.

### SCENE 04 — SERVICES UNIVERSE  `/services`
- **Narrative:** The city fragments into **8 distinct worlds**, each a service.
- **The 8 worlds (unique env + palette accent within the system):**
  1. **Road Construction** — endless self-paving highway, lane lines drawing, km counter (Ionia/E65 hero).
  2. **Industrial** — factory + pipeline lattice (Ghana, Andravida).
  3. **Buildings** (Hotels/Commercial/Residential) — towers + maisonettes assembling.
  4. **Electromechanical (E/M)** — glowing conduit/wiring + plant rooms.
  5. **Hydraulics & Networks** — irrigation/sewerage flow simulation.
  6. **Green / Environmental** — terrain reclaiming, planting.
  7. **Energy / RES** — sun path, PV arrays tilting, geothermal loop, **Zero Energy Home** hero.
  8. **Project Management** — orchestration view (Athens Mall, ports) — Gantt-as-skyline.
- **Motion:** A radial "service selector" (orbit ring). Hover = world preview; click = dive in. Each world is a lazy-loaded chunk.
- **Performance:** Only the active world's heavy assets load; others are poster + low-poly.

### SCENE 05 — MEGA PROJECTS  `/projects` + `/projects/[slug]`
- **Narrative:** The portfolio. Projects rise from digital terrain; the user can **enter** any one (digital twin).
- **3D:** A terrain field with project "monuments." Click → camera flies in → project detail overlays.
- **Project detail (digital twin) shows:** hero media/video, photos, specs (area, value, duration, location, category), **construction phases timeline**, engineering details, map pin, status.
- **Data:** `projects[]` (schema §7). Each has phases, specs, gallery, geo.
- **Performance:** Detail media lazy-loads; 3D twin optional per project (flag `hasModel`).

### SCENE 06 — PUBLIC WORKS  `/public-works`
- **Narrative:** Roads pave themselves, bridges assemble, fiber/utility networks spread across a stylized map of Greece.
- **3D:** A dark relief map of Greece; on scroll, **animated network lines** trace real routes (Ionia, E65, Nea/Olympia/Aegean Odos, PATHE). Bridges self-assemble at nodes.
- **Motion:** Timeline + interactive map; click a route → its projects.
- **Data:** `projects` filtered `sector=public`, with `geoPath` polylines.

### SCENE 07 — PRIVATE WORKS  `/private-works`
- **Narrative:** Luxury hotels, industrial facilities, residential & commercial centers, each with its own cinematic vignette.
- **3D:** Category vignettes (Costa Navarino resort glow, Asteras Vouliagmenis, residential maisonettes, commercial).
- **Data:** `projects` filtered `sector=private`.

### SCENE 08 — LIVE CONSTRUCTION CENTER  `/live`  ★ signature
- **Narrative:** Mission control. Real-time-feeling dashboard of projects in progress.
- **UI (DOM-first, data-viz):** grid of live project cards — **completion %** radial gauges, status (amber), location, type, start→ETA timeline, mini-map. A "global" KPI strip: active projects, total km under construction, total m² in progress, workforce on site.
- **3D accent:** a slowly rotating w+ holographic globe/Greece map with pulsing active sites.
- **Data:** `projects` where `status=in_progress`; `progress`, `eta`. CMS-editable so HERON updates % live → feels alive.
- **Why it wins:** No Greek construction site has this. It's the single most pitchable feature for tenders ("look how you'd showcase your active portfolio").

### SCENE 09 — CERTIFICATIONS VAULT  `/certifications`
- **Narrative:** A digital vault. ISO certs are **floating holographic objects** the user can rotate/inspect.
- **3D:** Glass/holographic cert slabs (ISO 9001/14001/45001/39001) orbiting in a dark vault; click → flips, shows scope, issuer, validity, downloadable PDF.
- **Data:** `certifications[]`.

### SCENE 10 — THE PEOPLE  `/people`
- **Narrative:** The human side. Leadership, management, engineers, culture.
- **3D/Motion:** Animated portraits (duotone → color on hover), parallax. Interactive bios as cards/drawer.
- **Data:** `team[]` (⚠ needs client photos/names). Graceful "silhouette" placeholder until provided.

### SCENE 11 — CONTACT PORTAL  `/contact` (+ `/careers`)
- **Narrative:** The city is complete; a command center descends. Visitor acts.
- **UI:** Tabbed command console — **Request a Quote · General Inquiry · Submit a Project · Apply for a Job · Schedule a Meeting.** Map, HQ details, phones, email. Calendar embed for meetings.
- **Data:** form → `inquiries` table + email/webhook. Careers pulls `jobs[]`.

---

## 5. THREE.JS / R3F ARCHITECTURE

### 5.1 Stack
- **Next.js 14 (App Router) + TypeScript**
- **React Three Fiber** + **@react-three/drei** + **@react-three/postprocessing**
- **GSAP + ScrollTrigger** (timeline orchestration) — the spine of the scroll story
- **Lenis** (smooth/inertial scroll, drives ScrollTrigger)
- **Framer Motion** (DOM micro-interactions, page/overlay transitions)
- **Zustand** (cross-component state: active scene, scroll progress, reduced-motion, language, index-open)
- **Tailwind CSS** + CSS variables for the design tokens
- **next/dynamic** for per-scene WebGL code-splitting

### 5.2 The single-canvas model
One persistent `<Canvas>` lives at the app root (never unmounts → no WebGL context thrash). Scenes are **R3F components mounted/unmounted by scroll progress**, sharing:
- one **camera on a CatmullRom spline** (`useScroll` progress → `curve.getPointAt(t)`),
- one global light rig (key/fill + environment),
- a shared **postprocessing stack** (bloom on `--energy` emissives, SSAO-lite, vignette, subtle film grain, chromatic aberration on transitions only).

```
<ReducedMotionGate>
  <Lenis>
    <ScrollProgressProvider>           // GSAP ScrollTrigger ↔ Zustand
      <Canvas>                          // ONE canvas, fixed, full-viewport
        <CameraRig />                   // spline dolly driven by progress
        <Lighting /> <Environment />
        <Suspense>
          <SceneSwitcher progress=...>  // mounts only near-visible scenes
            <BlueprintScene/> <FoundationsScene/> ... <ContactScene/>
          </SceneSwitcher>
        </Suspense>
        <PostFX/>
      </Canvas>
      <DomLayer/>                        // scrollable HTML: text, data, forms (a11y+SEO)
      <BlueprintIndex/> <ConstructionGauge/> <LangSwitch/>
    </ScrollProgressProvider>
  </Lenis>
</ReducedMotionGate>
```

### 5.3 Performance budget & techniques
- **Geometry:** `InstancedMesh` for rebar, city blocks, PV panels, particles. Merge static geo (`BufferGeometryUtils`).
- **Draw calls target:** < 150 active per scene.
- **Textures:** KTX2/Basis compressed, ≤ 2K, mipmapped; bake AO/lighting where static.
- **Models:** Draco/Meshopt-compressed glTF; `<Detailed>` LOD; load on scene approach via `useGLTF.preload` windowing.
- **Frame guard:** `@react-three/drei` `<PerformanceMonitor>` → drop DPR (max 2 → 1), disable bloom/SSAO, reduce particle count when fps dips.
- **Mobile:** lower DPR cap, simplified shaders, fewer scenes use raw WebGL (more poster + parallax); never load desktop models on mobile.
- **Hydration:** SSR the DOM/SEO content; canvas mounts client-only after first paint (no blocking LCP).

### 5.4 Accessibility / fallback
- `prefers-reduced-motion` or low-power → **`<StaticExperience>`**: same content & layout, hero stills + CSS parallax, no canvas. Fully usable, still beautiful.
- All meaning lives in DOM; canvas is `aria-hidden`. Keyboard nav + focus order follow scene order.

---

## 6. ANIMATION SYSTEM

### 6.1 Orchestration model
- **One master GSAP timeline** scrubbed by Lenis scroll. Sub-timelines per scene are added with positional labels (`scene01`, `scene02`…). Camera spline `t`, scene opacities, and DOM reveals all read the same normalized `progress` (0–1) from Zustand → perfect sync between WebGL and HTML.
- **ScrollTrigger** pins hero beats; `snap` to scene anchors for that "chapter" feel without trapping the user.

### 6.2 Reusable motion primitives (`/lib/motion`)
- `assembleIn(target, vector)` — parts converge along a construction vector + micro-dust burst.
- `drawLine(path)` — blueprint/route self-draw via dash offset.
- `countUp(el, to, unit)` — engineering counters (years, km, %, m²).
- `extrude(mesh, height)` — buildings/foundations growing.
- `maskReveal(text)` — clip-path headline reveals.
- `flyCameraTo(point, lookAt)` — project/landmark dives.

### 6.3 The "construction gauge"
A persistent thin progress rail (right edge) styled like a survey staff / level rod: fills in `--energy` as you scroll, labeled with current scene. Doubles as scrubber (drag to travel). Reinforces "you are building this."

---

## 7. DATABASE SCHEMA

> Headless CMS for content + a small relational/edge DB for dynamic bits (inquiries, live progress). Below in Prisma-style for clarity; maps 1:1 to Sanity schema (§8).

```prisma
model Project {
  id            String   @id @default(cuid())
  slug          String   @unique
  title         String
  titleEn       String
  sector        Sector              // PUBLIC | PRIVATE | INDUSTRIAL
  category      Category            // ROAD | BUILDING | HOTEL | RESIDENTIAL |
                                    // COMMERCIAL | INDUSTRIAL | EM | HYDRAULICS |
                                    // GREEN | ENERGY | MARINE | PM
  status        Status              // COMPLETED | IN_PROGRESS | UPCOMING
  progress      Int      @default(0) // 0–100 (drives Live Center)
  summary       String
  summaryEn     String
  description   String   @db.Text
  client        String?
  location      String
  geo           Json?               // { lat, lng } and/or geoPath polyline
  areaSqm       Int?
  valueEur      BigInt?
  startDate     DateTime?
  endDate       DateTime?
  eta           DateTime?
  highlights    String[]
  specs         Json                // [{label,value,unit}]
  phases        Phase[]
  gallery       Media[]
  heroMedia     Media?   @relation("hero", fields:[heroMediaId], references:[id])
  heroMediaId   String?
  modelUrl      String?             // glTF for digital twin (optional)
  hasModel      Boolean  @default(false)
  featured      Boolean  @default(false)
  order         Int      @default(0)
  seo           Json
}

model Phase    { id String @id @default(cuid()) projectId String project Project @relation(fields:[projectId],references:[id]) name String nameEn String startDate DateTime? endDate DateTime? progress Int order Int }
model Media    { id String @id @default(cuid()) url String type MediaType alt String altEn String width Int? height Int? blurData String? order Int }
model Service  { id String @id @default(cuid()) slug String @unique title String titleEn String tagline String body String @db.Text accent String icon String worldConfig Json order Int projects Project[] }
model Certification { id String @id @default(cuid()) code String /*ISO 9001*/ name String nameEn String scope String issuer String validFrom DateTime validTo DateTime? pdfUrl String order Int }
model Milestone { id String @id @default(cuid()) year Int title String titleEn String body String height Float order Int } // height = landmark scale in Scene 03
model TeamMember { id String @id @default(cuid()) name String role String roleEn String bio String @db.Text photoUrl String? linkedin String? order Int }
model Job      { id String @id @default(cuid()) slug String @unique title String department String location String type String /*full/part*/ body String @db.Text active Boolean postedAt DateTime }
model Inquiry  { id String @id @default(cuid()) kind InquiryKind /*QUOTE|GENERAL|PROJECT|JOB|MEETING*/ name String email String phone String? company String? message String @db.Text meta Json createdAt DateTime @default(now()) status String @default("new") }
model Stat     { id String @id @default(cuid()) key String @unique /*years,projects,km,sqm,workers*/ label String labelEn String value Int suffix String order Int } // homepage/foundations counters
```

---

## 8. CMS ARCHITECTURE

- **Recommended:** **Sanity** (free tier generous; real-time; great DX; Greek/EN via field-level i18n; portable text for rich bodies; image pipeline with blurhash/LQIP; live preview). Alternative: **Payload CMS** (self-host, owns its DB) if HERON wants everything on their infra.
- **Why Sanity for a pitch:** GROQ queries map cleanly to the schema; the **Live Construction Center** updates the instant HERON drags a `progress` slider — that "it's alive" demo wins the room.
- **Content model:** mirrors §7 (project, service, certification, milestone, teamMember, job, stat, siteSettings, navigation).
- **Localization:** every user-facing string is `{ gr, en }`; default GR.
- **Media pipeline:** Sanity asset CDN → `next/image` (or `@sanity/image-url`) with responsive srcset, AVIF/WebP, blur placeholders.
- **ISR:** Next.js `revalidate` + Sanity webhook → instant rebuild of changed routes.

---

## 9. ADMIN DASHBOARD

Two layers:
1. **Sanity Studio** (`/studio`) — content editing for non-technical staff: drag-to-reorder projects, set live `progress %`, upload media, edit certs/team/jobs, toggle featured. Greek UI labels.
2. **Ops mini-dashboard** (`/admin`, auth-gated) — beyond CMS:
   - **Inquiries inbox** (quote/job/meeting) with status pipeline + CSV export + email notify.
   - **Live Center control** — quick `progress` sliders across all in-progress projects (the demo centerpiece).
   - **Analytics** — Plausible/GA4 funnel: scene depth reached, project opens, CTA clicks, form completions.
   - **SEO health** — missing alt/meta flags.
   - Auth: NextAuth (email magic link / Google), role-gated.

---

## 10. FOLDER STRUCTURE

```
heron-future/
├─ docs/MASTER-BLUEPRINT.md
├─ app/
│  ├─ layout.tsx                # fonts, providers, <Canvas> root shell
│  ├─ page.tsx                  # Scene 01 entry (drives the journey)
│  ├─ (journey)/                # scene routes share the canvas
│  │  ├─ foundations/page.tsx
│  │  ├─ company/…  services/…  projects/[slug]/…
│  │  ├─ public-works/  private-works/  live/  certifications/  people/  contact/
│  ├─ careers/  press/  studio/[[...index]]/  admin/
│  └─ api/  (inquiry, revalidate, og)
├─ components/
│  ├─ canvas/                   # R3F: CameraRig, Lighting, PostFX, SceneSwitcher
│  │  └─ scenes/                # BlueprintScene, FoundationsScene, … (1 per scene)
│  ├─ dom/                      # DOM overlays: Hero, StatPillars, ProjectCard,
│  │                           #   LiveDashboard, CertVault, ContactConsole …
│  ├─ ui/                       # buttons, BlueprintIndex, ConstructionGauge, LangSwitch
│  └─ shaders/                  # grid.glsl, blueprint.glsl, dust, hologram
├─ lib/
│  ├─ motion/                   # gsap primitives (assembleIn, drawLine, countUp…)
│  ├─ three/                    # spline, instancing, loaders, perf
│  ├─ sanity/                   # client, queries (GROQ), image url
│  ├─ store.ts                  # zustand
│  └─ i18n.ts
├─ content/                     # local seed data (used now; mirrors CMS)
│  ├─ company.ts projects.ts services.ts certifications.ts
│  ├─ milestones.ts team.ts jobs.ts stats.ts
├─ sanity/                      # schema definitions (when CMS wired)
├─ public/                      # fonts, posters, low-poly models, og
├─ styles/  tailwind.config.ts  next.config.mjs  package.json
```

---

## 11. SEO STRATEGY

- **SSR/SSG everything textual.** The WebGL is progressive enhancement; crawlers get full semantic HTML (h1–h3, real copy, project specs as text, breadcrumbs).
- **Per-scene routes** = indexable pages with unique `<title>`/meta/OG. `/projects/[slug]` is the SEO workhorse (one rich page per real project — Ionia Odos, E65, Costa Navarino, Ghana pipeline…).
- **Structured data (JSON-LD):** `Organization` + `LocalBusiness` (NAP: Gravias 17), `BreadcrumbList`, `Project`→`CreativeWork`/`Place`, `JobPosting` for careers, `FAQPage` where relevant.
- **Bilingual SEO:** `hreflang` GR/EN, localized slugs, localized meta.
- **Performance = ranking:** Core Web Vitals green (LCP via SSR hero text + deferred canvas; CLS ~0 with reserved layout; INP guarded by perf monitor).
- **Targets:** rank for "κατασκευαστική εταιρεία," "οδοποιία," "βιομηχανικά κτίρια," "φωτοβολταϊκά," "zero energy home Ελλάδα," "μεταλλικές κατασκευές," "έργα οπτικών ινών."
- **Technical:** sitemap.xml (dynamic from CMS), robots, canonical, OG image generation per project (`/api/og`), RSS for news.

---

## 12. IMPLEMENTATION ROADMAP

| Phase | Scope | Outcome |
|---|---|---|
| **0 · Foundation (this session)** | Next.js+TS+R3F+GSAP+Lenis+Tailwind scaffold, design tokens, store, **Scene 01 Blueprint + Scene 02 Foundations live**, seed content, DOM hero & stat pillars, reduced-motion fallback | Clickable cinematic hero to pitch |
| **1 · Spine (wk 1–2)** | CameraRig spline, SceneSwitcher, BlueprintIndex, ConstructionGauge, Scene 03 Company + Scene 04 Services Universe | Full scroll journey skeleton |
| **2 · Portfolio (wk 3–4)** | Scene 05 Mega Projects + `/projects/[slug]` digital-twin detail, Scene 06 Public Works map, Scene 07 Private Works | Real projects, deep-linkable |
| **3 · Signature (wk 5)** | Scene 08 Live Construction Center, Scene 09 Certifications Vault | The two "win-the-room" features |
| **4 · Human + Convert (wk 6)** | Scene 10 People, Scene 11 Contact Portal + Careers, inquiry API | Lead capture working |
| **5 · CMS + Admin (wk 7)** | Sanity schema + Studio, wire all scenes to CMS, ops dashboard, Live Center sliders | Client-editable |
| **6 · Polish & Ship (wk 8)** | Perf pass (Lighthouse 90+/60fps), a11y audit, SEO/JSON-LD, bilingual QA, drone/photo media integration, deploy (Vercel) | Awards-submission ready |

**Awards submission checklist:** custom cursor & loader on-brand · sound design toggle (subtle construction ambience) · 404 as a "site under construction" gag · easter egg (Konami → exploded-view of the whole site) · meticulous mobile · case-study writeup of the build.

---

*End of Master Blueprint v1.0 — proceed to scaffold.*
