import { fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { de } from "../../i18n/de";
import type { Locale } from "../../i18n/locales";
import { LanguageHint } from "./LanguageHint";

const state = vi.hoisted(() => ({ locale: "de", locales: ["de", "en"] as string[] }));

vi.mock("../../i18n/useDictionary", () => ({
  useDictionary: () => de,
  useLocale: () => state.locale,
  useLocaleData: () => ({ locale: state.locale, dir: "ltr", dictionary: de, locales: state.locales }),
}));

window.ResizeObserver = class {
  observe = () => undefined;
  unobserve = () => undefined;
  disconnect = () => undefined;
};

function renderAt(path: string, locale: Locale, browserLanguages: string[]) {
  state.locale = locale;
  vi.spyOn(navigator, "languages", "get").mockReturnValue(browserLanguages);
  const Stub = createRoutesStub([
    {
      path: "*",
      Component: () => (
        <>
          <LanguageHint />
          <header>
            <a href="/">Start</a>
          </header>
        </>
      ),
    },
  ]);
  render(<Stub initialEntries={[path]} />);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("LanguageHint", () => {
  it("offers the same page in the browser's language, written in that language", async () => {
    renderAt("/leistungen", "de", ["en-GB", "de"]);

    const hint = await screen.findByRole("complementary", { name: "Language" });
    expect(hint).toHaveAttribute("lang", "en");
    expect(hint).toHaveTextContent("This page is also available in English.");
    expect(screen.getByRole("link", { name: "Switch to English" })).toHaveAttribute("href", "/en/leistungen");
  });

  it("points English pages to German for German browsers", async () => {
    renderAt("/en/kontakt", "en", ["de-DE"]);

    expect(await screen.findByRole("link", { name: "Zur deutschen Fassung" })).toHaveAttribute("href", "/kontakt");
  });

  it("stays away when the page is in the browser's first available language", () => {
    renderAt("/", "de", ["de-DE", "en"]);
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });

  it("stays away for languages this build does not have", () => {
    renderAt("/", "de", ["fr-FR"]);
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });

  it("closes without storing anything", async () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    renderAt("/", "de", ["en"]);

    fireEvent.click(await screen.findByRole("button", { name: "Close this note" }));

    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
    expect(setItem).not.toHaveBeenCalled();
    expect(document.cookie).toBe("");
  });
});
