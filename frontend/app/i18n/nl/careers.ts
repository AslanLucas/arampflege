import type { EmployerPromise, Qualification } from "../../content/careers";

// The career pages speak to applicants informally ("je"), as the German "du" does (docs/CONTENT.md).

export const qualificationOptions: { value: Qualification; label: string }[] = [
  { value: "pflegefachkraft", label: "Verpleegkundige (Pflegefachkraft)" },
  { value: "pflegehilfskraft", label: "Verzorgende of helpende (Pflegehilfskraft, Pflegeassistenz)" },
  { value: "hauswirtschaft-betreuung", label: "Huishoudelijke hulp of begeleider (Hauswirtschafts- oder Betreuungskraft)" },
  { value: "ausbildung", label: "In opleiding" },
  { value: "andere", label: "Andere kwalificatie" },
];

export const careersIntro =
  "Wij verzorgen mensen thuis in Gronau, Epe en omgeving. We bouwen op dit moment ons team op en zoeken jou: als verpleegkundige, verzorgende, huishoudelijke hulp of begeleider. Doe vanaf het begin mee en bepaal mee hoe goede zorg er bij ons uitziet.";

export const employerPromises = {
  eyebrow: "Werken bij Aram Pflege GmbH",
  title: "Wat je bij ons kunt verwachten",
  intro:
    "Zorg is een zaak van het hart. Wie elke dag voor anderen klaarstaat, geeft veel, en verdient een team dat net zo goed voor jou klaarstaat. Hierop kun je bij ons rekenen:",
  featured: {
    icon: "heart",
    title: "Tijd voor de mensen die je verzorgt",
    text: "Je bezoeken zijn zo gepland dat je genoeg tijd hebt voor je cliënten. Voor een gesprek, een glimlach en wat voor iemand op dat moment belangrijk is.",
  },
  items: [
    {
      icon: "clock",
      title: "Roosters die bij je leven passen",
      text: "Betrouwbare roosters waarbij jouw wensen meetellen. We plannen met oog voor gezin, studie en hobby’s.",
    },
    {
      icon: "euro",
      title: "Salaris op basis van de cao",
      text: "Een aantrekkelijk salaris dat zich op de cao baseert, plus toeslagen. De details bespreken we persoonlijk met je.",
    },
    {
      icon: "car",
      title: "Auto van de zaak, telefoon en tablet",
      text: "Naar je bezoeken rijd je met een auto van de zaak. Voor het digitale zorgdossier krijg je een telefoon en een tablet.",
    },
    {
      icon: "training",
      title: "Opleidingen die je verder helpen",
      text: "Wij betalen je opleidingen, ook de opleiding tot zorgmanager ({de:Pflegedienstleitung}). We vinden het mooi als je met ons meegroeit.",
    },
    {
      icon: "team",
      title: "Korte lijnen in het team",
      text: "Een klein, hartelijk team met een platte organisatie, een directe lijn naar de leiding en echte inspraak.",
    },
  ],
} satisfies { eyebrow: string; title: string; intro: string; featured: EmployerPromise; items: EmployerPromise[] };
