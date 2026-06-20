// Leadership & management. Only the founder is confirmed from public sources.
// ⚠ Names, photos and bios for the rest must come from client onboarding —
// roles below are the typical structure of a firm this size, shown as slots.

export interface TeamMember {
  name: string; // empty => render role-only with a silhouette
  role: string;
  roleGr: string;
  bio: string;
  confirmed?: boolean;
}

export const team: TeamMember[] = [
  {
    name: "Giorgos Charalambopoulos",
    role: "Founder",
    roleGr: "Ιδρυτής",
    bio: "Founded HERON in 1991, directing major civil-engineering projects and growing the company into construction, infrastructure and energy.",
    confirmed: true,
  },
  {
    name: "",
    role: "Managing Director",
    roleGr: "Διευθύνων Σύμβουλος",
    bio: "⚠ Provide name & bio — leads strategy and operations.",
  },
  {
    name: "",
    role: "Technical Director · Civil Engineering",
    roleGr: "Τεχνικός Διευθυντής · Πολιτικός Μηχανικός",
    bio: "⚠ Provide name & bio — owns engineering quality across all works.",
  },
  {
    name: "",
    role: "Head of Project Management",
    roleGr: "Επικεφαλής Διαχείρισης Έργων",
    bio: "⚠ Provide name & bio — delivery, cost and schedule control.",
  },
  {
    name: "",
    role: "Head of Energy & RES",
    roleGr: "Επικεφαλής Ενέργειας & ΑΠΕ",
    bio: "⚠ Provide name & bio — photovoltaic, geothermal & Zero Energy Home.",
  },
  {
    name: "",
    role: "QHSE Manager",
    roleGr: "Υπεύθυνος ΠΥΑΠ (Ποιότητα/Υγεία/Ασφάλεια/Περιβάλλον)",
    bio: "⚠ Provide name & bio — quality, health, safety & environment.",
  },
];
