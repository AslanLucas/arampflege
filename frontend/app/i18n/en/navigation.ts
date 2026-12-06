import type { NavigationItem } from "../../content/navigation";

export const mainNavigation: NavigationItem[] = [
  { label: "Services", to: "/leistungen" },
  { label: "Service area", to: "/einsatzgebiet" },
  { label: "About us", to: "/ueber-uns" },
  { label: "Careers", to: "/karriere" },
  { label: "Contact", to: "/kontakt" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Legal notice", to: "/impressum" },
  { label: "Privacy", to: "/datenschutz" },
  { label: "Accessibility", to: "/barrierefreiheit" },
];

export const contactFormLink: NavigationItem = { label: "Send a message", to: "/kontakt#nachricht" };

export const firstConsultationLink: NavigationItem = { label: "Free first consultation", to: contactFormLink.to };
