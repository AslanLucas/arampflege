import type { NavigationItem } from "../../content/navigation";

export const mainNavigation: NavigationItem[] = [
  { label: "Diensten", to: "/leistungen" },
  { label: "Werkgebied", to: "/einsatzgebiet" },
  { label: "Over ons", to: "/ueber-uns" },
  { label: "Werken bij", to: "/karriere" },
  { label: "Contact", to: "/kontakt" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Colofon", to: "/impressum" },
  { label: "Privacy", to: "/datenschutz" },
  { label: "Toegankelijkheid", to: "/barrierefreiheit" },
];

export const contactFormLink: NavigationItem = { label: "Bericht sturen", to: "/kontakt#nachricht" };

export const firstConsultationLink: NavigationItem = { label: "Gratis kennismakingsgesprek", to: contactFormLink.to };
