import { useApp, type Lang } from "@/lib/store";

export type { Lang };

// All journey-overlay UI strings. GR is the default for a Greek company.
export const dict = {
  // chrome / nav
  "nav.company": { gr: "Η Εταιρία", en: "Company" },
  "nav.services": { gr: "Υπηρεσίες", en: "Services" },
  "nav.projects": { gr: "Έργα", en: "Projects" },
  "nav.cta": { gr: "Συνεργαστείτε μαζί μας", en: "Build with us" },

  // hero
  "hero.kicker": { gr: "Κατασκευή · Υποδομές · Ενέργεια", en: "Construction · Infrastructure · Energy" },
  "hero.tagline": { gr: "Χτίζουμε το Μέλλον", en: "Building The Future" },
  "hero.since": { gr: "Από το 1991.", en: "Since 1991." },
  "hero.scroll": { gr: "Κάντε scroll για να ξεκινήσει η κατασκευή", en: "Scroll to begin construction" },

  // foundations
  "foundations.scene": { gr: "Σκηνή 02 — Θεμέλια", en: "Scene 02 — Foundations" },
  "foundations.title": { gr: "Ό,τι χτίζουμε ξεκινά κάτω από την επιφάνεια.", en: "Everything we build starts below the surface." },

  // company
  "company.scene": { gr: "Σκηνή 03 — Η Εταιρία", en: "Scene 03 — The Company" },
  "company.title": { gr: "Τριάντα χρόνια, ένα ορόσημο τη φορά.", en: "Thirty years, built one landmark at a time." },

  // services
  "services.scene": { gr: "Σκηνή 04 — Σύμπαν Υπηρεσιών", en: "Scene 04 — Services Universe" },

  // projects
  "projects.scene": { gr: "Σκηνή 05 — Μεγάλα Έργα", en: "Scene 05 — Mega Projects" },
  "projects.enter": { gr: "Είσοδος στο έργο →", en: "Enter project →" },
  "projects.viewAll": { gr: "Δείτε όλα τα έργα →", en: "View all projects →" },
  "status.building": { gr: "Σε εξέλιξη", en: "Building" },
  "status.completed": { gr: "Ολοκληρώθηκε", en: "Completed" },

  // public works
  "public.scene": { gr: "Σκηνή 06 — Δημόσια Έργα", en: "Scene 06 — Public Works" },
  "public.title": { gr: "Χτίζουμε τις αρτηρίες μιας χώρας.", en: "We build the arteries of a nation." },

  // private works
  "private.scene": { gr: "Σκηνή 07 — Ιδιωτικά Έργα", en: "Scene 07 — Private Works" },
  "private.title": { gr: "Εκεί που η Ελλάδα ζει, μένει & εργάζεται.", en: "Where Greece lives, stays & works." },

  // live
  "live.scene": { gr: "Σκηνή 08 — Κέντρο Ζωντανής Κατασκευής", en: "Scene 08 — Live Construction Center" },
  "live.title": { gr: "Κέντρο ελέγχου για όλα όσα κατασκευάζουμε αυτή τη στιγμή.", en: "Mission control for everything we're building right now." },
  "live.open": { gr: "Άνοιγμα Κέντρου Ζωντανής Κατασκευής →", en: "Open the Live Center →" },
  "live.eta": { gr: "Παράδοση", en: "ETA" },
  "kpi.active": { gr: "Ενεργά Εργοτάξια", en: "Active Sites" },
  "kpi.completed": { gr: "Παραδομένα", en: "Delivered" },
  "kpi.avg": { gr: "Μέση Ολοκλήρωση", en: "Avg. Completion" },
  "kpi.sectors": { gr: "Τομείς", en: "Sectors" },

  // certifications
  "cert.scene": { gr: "Σκηνή 09 — Θησαυροφυλάκιο Πιστοποιήσεων", en: "Scene 09 — Certifications Vault" },
  "cert.title": { gr: "Πιστοποιημένοι σε κάθε επίπεδο.", en: "Certified at every layer." },

  // people
  "people.scene": { gr: "Σκηνή 10 — Οι Άνθρωποι", en: "Scene 10 — The People" },
  "people.title": { gr: "Οι άνθρωποι πίσω από τις κατασκευές.", en: "The people behind the structures." },
  "people.leadership": { gr: "Διοίκηση", en: "Leadership" },
  "people.footer": { gr: "Μηχανικοί · διευθυντές έργων · τεχνικοί — μία ομάδα από το 1991.", en: "Engineers · project managers · technicians — one team since 1991." },

  // contact
  "contact.scene": { gr: "Σκηνή 11 — Πύλη Επικοινωνίας", en: "Scene 11 — Contact Portal" },
  "contact.title1": { gr: "Ας χτίσουμε", en: "Let's build" },
  "contact.title2": { gr: "το μέλλον.", en: "the future." },
  "contact.tab.quote": { gr: "Ζητήστε Προσφορά", en: "Request a Quote" },
  "contact.tab.general": { gr: "Γενική Ερώτηση", en: "General Inquiry" },
  "contact.tab.project": { gr: "Υποβολή Έργου", en: "Submit a Project" },
  "contact.tab.job": { gr: "Αίτηση Εργασίας", en: "Apply for a Job" },
  "contact.tab.meeting": { gr: "Κλείστε Ραντεβού", en: "Schedule a Meeting" },
  "form.name": { gr: "Ονοματεπώνυμο", en: "Full name" },
  "form.email": { gr: "Email", en: "Email" },
  "form.phone": { gr: "Τηλέφωνο", en: "Phone" },
  "form.company": { gr: "Εταιρία", en: "Company" },
  "form.message": { gr: "Μήνυμα", en: "Message" },
  "form.message.job": { gr: "Πείτε μας για εσάς / link βιογραφικού", en: "Tell us about you / paste your CV link" },
  "form.message.meeting": { gr: "Προτεινόμενη ημερομηνία & θέμα", en: "Preferred date & topic" },
  "form.sending": { gr: "Αποστολή…", en: "Sending…" },
  "form.sent": { gr: "Το μήνυμα στάλθηκε.", en: "Message sent." },
  "form.sentBody": { gr: "Ευχαριστούμε — η ομάδα της HERON θα επικοινωνήσει σύντομα.", en: "Thank you — the HERON team will be in touch shortly." },
  "form.again": { gr: "Νέο μήνυμα →", en: "Send another →" },
  "form.errName": { gr: "Το ονοματεπώνυμο είναι υποχρεωτικό", en: "Name is required" },
  "form.errEmail": { gr: "Απαιτείται έγκυρο email", en: "Valid email is required" },

  // loader
  "loader.text": { gr: "Σχεδίαση κάτοψης", en: "Drafting blueprint" },
} as const;

export type DictKey = keyof typeof dict;

/** Hook: returns t(key) for the current language. */
export function useT() {
  const lang = useApp((s) => s.lang);
  return (key: DictKey) => dict[key][lang];
}

/** Pick a {gr,en} pair (or fall back to a single string). */
export function pick(lang: Lang, gr?: string, en?: string) {
  return (lang === "gr" ? gr : en) || en || gr || "";
}
