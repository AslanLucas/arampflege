import type { NavigationItem } from "../../content/navigation";

export const mainNavigation: NavigationItem[] = [
  { label: "Услуги", to: "/leistungen" },
  { label: "Регион", to: "/einsatzgebiet" },
  { label: "О нас", to: "/ueber-uns" },
  { label: "Вакансии", to: "/karriere" },
  { label: "Контакты", to: "/kontakt" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Выходные данные", to: "/impressum" },
  { label: "Защита данных", to: "/datenschutz" },
  { label: "Доступность", to: "/barrierefreiheit" },
];

export const contactFormLink: NavigationItem = { label: "Написать нам", to: "/kontakt#nachricht" };

export const firstConsultationLink: NavigationItem = { label: "Бесплатная первая беседа", to: contactFormLink.to };
