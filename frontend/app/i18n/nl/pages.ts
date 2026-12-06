import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { about } from "./about";
import { siteTexts } from "./site";

export const pages = {
  home: {
    title: `Thuiszorg in ${site.region}`,
    description: `${siteTexts.tagline} in ${siteTexts.serviceArea}: basiszorg, medische zorg, huishoudelijke hulp en begeleiding thuis. Gratis kennismakingsgesprek.`,
    availability: "Bereikbaarheid",
    officeHours: "Kantooruren",
    allServices: "Alle diensten in één overzicht",
    areaLink: "Werkgebied bekijken",
    teamLink: "Leer ons team kennen",
    careerEyebrow: "Werken bij",
    careerLink: "Vacatures bekijken",
  },
  services: {
    title: "Diensten",
    description: `Basiszorg, medische zorg, huishoudelijke hulp, begeleiding, vervangende zorg en zorgadvies in ${siteTexts.serviceArea}.`,
    eyebrow: "{count} diensten, één team",
    lead: "Wij verzorgen, helpen en begeleiden u thuis. Hier ziet u wat we doen, wie de kosten betaalt en hoe u de dienst aanvraagt.",
    listLabel: "Onze diensten",
    payersHeading: "Wie betaalt wat?",
    payersIntro:
      "De meeste diensten betaalt de verzekering voor langdurige zorg ({de:Pflegekasse}) of de ziektekostenverzekering ({de:Krankenkasse}). De actuele bedragen voor uw zorggraad bespreken we persoonlijk met u.",
    careGradeHeading: "Nog geen zorggraad?",
    careGradeIntro:
      "Voor de meeste diensten van de verzekering voor langdurige zorg hebt u een zorggraad ({de:Pflegegrad}) nodig. Zo krijgt u die. We helpen u graag bij de aanvraag.",
    promptTitle: "We adviseren u welke diensten bij u passen",
    promptText: "Bel ons. We bespreken samen welke ondersteuning u nodig hebt en wie die betaalt.",
  },
  service: {
    description: `{summary} Thuiszorg in ${siteTexts.serviceArea}.`,
    position: "Dienst {position} van {count}",
    factsLabel: "In het kort",
    sections: {
      audience: "Voor wie deze dienst is",
      scope: "Wat we doen",
      costs: "Wie betaalt",
      application: "Zo vraagt u het aan",
    },
    promptTitle: "Praat met ons over {name}",
    promptText: "Bel ons. We bespreken samen welke ondersteuning past en wie die betaalt.",
    more: "Meer diensten",
  },
  area: {
    title: "Werkgebied",
    description: `Thuiszorg van ${site.legalName} in {places} en omgeving.`,
    eyebrow: "Komen we ook bij u?",
    lead: "Wij verzorgen mensen thuis in Gronau en {epe} en in de omliggende plaatsen.",
    placesHeading: "Hier zijn wij er voor u",
    note: "We verzorgen ook mensen in andere plaatsen in de buurt. Bel ons, dan vertellen we of we bij u kunnen komen: {phone}",
    promptTitle: "Praat met ons over uw zorg",
    promptText: "Bel ons. We bespreken samen welke ondersteuning u nodig hebt en wanneer we kunnen komen.",
  },
  about: {
    title: "Over ons",
    description: `${site.legalName}: thuiszorg uit Gronau voor Gronau, Epe en omgeving.`,
    eyebrow: `${about.start} in Gronau`,
    motto: `“${about.motto}”`,
    mottoCaption: `Motto van ${site.legalName}`,
    whoHeading: "Wie wij zijn",
    promisesHeading: "Waarop u kunt rekenen",
    teamHeading: "Ons team",
    promptTitle: "Leer ons kennen",
    promptText: "Bel ons. We nemen de tijd voor uw vragen en bespreken samen welke ondersteuning u nodig hebt.",
  },
  careers: {
    title: "Werken bij",
    description:
      "Vacatures bij Aram Pflege GmbH in Gronau: verpleegkundige, verzorgende, huishoudelijke hulp en begeleider.",
    photoAlt: "Handdruk aan een bureau na een sollicitatiegesprek",
    openingsHeading: "Vacatures",
    initiative: "Open sollicitatie",
    noOpenings: "Je kunt ook altijd zonder specifieke vacature bij ons solliciteren.",
    howHeading: "Zo solliciteer je",
    howText:
      "De korte sollicitatie vul je in een paar minuten in op je smartphone. Een motivatiebrief is niet nodig. Een cv helpt ons, maar is niet verplicht.",
    byEmail: "Je kunt je sollicitatie ook per e-mail sturen: {email}",
    promptTitle: "Eerst even praten",
    promptText: "Heb je vragen over een vacature of over werken bij ons? Bel ons.",
  },
  apply: {
    title: "Korte sollicitatie",
    description: `Korte sollicitatie bij ${site.legalName} in ${site.region}: een paar minuten op je smartphone, zonder motivatiebrief. Een cv helpt, maar is niet verplicht.`,
    careers: "Werken bij",
    lead: "Een motivatiebrief is niet nodig. Het formulier kost maar een paar minuten.",
    talk: "Liever persoonlijk praten? {call}",
  },
  job: {
    description: "{title}: {scope} in {location}. Korte sollicitatie zonder motivatiebrief.",
  },
  contact: {
    title: "Contact",
    description: `Telefoon, e-mail en adres van ${site.legalName} in ${site.region}, kantooruren ${siteTexts.officeHours}. Schrijf ons of maak een afspraak voor een gratis kennismakingsgesprek.`,
    eyebrow: "Contact",
    heading: "Praat met ons",
    lead: "Bel of schrijf ons. We bespreken samen welke ondersteuning u nodig hebt.",
    detailsHeading: "Telefoon, e-mail en adres",
    formHeading: "Schrijf ons",
    formIntro: `Schrijf kort waar het om gaat. We nemen ${siteTexts.replyBy} contact met u op.`,
  },
} satisfies Dictionary["pages"];
