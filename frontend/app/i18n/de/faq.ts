// Frequently asked questions on the home page and /leistungen (customer feedback 2026-11-30).
// The first two questions are the customer's own. The others were chosen from questions that
// other home care services and advice sites answer, kept only where they fit Aram's services.
// Answers repeat what the service pages already say; nothing new is promised. The one amount
// (care services in kind, Pflegegrad 2) is shown with its source and date (docs/CONTENT.md);
// the customer still has to confirm it (docs/OFFENE-PUNKTE.md).

export type FaqItem = {
  question: string;
  /** Paragraphs of the answer. */
  answer: string[];
  /** Where a stated amount or rule comes from, shown below the answer. */
  source?: string;
};

export const faq = {
  title: "Häufige Fragen",
  intro: "Antworten auf Fragen, die uns Angehörige oft am Telefon stellen.",
  sourceLabel: "Quelle:",
  items: [
    {
      question: "Was kostet Pflege mit Pflegegrad 2?",
      answer: [
        "Ab Pflegegrad 2 zahlt die Pflegekasse für einen Pflegedienst bis zu 796 Euro im Monat. Das ist die Pflegesachleistung. Diesen Betrag rechnen wir direkt mit der Pflegekasse ab.",
        "Was darüber hinausgeht, zahlen Sie selbst. Bevor die Pflege beginnt, erhalten Sie von uns einen Kostenvoranschlag. Behandlungspflege, die Ihre Ärztin oder Ihr Arzt verordnet, zahlt die Krankenkasse zusätzlich.",
      ],
      source: "Bundesgesundheitsministerium, Ambulante Pflegesachleistungen, Stand 14. September 2026",
    },
    {
      question: "Wie schnell können Sie anfangen?",
      answer: [
        "Rufen Sie uns an oder schreiben Sie uns. Auf Nachrichten antworten wir spätestens am nächsten Werktag.",
        "[[INHALT FEHLT: Wie schnell kann Aram nach dem Beratungsgespräch mit der Pflege beginnen?]]",
        "Leistungen der Pflegekasse gibt es ab dem Monat, in dem Sie den Pflegegrad beantragen.",
      ],
    },
    {
      question: "Brauche ich einen Pflegegrad?",
      answer: [
        "Für Behandlungspflege nicht. Dafür genügt eine ärztliche Verordnung, die Krankenkasse zahlt.",
        "Für Grundpflege, Hilfe im Haushalt und Betreuung zahlt die Pflegekasse ab Pflegegrad 2. Mit Pflegegrad 1 können Sie den Entlastungsbetrag einsetzen. Ohne Pflegegrad können Sie unsere Hilfe selbst bezahlen.",
      ],
    },
    {
      question: "Wie beantrage ich einen Pflegegrad?",
      answer: [
        "Rufen Sie Ihre Pflegekasse an. Sie finden sie bei Ihrer Krankenkasse. Danach besucht Sie der Medizinische Dienst zu Hause und schätzt ein, wie selbstständig Sie im Alltag sind.",
        "Wir helfen Ihnen beim Antrag und bereiten Sie auf den Besuch vor.",
      ],
    },
    {
      question: "Kann ich Pflegegeld und Pflegedienst kombinieren?",
      answer: [
        "Ja. Nutzen Sie nur einen Teil der Pflegesachleistung für unseren Pflegedienst, zahlt die Pflegekasse den Rest anteilig als Pflegegeld. So können Angehörige einen Teil der Pflege weiter selbst übernehmen.",
      ],
    },
    {
      question: "Wer bezahlt Verbandwechsel, Spritzen oder das Geben von Medikamenten?",
      answer: [
        "Das ist Behandlungspflege. Ihre Ärztin oder Ihr Arzt verordnet sie, die Krankenkasse zahlt. Ein Pflegegrad ist dafür nicht nötig. Meist fällt eine gesetzliche Zuzahlung an.",
      ],
    },
    {
      question: "Helfen Sie auch im Haushalt?",
      answer: [
        "Ja. Wir kaufen ein, reinigen die Wohnung, kochen, waschen die Wäsche und beziehen die Betten. Voraussetzung ist ein Pflegegrad.",
        "Ab Pflegegrad 2 zahlt die Pflegekasse das als Pflegesachleistung. Mit jedem Pflegegrad können Sie außerdem den Entlastungsbetrag dafür einsetzen.",
      ],
    },
    {
      question: "Wer übernimmt die Pflege, wenn Angehörige verhindert sind?",
      answer: [
        "Das ist Verhinderungspflege. Wir pflegen stundenweise, tageweise oder für mehrere Wochen, zum Beispiel während eines Urlaubs oder bei Krankheit.",
        "Die Pflegekasse zahlt die Verhinderungspflege ab Pflegegrad 2, bis zu acht Wochen im Kalenderjahr. Sie beantragen sie bei Ihrer Pflegekasse, das geht auch kurzfristig.",
      ],
    },
    {
      question: "Ich bekomme Pflegegeld. Was ist der Beratungsbesuch?",
      answer: [
        "Wer Pflegegeld bezieht, muss regelmäßig einen Beratungsbesuch nachweisen. Wie oft, hängt vom Pflegegrad ab. Ohne Nachweis kann die Pflegekasse das Pflegegeld kürzen.",
        "Diesen Besuch übernehmen wir bei Ihnen zu Hause, die Pflegekasse zahlt ihn. Den Nachweis schicken wir an Ihre Pflegekasse.",
      ],
    },
  ] satisfies FaqItem[],
};
