import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { de } from "./app/i18n/de";

// Components read their texts from the root loader, which unit tests do not render.
// German is the source language, so tests check the German texts.
vi.mock("./app/i18n/useDictionary", async (importOriginal) => {
  const original = await importOriginal<typeof import("./app/i18n/useDictionary")>();
  const data = { locale: "de", dir: "ltr", dictionary: de, locales: ["de"] } as const;
  return {
    ...original,
    useLocaleData: () => data,
    useDictionary: () => de,
    useLocale: () => "de",
    useGermanOnlyLang: () => undefined,
  };
});

// jsdom does not implement layout APIs; node-environment tests have no DOM at all.
if (typeof Element !== "undefined") {
  Element.prototype.scrollIntoView = () => undefined;

  // jsdom has no media queries: behave like a narrow screen without motion preferences.
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }) satisfies MediaQueryList;

  window.IntersectionObserver = class {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds = [];
    observe = () => undefined;
    unobserve = () => undefined;
    disconnect = () => undefined;
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
}

afterEach(() => {
  cleanup();
});
