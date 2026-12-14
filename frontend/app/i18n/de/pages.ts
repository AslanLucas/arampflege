// Texts of the individual pages: title and description for search engines and link previews,
// headings, leads and links. Longer content (services, jobs, home page sections) has its own file.
// Placeholders in braces are runtime values such as counts, names or links.

import { site } from "../../content/site";
import { about } from "./about";
import { siteTexts } from "./site";

export const pages = {
  home: {
    title: `Ambulante Pflege in ${site.region}`,
    description: `${siteTexts.tagline} in ${siteTexts.serviceArea}: Grundpflege, Behandlungspflege, Hauswirtschaft und Betreuung zu Hause. Vereinbaren Sie ein Beratungsgespräch.`,
    availability: "Erreichbarkeit",
    officeHours: "Bürozeiten",
    allServices: "Alle Leistungen im Überblick",
    areaLink: "Einsatzgebiet ansehen",
    teamLink: "Unser Team kennenlernen",
    careerEyebrow: "Karriere",
    careerLink: "Offene Stellen ansehen",
  },
  services: {
    title: "Leistungen",
    description: `Grundpflege, Behandlungspflege, Hilfe im Haushalt, Betreuung, Verhinderungspflege und Pflegeberatung in ${siteTexts.serviceArea}.`,
    eyebrow: "{count} Leistungen, ein Team",
    lead: "Wir pflegen, versorgen und begleiten Sie zu Hause. Hier sehen Sie, was wir übernehmen, wer die Kosten trägt und wie Sie die Leistung beantragen.",
    listLabel: "Unsere Leistungen",
    payersHeading: "Wer zahlt was?",
    payersIntro:
      "Die meisten Leistungen zahlt die Pflegekasse oder die Krankenkasse. Die aktuellen Beträge für Ihren Pflegegrad besprechen wir persönlich mit Ihnen.",
    careGradeHeading: "Noch kein Pflegegrad?",
    careGradeIntro:
      "Für die meisten Leistungen der Pflegekasse brauchen Sie einen Pflegegrad. So kommen Sie dazu. Wir helfen Ihnen gern beim Antrag.",
    promptTitle: "Wir beraten Sie, welche Leistungen passen",
    promptText: "Rufen Sie uns an. Wir klären mit Ihnen, welche Unterstützung Sie brauchen und wer die Kosten trägt.",
  },
  service: {
    description: `{summary} Ambulante Pflege in ${siteTexts.serviceArea}.`,
    position: "Leistung {position} von {count}",
    factsLabel: "Auf einen Blick",
    sections: {
      audience: "Für wen diese Leistung gedacht ist",
      scope: "Was wir übernehmen",
      costs: "Wer die Kosten trägt",
      application: "So beantragen Sie die Leistung",
    },
    promptTitle: "Sprechen Sie mit uns über {name}",
    promptText: "Rufen Sie uns an. Wir klären mit Ihnen, welche Unterstützung passt und wer die Kosten trägt.",
    more: "Weitere Leistungen",
  },
  area: {
    title: "Einsatzgebiet",
    description: `Ambulante Pflege von ${site.legalName} in {places} und Umgebung.`,
    eyebrow: "Kommen wir auch zu Ihnen?",
    lead: "Wir pflegen Menschen zu Hause in Gronau und {epe} sowie in den umliegenden Orten.",
    placesHeading: "Hier sind wir für Sie da",
    note: "Wir versorgen auch weitere Orte in der Umgebung. Rufen Sie uns an, dann sagen wir Ihnen, ob wir zu Ihnen kommen: {phone}",
    promptTitle: "Sprechen Sie mit uns über Ihre Pflege",
    promptText: "Rufen Sie uns an. Wir klären mit Ihnen, welche Unterstützung Sie brauchen und wann wir kommen können.",
  },
  about: {
    title: "Über uns",
    description: `${site.legalName}: ambulanter Pflegedienst aus Gronau für Gronau, Epe und Umgebung.`,
    eyebrow: `${about.start} in Gronau`,
    motto: `„${about.motto}“`,
    mottoCaption: `Leitsatz der ${site.legalName}`,
    whoHeading: "Wer wir sind",
    promisesHeading: "Worauf Sie sich verlassen können",
    teamHeading: "Unser Team",
    promptTitle: "Lernen Sie uns kennen",
    promptText:
      "Rufen Sie uns an. Wir nehmen uns Zeit für Ihre Fragen und besprechen mit Ihnen, welche Unterstützung Sie brauchen.",
  },
  careers: {
    title: "Karriere",
    description:
      "Stellen bei der Aram Pflege GmbH in Gronau: Pflegefachkraft, Pflegehilfskraft, Hauswirtschafts- und Betreuungskraft.",
    photoAlt: "Händedruck an einem Schreibtisch zum Abschluss eines Bewerbungsgesprächs",
    openingsHeading: "Offene Stellen",
    initiative: "Initiativ bewerben",
    noOpenings: "Du kannst dich jederzeit auch ohne bestimmte Stellenanzeige bei uns bewerben.",
    howHeading: "So bewirbst du dich",
    howText:
      "Die Kurzbewerbung füllst du in wenigen Minuten am Smartphone aus. Ein Anschreiben brauchst du nicht. Ein Lebenslauf hilft uns, ist aber keine Pflicht.",
    byEmail: "Du kannst deine Bewerbung auch per E-Mail schicken: {email}",
    promptTitle: "Sprich vorher mit uns",
    promptText: "Du hast Fragen zu einer Stelle oder zur Arbeit bei uns? Ruf uns an.",
  },
  apply: {
    title: "Kurzbewerbung",
    description: `Kurzbewerbung bei der ${site.legalName} in ${site.region}: in wenigen Minuten am Smartphone, ohne Anschreiben. Ein Lebenslauf hilft, ist aber keine Pflicht.`,
    careers: "Karriere",
    lead: "Ein Anschreiben brauchst du nicht. Das Formular dauert nur wenige Minuten.",
    talk: "Lieber persönlich sprechen? {call}",
  },
  job: {
    description: "{title}: {scope} in {location}. Kurzbewerbung ohne Anschreiben.",
  },
  contact: {
    title: "Kontakt",
    description: `Telefon, E-Mail und Anschrift der ${site.legalName} in ${site.region}, Bürozeiten ${siteTexts.officeHours}. Schreiben Sie uns oder vereinbaren Sie ein Beratungsgespräch.`,
    eyebrow: "Kontakt",
    heading: "Sprechen Sie mit uns",
    lead: "Rufen Sie an oder schreiben Sie uns. Wir besprechen mit Ihnen, welche Unterstützung Sie brauchen.",
    detailsHeading: "Telefon, E-Mail und Adresse",
    formHeading: "Schreiben Sie uns",
    formIntro: `Schreiben Sie kurz, worum es geht. Wir melden uns ${siteTexts.replyBy}.`,
  },
};
