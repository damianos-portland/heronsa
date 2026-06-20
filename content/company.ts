// Authentic HERON S.A. data (scraped from heronsa.gr, verified).
// ⚠ = confirm with client during onboarding.

export const company = {
  name: "HERON",
  legalName: "HERON CONSTRUCTION COMPANY S.A.",
  legalNameGr: "ΗΡΩΝ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ Α.Ε.",
  tagline: "Building The Future",
  taglineGr: "Χτίζουμε το Μέλλον",
  since: 1991,
  founder: "Giorgos Charalambopoulos",
  positioning:
    "A modern and dynamic company, active in the sectors of construction and energy.",
  hq: {
    address: "Gravias 17, Agia Paraskevi 153 42, Athens, Greece",
    phones: ["210 68 52 631", "210 68 52 632"],
    email: "info@heronsa.gr",
  },
} as const;

export const milestones = [
  { year: 1991, title: "The Foundation", titleGr: "Η Αρχή", body: "Giorgos Charalambopoulos enters the field, directing major civil-engineering projects.", bodyGr: "Ο Γιώργος Χαραλαμπόπουλος εισέρχεται στον κλάδο, διευθύνοντας μεγάλα έργα πολιτικού μηχανικού.", height: 0.45 },
  { year: 2004, title: "Composite Structures", titleGr: "Σύμμικτες Κατασκευές", body: "Shift into private projects; specialization in metal & composite structures.", bodyGr: "Στροφή σε ιδιωτικά έργα· εξειδίκευση σε μεταλλικές & σύμμικτες κατασκευές.", height: 0.6 },
  { year: 2005, title: "ELXI Construction", titleGr: "ELXI Construction", body: "ELXI Construction founded for building works.", bodyGr: "Ίδρυση της ELXI Construction για οικοδομικά έργα.", height: 0.72 },
  { year: 2006, title: "Going International", titleGr: "Διεθνής Επέκταση", body: "APOLLONIOS Construction founded for international works.", bodyGr: "Ίδρυση της APOLLONIOS Construction για διεθνή έργα.", height: 0.82 },
  { year: 2007, title: "HERON Ltd", titleGr: "HERON Ε.Π.Ε.", body: "HERON Construction Company Ltd established.", bodyGr: "Ίδρυση της HERON Construction Company Ε.Π.Ε.", height: 0.92 },
  { year: 2016, title: "HERON S.A.", titleGr: "HERON Α.Ε.", body: "HERON Construction Company S.A. founded as its continuation.", bodyGr: "Ίδρυση της HERON Construction Company Α.Ε. ως συνέχεια.", height: 1.0 },
] as const;
