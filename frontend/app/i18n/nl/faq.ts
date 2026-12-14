// Dutch draft of the questions in de/faq.ts (docs/glossar/nl.md).
import type { Dictionary } from "../dictionary";

export const faq = {
  title: "Veelgestelde vragen",
  intro: "Antwoorden op vragen die familieleden ons vaak aan de telefoon stellen.",
  sourceLabel: "Bron:",
  items: [
    {
      question: "Wat kost zorg met zorggraad 2?",
      answer: [
        "Vanaf zorggraad 2 ({de:Pflegegrad 2}) betaalt de verzekering voor langdurige zorg ({de:Pflegekasse}) tot € 796 per maand voor een thuiszorgdienst. Dat is zorg in natura ({de:Pflegesachleistung}). Dit bedrag rekenen wij rechtstreeks af met de verzekering voor langdurige zorg.",
        "Wat daarboven komt, betaalt u zelf. Voordat de zorg begint, krijgt u van ons een kostenraming. Medische zorg die uw arts voorschrijft, betaalt uw ziektekostenverzekering ({de:Krankenkasse}) daarnaast.",
      ],
      source: "Duits ministerie van Volksgezondheid (Bundesgesundheitsministerium), Ambulante Pflegesachleistungen, stand 14 september 2026",
    },
    {
      question: "Hoe snel kunt u beginnen?",
      answer: [
        "Bel ons of stuur ons een bericht. Op berichten antwoorden wij uiterlijk de volgende werkdag.",
        "[[INHALT FEHLT: Wie schnell kann Aram nach dem Beratungsgespräch mit der Pflege beginnen?]]",
        "Uitkeringen van de verzekering voor langdurige zorg gelden vanaf de maand waarin u de zorggraad aanvraagt.",
      ],
    },
    {
      question: "Heb ik een zorggraad nodig?",
      answer: [
        "Niet voor medische zorg ({de:Behandlungspflege}). Daarvoor is een voorschrift van de arts genoeg, uw ziektekostenverzekering betaalt.",
        "Voor basiszorg, huishoudelijke hulp en begeleiding betaalt de verzekering voor langdurige zorg vanaf zorggraad 2. Met zorggraad 1 kunt u het ontlastingsbedrag ({de:Entlastungsbetrag}) gebruiken. Zonder zorggraad kunt u onze hulp zelf betalen.",
      ],
    },
    {
      question: "Hoe vraag ik een zorggraad aan?",
      answer: [
        "Bel uw verzekering voor langdurige zorg. U bereikt haar via uw ziektekostenverzekering. Daarna bezoekt de Medische Dienst ({de:Medizinischer Dienst}) u thuis en beoordeelt hoe zelfstandig u in het dagelijks leven bent.",
        "Wij helpen u met de aanvraag en bereiden u voor op het bezoek.",
      ],
    },
    {
      question: "Kan ik zorggeld en een thuiszorgdienst combineren?",
      answer: [
        "Ja. Gebruikt u maar een deel van de zorg in natura voor onze dienst, dan betaalt de verzekering voor langdurige zorg de rest naar verhouding uit als zorggeld ({de:Pflegegeld}). Zo kunnen familieleden een deel van de zorg zelf blijven doen.",
      ],
    },
    {
      question: "Wie betaalt het verwisselen van verband, injecties of het geven van medicijnen?",
      answer: [
        "Dat is medische zorg ({de:Behandlungspflege}). Uw arts schrijft die voor, uw ziektekostenverzekering betaalt. Een zorggraad is daarvoor niet nodig. Meestal geldt een wettelijke eigen bijdrage ({de:Zuzahlung}).",
      ],
    },
    {
      question: "Helpt u ook in het huishouden?",
      answer: [
        "Ja. Wij doen boodschappen, maken de woning schoon, koken, wassen de was en verschonen de bedden. Daarvoor is een zorggraad nodig.",
        "Vanaf zorggraad 2 betaalt de verzekering voor langdurige zorg dit als zorg in natura. Met elke zorggraad kunt u daarnaast het ontlastingsbedrag ervoor gebruiken.",
      ],
    },
    {
      question: "Wie neemt de zorg over als familieleden verhinderd zijn?",
      answer: [
        "Dat is vervangende zorg ({de:Verhinderungspflege}). Wij zorgen per uur, per dag of voor meerdere weken, bijvoorbeeld tijdens een vakantie of bij ziekte.",
        "De verzekering voor langdurige zorg betaalt vervangende zorg vanaf zorggraad 2, tot acht weken per kalenderjaar. U vraagt die aan bij uw verzekering voor langdurige zorg, ook op korte termijn.",
      ],
    },
    {
      question: "Ik krijg zorggeld. Wat is het adviesbezoek?",
      answer: [
        "Wie zorggeld krijgt, moet regelmatig een adviesbezoek ({de:Beratungsbesuch}) aantonen. Hoe vaak, hangt af van de zorggraad. Zonder bewijs kan de verzekering voor langdurige zorg het zorggeld verlagen.",
        "Dit bezoek doen wij bij u thuis, de verzekering voor langdurige zorg betaalt het. Het bewijs sturen wij naar uw verzekering voor langdurige zorg.",
      ],
    },
  ],
} satisfies Dictionary["faq"];
