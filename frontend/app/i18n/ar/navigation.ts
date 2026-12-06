import type { NavigationItem } from "../../content/navigation";

export const mainNavigation: NavigationItem[] = [
  { label: "خدماتنا", to: "/leistungen" },
  { label: "منطقة الخدمة", to: "/einsatzgebiet" },
  { label: "من نحن", to: "/ueber-uns" },
  { label: "الوظائف", to: "/karriere" },
  { label: "اتصلوا بنا", to: "/kontakt" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "بيانات الناشر", to: "/impressum" },
  { label: "حماية البيانات", to: "/datenschutz" },
  { label: "إمكانية الوصول", to: "/barrierefreiheit" },
];

export const contactFormLink: NavigationItem = { label: "أرسلوا رسالة", to: "/kontakt#nachricht" };

export const firstConsultationLink: NavigationItem = { label: "محادثة أولى مجانية", to: contactFormLink.to };
