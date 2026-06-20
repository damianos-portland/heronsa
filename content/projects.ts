// Real HERON projects (names/locations/categories scraped & verified).
// ⚠ Numeric specs (area / value / duration) and phase percentages are
// realistic PLACEHOLDERS for the demo — confirm with the client before launch.

export type Sector = "public" | "private" | "industrial";
export type Status = "completed" | "in_progress";

export interface Spec {
  label: string;
  value: string;
}
export interface Phase {
  name: string;
  progress: number; // 0..100
}

export interface Project {
  slug: string;
  title: string;
  sector: Sector;
  category: string;
  location: string;
  status: Status;
  progress: number; // 0..100
  year?: number;
  eta?: string; // human ETA for in-progress
  client?: string;
  accent: string;
  summary: string;
  highlights: string[];
  specs: Spec[];
  phases: Phase[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "ionia-odos",
    title: "Ionia Odos — Fiber-Optic Networks",
    sector: "public",
    category: "Road / E&M",
    location: "Western Greece",
    status: "completed",
    progress: 100,
    year: 2019,
    client: "Nea Odos / GEK TERNA",
    accent: "#1E66FF",
    summary:
      "Fiber-optic network construction along the Ionia Odos motorway corridor — the digital nervous system of a national highway.",
    highlights: [
      "Continuous backbone along a live motorway",
      "Trenchless crossings at structures",
      "Integrated with traffic-management systems",
    ],
    specs: [
      { label: "Length", value: "196 km corridor" },
      { label: "Scope", value: "Fiber backbone + ducts" },
      { label: "Duration", value: "18 months" },
      { label: "Sector", value: "Public infrastructure" },
    ],
    phases: [
      { name: "Survey & design", progress: 100 },
      { name: "Trenching & ducting", progress: 100 },
      { name: "Cable pulling", progress: 100 },
      { name: "Splicing & testing", progress: 100 },
    ],
    featured: true,
  },
  {
    slug: "e65",
    title: "E65 Central Greece Motorway",
    sector: "public",
    category: "Road / E&M",
    location: "Central Greece",
    status: "in_progress",
    progress: 72,
    eta: "Q2 2027",
    client: "Kentriki Odos",
    accent: "#1E66FF",
    summary:
      "Fiber-optic and electromechanical works along the E65 motorway as the corridor extends through Central Greece.",
    highlights: [
      "Active alongside ongoing motorway works",
      "E&M + fiber in a single coordinated program",
      "Mountainous terrain crossings",
    ],
    specs: [
      { label: "Length", value: "181 km corridor" },
      { label: "Scope", value: "E&M + fiber" },
      { label: "Started", value: "2024" },
      { label: "ETA", value: "Q2 2027" },
    ],
    phases: [
      { name: "Survey & design", progress: 100 },
      { name: "Trenching & ducting", progress: 85 },
      { name: "Cable pulling", progress: 60 },
      { name: "Splicing & testing", progress: 20 },
    ],
    featured: true,
  },
  {
    slug: "costa-navarino",
    title: "Costa Navarino (TEMES)",
    sector: "private",
    category: "Resort Infrastructure",
    location: "Messinia",
    status: "completed",
    progress: 100,
    year: 2021,
    client: "TEMES S.A.",
    accent: "#B8BEC7",
    summary:
      "Infrastructure network construction for the TEMES Costa Navarino resort — utilities beneath one of the Mediterranean's flagship destinations.",
    highlights: [
      "Resort-grade utility networks",
      "Environmentally sensitive coastal site",
      "Coordinated with luxury hospitality build-out",
    ],
    specs: [
      { label: "Type", value: "Networks & utilities" },
      { label: "Site", value: "Coastal resort" },
      { label: "Duration", value: "24 months" },
      { label: "Sector", value: "Private / tourism" },
    ],
    phases: [
      { name: "Earthworks", progress: 100 },
      { name: "Utility networks", progress: 100 },
      { name: "Commissioning", progress: 100 },
    ],
    featured: true,
  },
  {
    slug: "ghana-pipeline",
    title: "Oil Pipeline Network — Ghana",
    sector: "industrial",
    category: "Industrial / Pipeline",
    location: "Ghana",
    status: "completed",
    progress: 100,
    year: 2018,
    accent: "#FFB020",
    summary:
      "International industrial oil-pipeline network construction — heavy engineering exported beyond Greek borders.",
    highlights: [
      "International heavy-industrial delivery",
      "Pipeline welding & testing to spec",
      "Logistics across continents",
    ],
    specs: [
      { label: "Type", value: "Oil pipeline" },
      { label: "Region", value: "West Africa" },
      { label: "Scope", value: "Network construction" },
      { label: "Sector", value: "Industrial" },
    ],
    phases: [
      { name: "Mobilisation", progress: 100 },
      { name: "Welding & laying", progress: 100 },
      { name: "Pressure testing", progress: 100 },
    ],
    featured: true,
  },
  {
    slug: "asteras-vouliagmenis",
    title: "Asteras Vouliagmenis",
    sector: "private",
    category: "Infrastructure",
    location: "Attica",
    status: "completed",
    progress: 100,
    year: 2022,
    accent: "#B8BEC7",
    summary:
      "Infrastructure works at the landmark Asteras Vouliagmenis development on the Athens Riviera.",
    highlights: [
      "Premium coastal redevelopment",
      "High-spec finishing standards",
      "Tight urban-coastal logistics",
    ],
    specs: [
      { label: "Type", value: "Infrastructure" },
      { label: "Location", value: "Athens Riviera" },
      { label: "Duration", value: "16 months" },
      { label: "Sector", value: "Private" },
    ],
    phases: [
      { name: "Earthworks", progress: 100 },
      { name: "Networks", progress: 100 },
      { name: "Handover", progress: 100 },
    ],
  },
  {
    slug: "andros-school",
    title: "School Building — Andros",
    sector: "public",
    category: "Building",
    location: "Andros",
    status: "in_progress",
    progress: 48,
    eta: "Q4 2026",
    accent: "#2BD9FF",
    summary:
      "Public school building construction on the island of Andros — durable public architecture for the next generation.",
    highlights: [
      "Island logistics & materials supply",
      "Seismic-grade public building",
      "On schedule for the school year",
    ],
    specs: [
      { label: "Type", value: "Educational" },
      { label: "Location", value: "Andros island" },
      { label: "Started", value: "2025" },
      { label: "ETA", value: "Q4 2026" },
    ],
    phases: [
      { name: "Foundations", progress: 100 },
      { name: "Structure", progress: 70 },
      { name: "Envelope", progress: 20 },
      { name: "Finishes", progress: 0 },
    ],
    featured: true,
  },
  {
    slug: "andravida-production-unit",
    title: "Production Unit — Andravida",
    sector: "industrial",
    category: "Industrial Building",
    location: "Andravida",
    status: "completed",
    progress: 100,
    year: 2020,
    accent: "#FFB020",
    summary:
      "Industrial production unit — a metal-structure facility built to manufacturing tolerances.",
    highlights: [
      "Large-span metal structure",
      "Manufacturing-grade slab",
      "Fast-track delivery",
    ],
    specs: [
      { label: "Type", value: "Production facility" },
      { label: "Structure", value: "Steel / composite" },
      { label: "Duration", value: "11 months" },
      { label: "Sector", value: "Industrial" },
    ],
    phases: [
      { name: "Foundations", progress: 100 },
      { name: "Steel erection", progress: 100 },
      { name: "Cladding & MEP", progress: 100 },
    ],
  },
  {
    slug: "chania-parking",
    title: "Multi-Story Parking — Chania",
    sector: "private",
    category: "Building",
    location: "Chania",
    status: "completed",
    progress: 100,
    year: 2023,
    accent: "#B8BEC7",
    summary:
      "Multi-story parking structure in Chania — dense urban concrete construction.",
    highlights: ["Urban infill site", "Post-tensioned decks", "Public-access ready"],
    specs: [
      { label: "Type", value: "Parking structure" },
      { label: "Location", value: "Chania, Crete" },
      { label: "Duration", value: "14 months" },
      { label: "Sector", value: "Private" },
    ],
    phases: [
      { name: "Foundations", progress: 100 },
      { name: "Decks", progress: 100 },
      { name: "Fit-out", progress: 100 },
    ],
  },
  {
    slug: "thessaly-irrigation",
    title: "Irrigation Network — Thessaly",
    sector: "public",
    category: "Hydraulics",
    location: "Thessaly",
    status: "in_progress",
    progress: 61,
    eta: "Q1 2027",
    accent: "#3FA9FF",
    summary:
      "Irrigation network serving the Thessalian plain — water infrastructure for Greek agriculture.",
    highlights: [
      "Large-area agricultural coverage",
      "Pumping stations & mains",
      "Resilience after recent floods",
    ],
    specs: [
      { label: "Type", value: "Irrigation" },
      { label: "Region", value: "Thessalian plain" },
      { label: "Started", value: "2025" },
      { label: "ETA", value: "Q1 2027" },
    ],
    phases: [
      { name: "Design", progress: 100 },
      { name: "Mains & pumping", progress: 70 },
      { name: "Distribution", progress: 40 },
      { name: "Commissioning", progress: 0 },
    ],
  },
  {
    slug: "athens-mall-pm",
    title: "Athens Mall — Project Management",
    sector: "private",
    category: "Project Management",
    location: "Athens",
    status: "completed",
    progress: 100,
    year: 2017,
    accent: "#8A93A0",
    summary:
      "End-to-end project management for a major Athens commercial development.",
    highlights: [
      "Multi-disciplinary coordination",
      "Strict commercial deadlines",
      "Cost & quality control",
    ],
    specs: [
      { label: "Role", value: "Project management" },
      { label: "Type", value: "Commercial / retail" },
      { label: "Location", value: "Athens" },
      { label: "Sector", value: "Private" },
    ],
    phases: [
      { name: "Planning", progress: 100 },
      { name: "Execution", progress: 100 },
      { name: "Delivery", progress: 100 },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const inProgressProjects = projects.filter((p) => p.status === "in_progress");
export const publicProjects = projects.filter((p) => p.sector === "public");
// Private Works scene also showcases industrial facilities (per brief).
export const privateProjects = projects.filter(
  (p) => p.sector === "private" || p.sector === "industrial"
);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
