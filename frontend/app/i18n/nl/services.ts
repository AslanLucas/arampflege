// Translation of app/i18n/de/services.ts. The German source is a draft that still needs
// professional review; so is this translation (docs/OFFENE-PUNKTE.md). No amounts.
// German terms that relatives meet in letters from their insurance stay visible in brackets.

import type { Payer, Service } from "../../content/services";

export const services: Service[] = [
  {
    slug: "grundpflege",
    name: "Basiszorg ({de:Grundpflege})",
    summary: "Hulp bij de dagelijkse persoonlijke verzorging, bij eten en bij bewegen, rustig en in uw eigen tempo.",
    photoAlt: "Een verzorgster en een verzorger helpen een oudere man op te staan van het bed",
    facts: [
      { label: "Wie betaalt", value: "Verzekering voor langdurige zorg ({de:Pflegekasse})" },
      { label: "Voorwaarde", value: "Zorggraad ({de:Pflegegrad})" },
      { label: "Wettelijke basis", value: "§ 36 SGB XI" },
    ],
    draft: true,
    audience:
      "Voor mensen die zich niet meer zelf kunnen wassen, aankleden of bewegen, en voor familieleden die deze zorg niet meer alleen aankunnen.",
    scope: [
      "Wassen, douchen en baden",
      "Aan- en uitkleden",
      "Mond- en gebitsverzorging, scheren, haarverzorging",
      "Hulp bij opstaan en naar bed gaan",
      "Verleggen en bewegen, zodat er geen drukplekken ontstaan",
      "Hulp bij eten en drinken",
      "Hulp bij toiletgang en zorg bij incontinentie",
      "Huidverzorging en preventie, bijvoorbeeld van vallen of doorliggen",
    ],
    costs: {
      text: [
        "Vanaf zorggraad 2 betaalt de verzekering voor langdurige zorg ({de:Pflegekasse}) basiszorg als zorg in natura ({de:Pflegesachleistung}), tot een vast maandbedrag per zorggraad ({de:Pflegegrad}). Dit bedrag rekenen wij rechtstreeks met de verzekering af.",
        "Met zorggraad 1 kunt u er het ontlastingsbedrag ({de:Entlastungsbetrag}) voor gebruiken.",
        "U kunt zorg in natura ook combineren met het zorggeld ({de:Pflegegeld}). Wat boven het bedrag van de verzekering uitkomt, betaalt u zelf. Vooraf krijgt u van ons een kostenoverzicht.",
      ],
      source: "§§ 36, 38 en 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "U vraagt bij uw verzekering voor langdurige zorg een zorggraad aan. Een telefoontje is genoeg.",
      "De Medische Dienst ({de:Medizinischer Dienst}) komt bij u thuis en beoordeelt hoeveel hulp u nodig hebt.",
      "Met de beslissing van de verzekering bespreken we met u welke bezoeken u nodig hebt en sluiten we een zorgovereenkomst.",
    ],
  },
  {
    slug: "behandlungspflege",
    name: "Medische zorg ({de:Behandlungspflege})",
    summary: "Zorg die uw arts voorschrijft, bijvoorbeeld verband verwisselen, injecties of medicijnen.",
    photoAlt: "Een verzorger meet de bloeddruk van een oudere vrouw op de bank in de woonkamer",
    facts: [
      { label: "Wie betaalt", value: "Ziektekostenverzekering ({de:Krankenkasse})" },
      { label: "Voorwaarde", value: "Voorschrift van de arts" },
      { label: "Wettelijke basis", value: "§ 37 SGB V" },
    ],
    draft: true,
    audience:
      "Voor mensen bij wie de arts zorg thuis heeft voorgeschreven, bijvoorbeeld na een ziekenhuisopname. Daarvoor hebt u geen zorggraad ({de:Pflegegrad}) nodig.",
    scope: [
      "Wondverzorging en verband verwisselen, ook bij chronische wonden",
      "Medicijnen klaarzetten en geven",
      "Injecties, bijvoorbeeld insuline of heparine",
      "Steunkousen aan- en uittrekken, compressieverband aanleggen",
      "Bloedsuiker, bloeddruk en pols meten",
      "Katheter- en stomazorg",
      "Sondevoeding via een maagsonde (PEG)",
      "Inhalatie en zuurstof geven",
    ],
    costs: {
      text: [
        "Uw ziektekostenverzekering ({de:Krankenkasse}) betaalt medische zorg als thuisverpleging ({de:häusliche Krankenpflege}) als een arts die voorschrijft en de verzekering die goedkeurt. Dat geldt los van een zorggraad.",
        "Volwassenen betalen meestal een wettelijke eigen bijdrage ({de:Zuzahlung}). Wie daarvan is vrijgesteld, betaalt niets extra. Voor particulier verzekerden gelden de voorwaarden van hun polis.",
      ],
      source: "§§ 37 en 61 SGB V",
      checkedOn: null,
    },
    application: [
      "Uw arts schrijft een voorschrift voor thuisverpleging uit.",
      "U geeft ons het voorschrift. Wij dienen het in bij uw ziektekostenverzekering.",
      "We beginnen met de zorg. De verzekering betaalt ons rechtstreeks.",
    ],
  },
  {
    slug: "hauswirtschaft",
    name: "Huishoudelijke hulp ({de:Hauswirtschaftliche Versorgung})",
    summary: "Hulp in het huishouden als boodschappen, schoonmaken of de was te veel zijn geworden.",
    photoAlt: "Een oudere en een jongere vrouw met schorten maken samen een pompoen klaar in de keuken",
    facts: [
      { label: "Wie betaalt", value: "Verzekering voor langdurige zorg ({de:Pflegekasse})" },
      { label: "Voorwaarde", value: "Zorggraad ({de:Pflegegrad})" },
      { label: "Wettelijke basis", value: "§§ 36, 45b SGB XI" },
    ],
    draft: true,
    audience:
      "Voor mensen met een zorggraad voor wie het huishouden moeilijk wordt, en voor familieleden die niet alles ernaast kunnen doen.",
    scope: [
      "Boodschappen en kleine klusjes buiten de deur",
      "De woning schoonmaken, badkamer en toilet schoonhouden",
      "Maaltijden klaarmaken, afwassen",
      "Was wassen, strijken en opruimen",
      "Het bed verschonen",
      "Het afval wegbrengen",
      "De planten water geven",
    ],
    costs: {
      text: [
        "Vanaf zorggraad 2 hoort huishoudelijke hulp bij de zorg in natura ({de:Pflegesachleistung}) van de verzekering voor langdurige zorg.",
        "Bij elke zorggraad, ook zorggraad 1, kunt u er ook het ontlastingsbedrag ({de:Entlastungsbetrag}) voor gebruiken. Beide zijn te combineren.",
      ],
      source: "§§ 36 en 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "U hebt een zorggraad nodig. Hebt u die nog niet, vraag hem dan aan bij uw verzekering voor langdurige zorg.",
      "We bespreken met u welke hulp u in het huishouden nodig hebt en hoe vaak.",
      "[[INHALT FEHLT: Rechnet Aram den Entlastungsbetrag direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "betreuung-und-entlastung",
    name: "Begeleiding en ontlasting ({de:Betreuung und Entlastung})",
    summary: "Tijd voor gesprekken, wandelingen en gezelschap, zodat de dag structuur heeft en familieleden even op adem kunnen komen.",
    photoAlt: "Een oudere man en een jonge vrouw spelen kaart op de bank",
    facts: [
      { label: "Wie betaalt", value: "Verzekering voor langdurige zorg ({de:Pflegekasse})" },
      { label: "Voorwaarde", value: "Zorggraad ({de:Pflegegrad})" },
      { label: "Wettelijke basis", value: "§ 45b SGB XI" },
    ],
    draft: true,
    audience:
      "Voor mensen met een zorggraad die vaak alleen zijn, met dementie leven of gezelschap nodig hebben in het dagelijks leven. En voor familieleden die regelmatig tijd voor zichzelf nodig hebben.",
    scope: [
      "Gesprekken, voorlezen, samen spelletjes doen en muziek luisteren",
      "Wandelingen en korte uitstapjes",
      "Meegaan naar de arts, naar instanties en voor boodschappen",
      "Geheugentraining",
      "Begeleiding van mensen met dementie",
      "Hulp bij een vaste dagstructuur",
      "Uren waarin mantelzorgers vrij hebben",
    ],
    costs: {
      text: [
        "Bij elke zorggraad kunt u het ontlastingsbedrag ({de:Entlastungsbetrag}) van de verzekering voor langdurige zorg voor begeleiding gebruiken. Het is bedoeld om u in het dagelijks leven te ontlasten. Wat u in een jaar niet gebruikt, kunt u nog tot 30 juni van het volgende jaar gebruiken.",
        "Vanaf zorggraad 2 kan begeleiding ook deel uitmaken van de zorg in natura ({de:Pflegesachleistung}).",
      ],
      source: "§§ 36, 45a en 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "U hebt een zorggraad nodig. Hebt u die nog niet, vraag hem dan aan bij uw verzekering voor langdurige zorg.",
      "We leren u kennen en spreken af wanneer en hoe vaak we komen.",
      "[[INHALT FEHLT: Rechnet Aram den Entlastungsbetrag direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "verhinderungspflege",
    name: "Vervangende zorg ({de:Verhinderungspflege})",
    summary: "Wij nemen de zorg over als familieleden op vakantie zijn, ziek zijn of even rust nodig hebben.",
    photoAlt: "Een oudere man zwaait; achter hem staat een verzorgster met een hand op zijn schouder",
    facts: [
      { label: "Wie betaalt", value: "Verzekering voor langdurige zorg ({de:Pflegekasse})" },
      { label: "Voorwaarde", value: "Zorggraad 2 tot 5 ({de:Pflegegrad})" },
      { label: "Wettelijke basis", value: "§ 39 SGB XI" },
    ],
    draft: true,
    audience:
      "Voor mensen met zorggraad 2 of hoger die thuis door familieleden of andere mantelzorgers worden verzorgd, als die tijdelijk verhinderd zijn.",
    scope: [
      "We nemen de zorg over die uw familieleden anders geven.",
      "Voor een paar uur, voor dagen of voor meerdere weken",
      "Gepland, bijvoorbeeld voor een vakantie, of op korte termijn, bijvoorbeeld bij ziekte",
      "[[INHALT FEHLT: Ab wie vielen Stunden und zu welchen Zeiten ist Verhinderungspflege bei Aram möglich?]]",
    ],
    costs: {
      text: [
        "De verzekering voor langdurige zorg ({de:Pflegekasse}) betaalt vervangende zorg vanaf zorggraad 2, voor maximaal acht weken per kalenderjaar. Sinds juli 2025 is er een gezamenlijk jaarbedrag voor vervangende zorg en kortdurende opname ({de:Kurzzeitpflege}). Een minimale periode van zorg thuis vooraf is niet meer nodig.",
        "Tijdens de vervangende zorg betaalt de verzekering de helft van het zorggeld ({de:Pflegegeld}) door.",
      ],
      source: "§§ 39 en 42a SGB XI",
      checkedOn: null,
    },
    application: [
      "U vraagt vervangende zorg aan bij uw verzekering voor langdurige zorg. Dat kan ook op korte termijn.",
      "We bespreken met u op welke dagen en tijden we komen.",
      "Na de bezoeken krijgt u van ons een factuur, die u bij de verzekering indient. [[INHALT FEHLT: Oder rechnet Aram direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "pflegeberatung",
    name: "Zorgadvies ({de:Pflegeberatung})",
    summary: "We adviseren zorgvragers en hun familie thuis, helpen bij de zorggraad en aanvragen en doen het verplichte adviesbezoek bij het zorggeld.",
    photoAlt: "Een adviseur bespreekt papieren met een ouder echtpaar aan de eettafel",
    heroAnimation: { src: "/animations/beratung.json", width: 500, height: 500 },
    facts: [
      { label: "Wie betaalt", value: "Verzekering voor langdurige zorg ({de:Pflegekasse}), voor het adviesbezoek" },
      { label: "Voorwaarde", value: "Voor iedereen die zorg nodig heeft" },
      { label: "Wettelijke basis", value: "§ 37 lid 3 SGB XI" },
    ],
    draft: true,
    audience:
      "Voor mensen die een zorggraad ({de:Pflegegrad}) willen aanvragen of er al een hebben, en voor familieleden. Wie zorggeld ({de:Pflegegeld}) ontvangt, moet regelmatig een adviesbezoek ({de:Beratungsbesuch}) laten zien. Dat bezoek doen wij.",
    scope: [
      "Adviesbezoek volgens § 37 lid 3 SGB XI, het verplichte advies voor wie zorggeld ontvangt",
      "Advies voor zorgvragers en hun familie",
      "Hulp bij het aanvragen van een zorggraad",
      "Voorbereiding op de beoordeling door de Medische Dienst ({de:Medizinischer Dienst})",
      "Ondersteuning bij bezwaar ({de:Widerspruch})",
      "Overzicht van de diensten waarop u recht hebt",
      "Hulp bij aanvragen voor hulpmiddelen ({de:Hilfsmittel})",
      "Contact met sociale diensten en adviespunten",
    ],
    costs: {
      text: [
        "De verzekering voor langdurige zorg ({de:Pflegekasse}) betaalt het adviesbezoek voor wie zorggeld ontvangt. Hoe vaak het nodig is, hangt af van de zorggraad. Wordt het niet aangetoond, dan kan de verzekering het zorggeld verlagen.",
        "[[INHALT FEHLT: Ist die übrige Beratung, zum Beispiel beim Antrag auf einen Pflegegrad, bei Aram kostenlos?]]",
      ],
      source: "§ 37 lid 3 SGB XI",
      checkedOn: null,
    },
    application: [
      "Bel of schrijf ons. We maken een afspraak bij u thuis.",
      "Voor het adviesbezoek hebben we de naam van uw verzekering voor langdurige zorg en uw verzekeringsnummer nodig.",
      "Na het adviesbezoek sturen we de bevestiging naar uw verzekering.",
    ],
  },
];

export const payers: Payer[] = [
  {
    name: "Verzekering voor langdurige zorg ({de:Pflegekasse})",
    basis: "SGB XI",
    text: "Betaalt vanaf zorggraad 2 ({de:Pflegegrad}) basiszorg, huishoudelijke hulp en begeleiding tot een vast maandbedrag per zorggraad, en daarnaast vervangende zorg en het adviesbezoek bij het zorggeld.",
  },
  {
    name: "Ziektekostenverzekering ({de:Krankenkasse})",
    basis: "SGB V",
    text: "Betaalt medische zorg als uw arts die voorschrijft. Daarvoor hebt u geen zorggraad nodig. Meestal is er een wettelijke eigen bijdrage.",
  },
  {
    name: "Ontlastingsbedrag ({de:Entlastungsbetrag})",
    basis: "§ 45b SGB XI",
    text: "Voor iedereen met een zorggraad, ook zorggraad 1. U kunt het gebruiken voor begeleiding en huishoudelijke hulp.",
  },
  {
    name: "Zelf betalen",
    basis: "Particulier",
    text: "Voor hulp zonder zorggraad of boven het bedrag van de verzekering. Is uw geld niet genoeg, dan kan de sociale dienst ({de:Sozialamt}) zorgbijstand ({de:Hilfe zur Pflege}) betalen.",
  },
];

export const careGradeSteps = [
  {
    title: "Aanvragen",
    text: "Bel uw verzekering voor langdurige zorg ({de:Pflegekasse}). U vindt die bij uw ziektekostenverzekering. Uitkeringen gelden vanaf de maand waarin u de aanvraag doet.",
  },
  {
    title: "Beoordeling",
    text: "De Medische Dienst ({de:Medizinischer Dienst}) komt bij u thuis en beoordeelt hoe zelfstandig u in het dagelijks leven bent. Bij particulier verzekerden komt Medicproof.",
  },
  {
    title: "Beslissing",
    text: "De verzekering laat u schriftelijk uw zorggraad ({de:Pflegegrad}) weten. Bent u het er niet mee eens, dan kunt u bezwaar ({de:Widerspruch}) maken.",
  },
  {
    title: "Zorg starten",
    text: "We bespreken met u welke diensten bij u passen en sluiten een zorgovereenkomst. Medische zorg is ook zonder zorggraad mogelijk.",
  },
];
