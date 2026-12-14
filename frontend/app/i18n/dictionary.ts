import { de } from "./de";
import { ar } from "./ar";
import { en } from "./en";
import { nl } from "./nl";
import { ru } from "./ru";
import { tr } from "./tr";
import { defaultLocale, localeInfo, locales, type Locale } from "./locales";

export type Dictionary = typeof de;

/** What the root loader hands to every page. Read it with the hooks in useDictionary.ts. */
export type LocaleData = {
  locale: Locale;
  dir: "ltr" | "rtl";
  dictionary: Dictionary;
  /** Languages this build has pages for, for the language switcher and the language hint. */
  locales: Locale[];
};

// Only the root loader and routes.ts import this module. Loaders do not reach the browser
// bundle, so a page carries the texts of its own language only, inlined into its HTML.
const dictionaries: Partial<Record<Locale, Dictionary>> = { de, en, nl, tr, ru, ar };

/**
 * Unreviewed translations ("drafts") get pages only when the build runs with I18N_DRAFTS=1 (always in
 * `npm run dev`) or on Vercel, which sets VERCEL=1 while building. Vercel only hosts the preview: the live
 * site needs an EU host (docs/OFFENE-PUNKTE.md), where drafts stay off. Draft pages are marked noindex.
 */
export function draftsEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.I18N_DRAFTS === "1" || env.VERCEL === "1";
}

/** Languages that get pages in this build: published ones, plus drafts if enabled. */
export function builtLocales(drafts = draftsEnabled()): Locale[] {
  return locales.filter(
    (locale) => dictionaries[locale] !== undefined && (localeInfo[locale].published || drafts),
  );
}

export function localeData(locale: Locale): LocaleData {
  const available = dictionaries[locale] ? locale : defaultLocale;
  return {
    locale: available,
    dir: localeInfo[available].dir,
    dictionary: dictionaries[available] ?? de,
    locales: builtLocales(),
  };
}
