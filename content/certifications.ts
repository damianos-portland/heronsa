// ISO certifications (bilingual). ⚠ Confirm issuing body + certificate
// numbers + validity dates with the client before launch.

export const certifications = [
  {
    code: "ISO 9001",
    name: "Quality Management",
    nameGr: "Διαχείριση Ποιότητας",
    accent: "#1E66FF",
    scope: "Design, study and construction of public, private and industrial technical works.",
    scopeGr: "Μελέτη, σχεδιασμός και κατασκευή δημόσιων, ιδιωτικών και βιομηχανικών τεχνικών έργων.",
    issuer: "⚠ Certification body — confirm",
    validity: "⚠ Valid to — confirm",
  },
  {
    code: "ISO 14001",
    name: "Environmental Management",
    nameGr: "Περιβαλλοντική Διαχείριση",
    accent: "#22C55E",
    scope: "Environmental management across construction sites and operations.",
    scopeGr: "Περιβαλλοντική διαχείριση σε εργοτάξια και λειτουργίες.",
    issuer: "⚠ Certification body — confirm",
    validity: "⚠ Valid to — confirm",
  },
  {
    code: "ISO 45001",
    name: "Occupational Health & Safety",
    nameGr: "Υγεία & Ασφάλεια στην Εργασία",
    accent: "#FFB020",
    scope: "Health & safety management for personnel across all project types.",
    scopeGr: "Διαχείριση υγείας & ασφάλειας προσωπικού σε όλα τα είδη έργων.",
    issuer: "⚠ Certification body — confirm",
    validity: "⚠ Valid to — confirm",
  },
  {
    code: "ISO 39001",
    name: "Road Traffic Safety Management",
    nameGr: "Διαχείριση Οδικής Ασφάλειας",
    accent: "#2BD9FF",
    scope: "Road-traffic safety management — a differentiator for highway works.",
    scopeGr: "Διαχείριση οδικής ασφάλειας — διαφοροποιητικό στοιχείο για έργα οδοποιίας.",
    issuer: "⚠ Certification body — confirm",
    validity: "⚠ Valid to — confirm",
  },
] as const;

export type Certification = (typeof certifications)[number];
