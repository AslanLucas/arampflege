import type { Dictionary } from "../dictionary";

export const ui = {
  mapCredit: "Map data © {link}",
  mapCreditLink: "OpenStreetMap contributors",
  skipLink: "Skip to content",
  header: {
    navigation: "Main navigation",
    menu: "Menu",
    /** Label of the language switcher, followed by the current language. */
    language: "Language",
  },
  footer: {
    contactHeading: "How to reach us",
    phone: "Phone",
    email: "Email",
    officeHours: "Office hours",
    pagesHeading: "Pages",
    legalHeading: "Legal",
    credit: "Designed by",
  },
  mobileContactBar: {
    label: "Quick contact",
    call: "Call",
    whatsapp: "WhatsApp",
  },
  breadcrumbs: {
    label: "You are here",
    start: "Home",
  },
  /** Above the German legal texts on other language versions (components/GermanOnly). */
  germanOnly: "This page is only available in German. The German version is legally binding.",
  onThisPage: "On this page",
  heroVideo: {
    play: "Play video",
    pause: "Pause video",
  },
  contactPanel: {
    phone: "Phone",
    reachable: "Available {hours}",
    email: "Email",
    replyBy: "We will get back to you {replyBy}.",
    whatsapp: "WhatsApp",
    /** Accessible name of the WhatsApp link: the number alone would not say where it leads. */
    whatsappLink: "WhatsApp message to {number}",
    whatsappMissing: "[[INHALT FEHLT: WhatsApp-Business-Nummer]]",
    whatsappPrivacy: "Privacy information on WhatsApp",
    address: "Address",
    mapAlt: "Map of Gronau showing our office at {street}",
    openInMaps: "Open in Google Maps",
    officeHours: "Office hours",
    area: "We are there for you in {area}.",
    areaLink: "See our service area",
    spokenLanguages: "[[INHALT FEHLT: Sprachen, die das Team am Telefon spricht]]",
  },
  serviceCards: {
    more: "Learn more",
    toService: "Go to {name}",
  },
  costs: {
    source: "Source: {source}",
    checkedOn: "As of: {date}",
  },
  serviceAreaMap: {
    office: "Office in Gronau",
    hint: "Point to a place.",
    placesLabel: "Places in our service area",
    distancesLabel: "Places and distances from our office",
    distance: "approx. {km}\u00a0km · approx. {minutes}\u00a0min by car",
    instructions: "Point to a place to see the approximate route from our office at {street}.",
  },
  jobPosting: {
    careers: "Careers",
    scope: "Hours",
    location: "Location",
    apply: "Apply for this job",
    tasks: "Your tasks",
    requirements: "What you bring",
    offer: "What we offer you",
  },
  form: {
    required: "required",
    optional: "optional",
    error: "Error:",
    sending: "Sending …",
    summaryTitle: "Please check your details",
    honeypot: "Please leave this field empty",
    selectedFile: "Selected: {name} ({size})",
    removeFile: "Remove file",
  },
} satisfies Dictionary["ui"];
