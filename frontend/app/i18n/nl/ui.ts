import type { Dictionary } from "../dictionary";

export const ui = {
  mapCredit: "Kaartgegevens © {link}",
  mapCreditLink: "OpenStreetMap-bijdragers",
  skipLink: "Naar de inhoud",
  header: {
    navigation: "Hoofdnavigatie",
    menu: "Menu",
    /** Label of the language switcher, followed by the current language. */
    language: "Taal",
  },
  footer: {
    contactHeading: "Zo bereikt u ons",
    phone: "Telefoon",
    email: "E-mail",
    officeHours: "Kantooruren",
    pagesHeading: "Pagina’s",
    legalHeading: "Juridisch",
    credit: "Designed by",
  },
  mobileContactBar: {
    label: "Snel contact",
    call: "Bellen",
    whatsapp: "WhatsApp",
  },
  breadcrumbs: {
    label: "U bent hier",
    start: "Home",
  },
  /** Above the German legal texts on other language versions (components/GermanOnly). */
  germanOnly: "Deze pagina is alleen in het Duits beschikbaar. De Duitse versie is juridisch bindend.",
  onThisPage: "Op deze pagina",
  heroVideo: {
    play: "Video afspelen",
    pause: "Video pauzeren",
  },
  contactPanel: {
    phone: "Telefoon",
    reachable: "Bereikbaar {hours}",
    email: "E-mail",
    replyBy: "We nemen {replyBy} contact met u op.",
    whatsapp: "WhatsApp",
    /** Accessible name of the WhatsApp link: the number alone would not say where it leads. */
    whatsappLink: "WhatsApp-bericht naar {number}",
    whatsappMissing: "[[INHALT FEHLT: WhatsApp-Business-Nummer]]",
    whatsappPrivacy: "Privacy-informatie over WhatsApp",
    address: "Adres",
    mapAlt: "Plattegrond van Gronau met ons kantoor aan de {street}",
    openInMaps: "Openen in Google Maps",
    officeHours: "Kantooruren",
    area: "Wij zijn er voor u in {area}.",
    areaLink: "Werkgebied bekijken",
    spokenLanguages: "[[INHALT FEHLT: Sprachen, die das Team am Telefon spricht]]",
  },
  serviceCards: {
    more: "Meer informatie",
    toService: "Naar {name}",
  },
  costs: {
    source: "Bron: {source}",
    checkedOn: "Stand: {date}",
  },
  serviceAreaMap: {
    office: "Kantoor in Gronau",
    hint: "Wijs een plaats aan.",
    placesLabel: "Plaatsen in ons werkgebied",
    distancesLabel: "Plaatsen en afstanden vanaf ons kantoor",
    distance: "ca. {km}\u00a0km · ca. {minutes}\u00a0min. met de auto",
    instructions: "Wijs een plaats aan om de geschatte route vanaf ons kantoor aan de {street} te zien.",
  },
  jobPosting: {
    careers: "Werken bij",
    scope: "Omvang",
    location: "Plaats",
    apply: "Solliciteer op deze vacature",
    tasks: "Jouw taken",
    requirements: "Wat je meebrengt",
    offer: "Wat wij je bieden",
  },
  form: {
    required: "verplicht",
    optional: "optioneel",
    error: "Fout:",
    sending: "Wordt verzonden …",
    summaryTitle: "Controleer uw gegevens",
    honeypot: "Laat dit veld leeg",
    selectedFile: "Gekozen: {name} ({size})",
    removeFile: "Bestand verwijderen",
  },
} satisfies Dictionary["ui"];
