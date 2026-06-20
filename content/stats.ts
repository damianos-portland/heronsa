export const stats = [
  { key: "years", label: "Years of Experience", value: 30, suffix: "+" },
  { key: "excellence", label: "Engineering Excellence", value: 100, suffix: "%" },
  { key: "reliability", label: "On-Time Delivery", value: 99, suffix: "%" },
] as const;

// Foundations pillars (Scene 02) — bilingual.
export const pillars = [
  {
    id: "experience",
    kicker: "01 / Heritage",
    kickerGr: "01 / Κληρονομιά",
    value: 30,
    suffix: "+",
    title: "Years of Experience",
    titleGr: "Χρόνια Εμπειρίας",
    body: "Since 1991, building public, private and industrial works across Greece and abroad.",
    bodyGr: "Από το 1991, κατασκευάζουμε δημόσια, ιδιωτικά και βιομηχανικά έργα σε όλη την Ελλάδα και το εξωτερικό.",
  },
  {
    id: "excellence",
    kicker: "02 / Craft",
    kickerGr: "02 / Τεχνογνωσία",
    value: 8,
    suffix: "",
    title: "Engineering Disciplines",
    titleGr: "Τομείς Μηχανικής",
    body: "Roads, buildings, industrial, electromechanical, hydraulics, green, energy & project management.",
    bodyGr: "Οδοποιία, κτίρια, βιομηχανικά, ηλεκτρομηχανολογικά, υδραυλικά, πράσινα έργα, ενέργεια & διαχείριση έργων.",
  },
  {
    id: "reliability",
    kicker: "03 / Trust",
    kickerGr: "03 / Εμπιστοσύνη",
    value: 4,
    suffix: "x ISO",
    title: "Certified Reliability",
    titleGr: "Πιστοποιημένη Αξιοπιστία",
    body: "ISO 9001 · 14001 · 45001 · 39001. Quality, environment, safety and road-safety, certified.",
    bodyGr: "ISO 9001 · 14001 · 45001 · 39001. Ποιότητα, περιβάλλον, ασφάλεια και οδική ασφάλεια, πιστοποιημένα.",
  },
] as const;
