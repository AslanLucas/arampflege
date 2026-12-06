import { useRouteLoaderData } from "react-router";
import type { Dictionary, LocaleData } from "./dictionary";
import type { Locale } from "./locales";

// Unit tests render components without the root route; vitest.setup.ts replaces this module
// there with one that returns the German dictionary.

export function useLocaleData(): LocaleData {
  const data = useRouteLoaderData<LocaleData>("root");
  if (!data) {
    throw new Error("The root loader provides the dictionary; render inside the root route.");
  }
  return data;
}

export function useDictionary(): Dictionary {
  return useLocaleData().dictionary;
}

export function useLocale(): Locale {
  return useLocaleData().locale;
}

/**
 * `lang` for a page whose content exists in German only (the legal pages until phase 7):
 * "de" on the pages of other languages, so screen readers pronounce it as German.
 */
export function useGermanOnlyLang(): "de" | undefined {
  return useLocale() === "de" ? undefined : "de";
}

type MetaMatch = { id: string; loaderData?: unknown } | undefined;

/** The root loader data for meta() functions, which cannot use hooks. */
export function localeDataOf(matches: readonly MetaMatch[]): LocaleData {
  const data = matches.find((match) => match?.id === "root")?.loaderData as LocaleData | undefined;
  if (!data) {
    throw new Error("The root loader provides the dictionary; meta() needs the root match.");
  }
  return data;
}
