import { de } from "./de";
import { defaultLocale, localeInfo, type Locale } from "./locales";

export type Dictionary = typeof de;

/** What the root loader hands to every page. Read it with the hooks in useDictionary.ts. */
export type LocaleData = {
  locale: Locale;
  dir: "ltr" | "rtl";
  dictionary: Dictionary;
};

// Only the root loader imports this module. Loaders do not reach the browser bundle, so a page
// carries the texts of its own language only, inlined into its prerendered HTML.
const dictionaries: Partial<Record<Locale, Dictionary>> = { de };

export function localeData(locale: Locale): LocaleData {
  const available = dictionaries[locale] ? locale : defaultLocale;
  return {
    locale: available,
    dir: localeInfo[available].dir,
    dictionary: dictionaries[available] ?? de,
  };
}
