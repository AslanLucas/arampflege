// Languages of the site (docs/PLAN-MEHRSPRACHIGKEIT.md). German is the source and has no URL prefix;
// every other language lives under /<code>/ with the same German paths behind it.

export const locales = ["de", "en", "nl", "tr", "ru", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

export type LocaleInfo = {
  /** The language's own name, as the language switcher shows it. */
  name: string;
  dir: "ltr" | "rtl";
  /** Open Graph locale, e.g. "de_DE". */
  ogLocale: string;
  /** Locale for Intl date and number formats. Arabic keeps Western digits, like phone numbers. */
  intl: string;
  /** Extra font files the pages of this language need first (app/styles/fonts.css), preloaded there only. */
  fonts?: string[];
  /**
   * Only published languages get routes, appear in the switcher, hreflang and the sitemap.
   * A language is published once a native speaker has reviewed it (docs/OFFENE-PUNKTE.md).
   */
  published: boolean;
};

export const localeInfo: Record<Locale, LocaleInfo> = {
  de: { name: "Deutsch", dir: "ltr", ogLocale: "de_DE", intl: "de-DE", published: true },
  en: { name: "English", dir: "ltr", ogLocale: "en_GB", intl: "en-GB", published: false },
  nl: { name: "Nederlands", dir: "ltr", ogLocale: "nl_NL", intl: "nl-NL", published: false },
  tr: { name: "Türkçe", dir: "ltr", ogLocale: "tr_TR", intl: "tr-TR", published: false },
  ru: {
    name: "Русский",
    dir: "ltr",
    ogLocale: "ru_RU",
    intl: "ru-RU",
    fonts: ["/fonts/noto-sans-cyrillic-400-normal.woff2", "/fonts/noto-sans-cyrillic-500-normal.woff2"],
    published: false,
  },
  ar: {
    name: "العربية",
    dir: "rtl",
    ogLocale: "ar_AR",
    intl: "ar-u-nu-latn",
    fonts: ["/fonts/noto-sans-arabic-400-normal.woff2", "/fonts/noto-sans-arabic-500-normal.woff2"],
    published: false,
  },
};

export const publishedLocales: Locale[] = locales.filter((locale) => localeInfo[locale].published);

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? "");
}

/** "" for German, "/en" etc. for the others. */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/**
 * Splits "/en/leistungen" into the locale and the German path behind it ("/leistungen").
 * Paths without a known prefix are German.
 */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (first !== defaultLocale && isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: defaultLocale, path: pathname || "/" };
}

/**
 * Puts an internal path ("/kontakt#nachricht") into a language. Anything that is not an
 * absolute site path, such as "tel:", "mailto:", "https://" or "#anchor", stays as it is.
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }
  const prefix = localePrefix(locale);
  if (!prefix) {
    return path;
  }
  return path === "/" ? `${prefix}/` : `${prefix}${path}`;
}

/** The same page in another language: "/en/kontakt" becomes "/kontakt" for German. */
export function switchLocale(pathname: string, target: Locale): string {
  return localizePath(splitLocale(pathname).path, target);
}

/**
 * The first browser language that has pages in this build, by primary subtag ("tr-TR" and
 * "tr" are both Turkish). Undefined if none of them has.
 */
export function preferredLocale(browserLanguages: readonly string[], available: readonly Locale[]): Locale | undefined {
  for (const tag of browserLanguages) {
    const primary = tag.split("-")[0]?.toLowerCase();
    if (isLocale(primary) && available.includes(primary)) {
      return primary;
    }
  }
  return undefined;
}
