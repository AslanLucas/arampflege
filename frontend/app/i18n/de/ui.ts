// Texts of the shared components (header, footer, cards, form controls). Placeholders in braces
// are filled in by fill()/fillNodes(); they may move within the sentence in a translation.

export const ui = {
  mapCredit: "Kartendaten © {link}",
  mapCreditLink: "OpenStreetMap-Mitwirkende",
  skipLink: "Zum Inhalt springen",
  header: {
    navigation: "Hauptnavigation",
    menu: "Menü",
    /** Label of the language switcher, followed by the current language. */
    language: "Sprache",
  },
  footer: {
    contactHeading: "So erreichen Sie uns",
    phone: "Telefon",
    email: "E-Mail",
    officeHours: "Bürozeiten",
    pagesHeading: "Seiten",
    legalHeading: "Rechtliches",
    credit: "Designed by",
  },
  mobileContactBar: {
    label: "Schnellkontakt",
    call: "Anrufen",
    whatsapp: "WhatsApp",
  },
  breadcrumbs: {
    label: "Sie sind hier",
    start: "Start",
  },
  /** Above the German legal texts on other language versions (components/GermanOnly). */
  germanOnly: "Diese Seite gibt es nur auf Deutsch. Rechtlich verbindlich ist die deutsche Fassung.",
  onThisPage: "Auf dieser Seite",
  heroVideo: {
    play: "Video abspielen",
    pause: "Video anhalten",
  },
  contactPanel: {
    phone: "Telefon",
    reachable: "Erreichbar {hours}",
    email: "E-Mail",
    replyBy: "Wir melden uns {replyBy}.",
    whatsapp: "WhatsApp",
    /** Accessible name of the WhatsApp link: the number alone would not say where it leads. */
    whatsappLink: "Nachricht per WhatsApp an {number}",
    whatsappMissing: "[[INHALT FEHLT: WhatsApp-Business-Nummer]]",
    whatsappPrivacy: "Hinweise zum Datenschutz bei WhatsApp",
    address: "Adresse",
    mapAlt: "Stadtplan von Gronau mit dem Standort {street}",
    openInMaps: "In Google Maps öffnen",
    officeHours: "Bürozeiten",
    area: "Wir sind für Sie da in {area}.",
    areaLink: "Einsatzgebiet ansehen",
    /**
     * Which languages the team speaks on the phone (plan, decision 7). Empty: the German pages
     * need no note. Translations name the languages once the client has answered.
     */
    spokenLanguages: "",
  },
  serviceCards: {
    more: "Mehr erfahren",
    toService: "Zur Leistung {name}",
  },
  costs: {
    source: "Quelle: {source}",
    checkedOn: "Stand: {date}",
  },
  serviceAreaMap: {
    office: "Standort Gronau",
    hint: "Zeigen Sie auf einen Ort.",
    placesLabel: "Orte im Einsatzgebiet",
    distancesLabel: "Orte und Entfernungen vom Büro",
    distance: "ca. {km}\u00a0km · ca. {minutes}\u00a0Min. mit dem Auto",
    instructions: "Zeigen Sie auf einen Ort, um die ungefähre Fahrstrecke vom Büro in der {street} zu sehen.",
  },
  jobPosting: {
    careers: "Karriere",
    scope: "Umfang",
    location: "Ort",
    apply: "Auf diese Stelle bewerben",
    tasks: "Deine Aufgaben",
    requirements: "Was du mitbringst",
    offer: "Was wir dir bieten",
  },
  form: {
    required: "Pflichtangabe",
    optional: "optional",
    error: "Fehler:",
    sending: "Wird gesendet …",
    summaryTitle: "Bitte prüfen Sie Ihre Angaben",
    honeypot: "Bitte dieses Feld leer lassen",
    selectedFile: "Ausgewählt: {name} ({size})",
    removeFile: "Datei entfernen",
  },
};
