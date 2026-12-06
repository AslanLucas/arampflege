// Job postings maintained as website content (see backend/AGENTS.md). Only real postings
// confirmed by the client go here; remove them as soon as a position is filled.
export type Job = {
  slug: string;
  /** Title with "(m/w/d)"; also the breadcrumb, page title and value in the application form. */
  title: string;
  /** Optional addition: "Title, subtitle" in the list, a second line under the heading of the posting. */
  subtitle?: string;
  /** Short welcome text under the heading. */
  intro: string;
  /** e.g. "Teilzeit, 20 Stunden pro Woche" */
  scope: string;
  location: string;
  tasks: string[];
  requirements: string[];
  /** Only conditions the client has confirmed; never invented benefits or salaries. */
  offer: string[];
  /** True while tasks and requirements are unreviewed drafts. */
  draft: boolean;
};

// Positions confirmed by the client on 2026-10-22; texts, requirements and offers by the client on
// 2026-11-30 (warm tone on the career pages, see docs/CONTENT.md). No publication date: it would
// only go stale (client, 2026-11-30). Applications also by e-mail to site.email.
export const jobs: Job[] = [
  {
    slug: "pflegefachkraft",
    title: "Pflegefachkraft (m/w/d)",
    subtitle: "gern auch als stellvertretende Pflegedienstleitung",
    intro:
      "Du pflegst mit Herz und möchtest mehr als nur „eine von vielen“ sein? Wir bauen in Gronau einen neuen ambulanten Pflegedienst auf. Bei uns gestaltest du von Anfang an mit, und wenn du möchtest, übernimmst du als stellvertretende Pflegedienstleitung Verantwortung.",
    scope: "Vollzeit oder Teilzeit",
    location: "Gronau und Umgebung",
    tasks: [
      "Grundpflege bei unseren Patientinnen und Patienten zu Hause",
      "Behandlungspflege nach ärztlicher Verordnung, zum Beispiel Medikamentengabe, Injektionen, Wundversorgung und Kompressionsstrümpfe",
      "Beratungseinsätze nach § 37 Abs. 3 SGB XI",
      "Beratung von Pflegebedürftigen und Angehörigen",
      "Pflegeplanung und Pflegedokumentation",
      "Als stellvertretende Pflegedienstleitung: Vertretung der Pflegedienstleitung, Mitarbeit bei Dienstplanung und Qualität",
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Pflegefachfrau oder Pflegefachmann, Gesundheits- und Krankenpflegerin oder -pfleger oder Altenpflegerin oder -pfleger",
      "Führerschein Klasse B",
      "Freude daran, Menschen in ihrem Zuhause zu begleiten",
      "Für die stellvertretende Pflegedienstleitung: Berufserfahrung, gern in der ambulanten Pflege. Die Weiterbildung kannst du auch bei uns machen.",
    ],
    offer: [
      "Vollzeit oder Teilzeit, Start ab sofort oder nach Vereinbarung",
      "Attraktives Gehalt, am Tarif orientiert, plus Zuschläge",
      "Dienstwagen für deine Einsätze",
      "Diensthandy und Tablet für die digitale Pflegedokumentation",
      "Verlässliche Dienstpläne, deine Wünsche zählen mit",
      "Bezahlte Fortbildungen, auch die Weiterbildung zur Pflegedienstleitung",
      "Ein kleines, herzliches Team mit kurzen Wegen und echter Mitsprache",
    ],
    draft: false,
  },
  {
    slug: "pflegehilfskraft",
    title: "Pflegehilfskraft oder Pflegeassistenz (m/w/d)",
    intro:
      "Du hast ein großes Herz und packst gern mit an? Dann unterstütze unsere Pflegefachkräfte und schenke unseren Patientinnen und Patienten Sicherheit und Nähe im eigenen Zuhause.",
    scope: "Teilzeit oder Minijob",
    location: "Gronau und Umgebung",
    tasks: [
      "Grundpflege: Hilfe bei der Körperpflege, beim Essen und Trinken und beim Bewegen",
      "Unterstützung im Alltag unserer Patientinnen und Patienten",
      "Rückmeldung an die Pflegefachkräfte, wenn sich etwas verändert",
    ],
    requirements: [
      "Erfahrung in der Pflege, ein Pflegebasiskurs oder eine Ausbildung in der Pflegeassistenz",
      "Gern auch Quereinsteigerinnen und Quereinsteiger mit Herz für Menschen",
      "Führerschein Klasse B von Vorteil",
      "Zuverlässigkeit und Freude an der Arbeit mit älteren Menschen",
    ],
    offer: [
      "Teilzeit oder Minijob",
      "Bezahlung am Tarif orientiert, plus Zuschläge",
      "Gründliche Einarbeitung und feste Ansprechpartner im Team",
      "Verlässliche Dienstpläne, deine Wünsche zählen mit",
      "Bezahlte Fortbildungen",
      "Ein kleines, herzliches Team mit kurzen Wegen",
    ],
    draft: false,
  },
  {
    slug: "hauswirtschaft-und-betreuung",
    title: "Hauswirtschafts- und Betreuungskraft (m/w/d)",
    intro:
      "Manchmal sind es die kleinen Dinge, die den Tag schöner machen: ein gemeinsamer Einkauf, ein Spaziergang oder ein gutes Gespräch. Genau dafür suchen wir dich.",
    scope: "Teilzeit oder Minijob",
    location: "Gronau und Umgebung",
    tasks: [
      "Hilfe im Haushalt: Einkaufen, Wohnung reinigen, Wäsche und Mahlzeiten",
      "Betreuung: Gespräche, Spaziergänge und Begleitung zu Terminen",
      "Entlastung pflegender Angehöriger",
    ],
    requirements: [
      "Freude am Umgang mit älteren Menschen und Gespür für ihre Bedürfnisse",
      "Für die Betreuung: Qualifikation als Betreuungskraft nach § 53b SGB XI wünschenswert, gern auch in Planung",
      "Für die Hauswirtschaft ist keine besondere Ausbildung nötig",
      "Führerschein Klasse B von Vorteil",
    ],
    offer: [
      "Teilzeit oder Minijob",
      "Faire Bezahlung, am Tarif orientiert",
      "Gründliche Einarbeitung",
      "Arbeitszeiten, die zu deinem Leben passen",
      "Ein kleines, herzliches Team mit kurzen Wegen",
    ],
    draft: false,
  },
];

export const INITIATIVE = "initiativ";

/** "Title, subtitle" for lists and running text. */
export function jobListTitle(job: Job): string {
  return job.subtitle ? `${job.title}, ${job.subtitle}` : job.title;
}

export function jobPath(job: Job): string {
  return `/karriere/${job.slug}`;
}

export function applyPath(slug?: string): string {
  return slug ? `/karriere/bewerben?stelle=${encodeURIComponent(slug)}` : "/karriere/bewerben";
}

export function jobBySlug(slug: string | null | undefined): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}
