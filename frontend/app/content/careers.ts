export type Qualification = "pflegefachkraft" | "pflegehilfskraft" | "hauswirtschaft-betreuung" | "ausbildung" | "andere";

// Values must match the backend (CreateApplicationRequest.Qualification).
export const qualificationOptions: { value: Qualification; label: string }[] = [
  { value: "pflegefachkraft", label: "Pflegefachkraft (Pflegefachfrau, Pflegefachmann)" },
  { value: "pflegehilfskraft", label: "Pflegehilfskraft oder Pflegeassistenz" },
  { value: "hauswirtschaft-betreuung", label: "Hauswirtschafts- oder Betreuungskraft" },
  { value: "ausbildung", label: "In Ausbildung" },
  { value: "andere", label: "Andere Qualifikation" },
];

// Career texts as the client worded them on 2026-11-30 (warm tone, an exception documented in docs/CONTENT.md).
export const careersIntro =
  "Wir versorgen Menschen in Gronau, Epe und Umgebung zu Hause. Gerade bauen wir unser Team auf und suchen dich: als Pflegefachkraft, Pflegehilfskraft oder Hauswirtschafts- und Betreuungskraft. Sei von Anfang an dabei und gestalte mit, wie gute Pflege bei uns aussieht.";

export type EmployerPromise = {
  icon: "heart" | "clock" | "euro" | "car" | "training" | "team";
  title: string;
  text: string;
};

// Confirmed by the client on 2026-11-30: time per visit, reliable rosters, pay based on a collective
// agreement plus bonuses, company car, phone and tablet, paid training, a small team. No amounts.
export const employerPromises = {
  eyebrow: "Arbeiten bei der Aram Pflege GmbH",
  title: "Was dich bei uns erwartet",
  intro:
    "Pflege ist Herzenssache. Wer jeden Tag für andere Menschen da ist, gibt viel, und verdient ein Team, das genauso für einen da ist. Darauf kannst du dich bei uns verlassen:",
  featured: {
    icon: "heart",
    title: "Zeit für die Menschen, die du pflegst",
    text: "Deine Einsätze sind so geplant, dass du genug Zeit für deine Patientinnen und Patienten hast. Für ein Gespräch, ein Lächeln und das, was den Menschen gerade wichtig ist.",
  },
  items: [
    {
      icon: "clock",
      title: "Dienstpläne, die zu deinem Leben passen",
      text: "Verlässliche Dienstpläne, bei denen deine Wünsche mitzählen. Wir planen mit Rücksicht auf Familie, Studium und Hobbys.",
    },
    {
      icon: "euro",
      title: "Tariforientierte Vergütung",
      text: "Ein attraktives Gehalt, das sich am Tarif orientiert, plus Zuschläge. Die Einzelheiten besprechen wir persönlich mit dir.",
    },
    {
      icon: "car",
      title: "Dienstwagen, Diensthandy und Tablet",
      text: "Zu deinen Einsätzen fährst du mit dem Dienstwagen. Für die digitale Pflegedokumentation bekommst du Diensthandy und Tablet.",
    },
    {
      icon: "training",
      title: "Fortbildungen, die dich weiterbringen",
      text: "Wir bezahlen deine Fortbildungen, auch die Weiterbildung zur Pflegedienstleitung. Wir freuen uns, wenn du mit uns wächst.",
    },
    {
      icon: "team",
      title: "Kurze Wege im Team",
      text: "Ein kleines, herzliches Team mit flachen Hierarchien, direktem Draht zur Leitung und echter Mitsprache.",
    },
  ],
} satisfies { eyebrow: string; title: string; intro: string; featured: EmployerPromise; items: EmployerPromise[] };
