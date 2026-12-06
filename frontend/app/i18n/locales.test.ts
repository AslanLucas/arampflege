import { describe, expect, it } from "vitest";
import {
  localeInfo,
  localizePath,
  locales,
  preferredLocale,
  publishedLocales,
  splitLocale,
  switchLocale,
} from "./locales";

describe("locales", () => {
  it("names every language in its own language and marks Arabic right-to-left", () => {
    expect(locales.map((locale) => localeInfo[locale].name)).toEqual([
      "Deutsch",
      "English",
      "Nederlands",
      "Türkçe",
      "Русский",
      "العربية",
    ]);
    expect(locales.filter((locale) => localeInfo[locale].dir === "rtl")).toEqual(["ar"]);
  });

  it("always publishes German", () => {
    expect(publishedLocales[0]).toBe("de");
  });

  it("splits the locale prefix from the German path", () => {
    expect(splitLocale("/")).toEqual({ locale: "de", path: "/" });
    expect(splitLocale("/leistungen/grundpflege")).toEqual({ locale: "de", path: "/leistungen/grundpflege" });
    expect(splitLocale("/tr/leistungen/grundpflege")).toEqual({ locale: "tr", path: "/leistungen/grundpflege" });
    expect(splitLocale("/ar")).toEqual({ locale: "ar", path: "/" });
    expect(splitLocale("/ar/")).toEqual({ locale: "ar", path: "/" });
    // "/de/..." is not a prefix: German has none.
    expect(splitLocale("/de/kontakt")).toEqual({ locale: "de", path: "/de/kontakt" });
  });

  it("prefixes internal paths only", () => {
    expect(localizePath("/kontakt#nachricht", "de")).toBe("/kontakt#nachricht");
    expect(localizePath("/kontakt#nachricht", "en")).toBe("/en/kontakt#nachricht");
    expect(localizePath("/", "ar")).toBe("/ar/");
    for (const external of ["tel:+4925628162218", "mailto:info@arampflege.de", "https://example.org", "#inhalt", "//cdn"]) {
      expect(localizePath(external, "tr")).toBe(external);
    }
  });
});

describe("switchLocale", () => {
  it("leads to the same page in another language", () => {
    expect(switchLocale("/en/kontakt", "de")).toBe("/kontakt");
    expect(switchLocale("/kontakt", "en")).toBe("/en/kontakt");
    expect(switchLocale("/", "ar")).toBe("/ar/");
    expect(switchLocale("/en/", "de")).toBe("/");
  });
});

describe("preferredLocale", () => {
  it("takes the first browser language that has pages, ignoring the region", () => {
    expect(preferredLocale(["tr-TR", "de-DE"], ["de", "tr"])).toBe("tr");
    expect(preferredLocale(["en-US"], ["de", "en"])).toBe("en");
    expect(preferredLocale(["EN"], ["de", "en"])).toBe("en");
  });

  it("skips languages without pages and gives nothing if none has", () => {
    expect(preferredLocale(["fr-FR", "en-GB"], ["de", "en"])).toBe("en");
    expect(preferredLocale(["fr-FR"], ["de", "en"])).toBeUndefined();
    expect(preferredLocale([], ["de"])).toBeUndefined();
  });

  it("does not jump over the first match: German first means German", () => {
    expect(preferredLocale(["de-DE", "en"], ["de", "en"])).toBe("de");
  });
});
