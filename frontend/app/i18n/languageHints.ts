import type { Locale } from "./locales";

/**
 * The hint pointing to another language (docs/PLAN-MEHRSPRACHIGKEIT.md, 2.4a) is written in
 * the language it points to, so a visitor who cannot read the page still understands it.
 * These few texts for every language ship in the root bundle; a language gets its entry with
 * its translation and the same native review.
 */
export type LanguageHint = {
  /** Name of the <aside> landmark. */
  label: string;
  text: string;
  link: string;
  close: string;
};

export const languageHints: Partial<Record<Locale, LanguageHint>> = {
  de: {
    label: "Sprache",
    text: "Diese Seite gibt es auch auf Deutsch.",
    link: "Zur deutschen Fassung",
    close: "Hinweis schließen",
  },
  en: {
    label: "Language",
    text: "This page is also available in English.",
    link: "Switch to English",
    close: "Close this note",
  },
  nl: {
    label: "Taal",
    text: "Deze pagina is ook beschikbaar in het Nederlands.",
    link: "Naar de Nederlandse versie",
    close: "Melding sluiten",
  },
  tr: {
    label: "Dil",
    text: "Bu sayfa Türkçe olarak da mevcut.",
    link: "Türkçe sürüme geç",
    close: "Bildirimi kapat",
  },
  ru: {
    label: "Язык",
    text: "Эта страница есть также на русском языке.",
    link: "Перейти к русской версии",
    close: "Закрыть уведомление",
  },
  ar: {
    label: "اللغة",
    text: "هذه الصفحة متوفرة أيضًا باللغة العربية.",
    link: "الانتقال إلى النسخة العربية",
    close: "إغلاق التنبيه",
  },
};
