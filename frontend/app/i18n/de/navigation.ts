import type { NavigationItem } from "../../content/navigation";

export const mainNavigation: NavigationItem[] = [
  { label: "Leistungen", to: "/leistungen" },
  { label: "Einsatzgebiet", to: "/einsatzgebiet" },
  { label: "Über uns", to: "/ueber-uns" },
  { label: "Karriere", to: "/karriere" },
  { label: "Kontakt", to: "/kontakt" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Impressum", to: "/impressum" },
  { label: "Datenschutz", to: "/datenschutz" },
  { label: "Barrierefreiheit", to: "/barrierefreiheit" },
];

/** The contact form on /kontakt; its heading carries this anchor. */
export const contactFormLink: NavigationItem = { label: "Nachricht schreiben", to: "/kontakt#nachricht" };

/**
 * Eye-catching action; the consultation starts with a message. The customer wants "Beratungsgespräch" and the word
 * "kostenlos" nowhere on the site (2026-12-14). The soft hyphen lets the long word break in the mobile contact bar.
 */
export const firstConsultationLink: NavigationItem = { label: "Beratungs\u00ADgespräch", to: contactFormLink.to };
