import type { NavigationItem } from "../../content/navigation";

export const mainNavigation: NavigationItem[] = [
  { label: "Hizmetler", to: "/leistungen" },
  { label: "Hizmet bölgesi", to: "/einsatzgebiet" },
  { label: "Hakkımızda", to: "/ueber-uns" },
  { label: "Kariyer", to: "/karriere" },
  { label: "İletişim", to: "/kontakt" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Künye", to: "/impressum" },
  { label: "Gizlilik", to: "/datenschutz" },
  { label: "Erişilebilirlik", to: "/barrierefreiheit" },
];

export const contactFormLink: NavigationItem = { label: "Mesaj gönderin", to: "/kontakt#nachricht" };

export const firstConsultationLink: NavigationItem = { label: "Ücretsiz ilk görüşme", to: contactFormLink.to };
