import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { de } from "../../i18n/de";
import type { Locale } from "../../i18n/locales";
import { LanguageSwitcher } from "./LanguageSwitcher";

const state = vi.hoisted(() => ({ locale: "de", locales: ["de"] as string[] }));

vi.mock("../../i18n/useDictionary", () => ({
  useDictionary: () => de,
  useLocale: () => state.locale,
  useLocaleData: () => ({ locale: state.locale, dir: "ltr", dictionary: de, locales: state.locales }),
}));

function renderAt(path: string, locale: Locale, locales: Locale[]) {
  state.locale = locale;
  state.locales = locales;
  const Stub = createRoutesStub([{ path: "*", Component: LanguageSwitcher }]);
  return render(<Stub initialEntries={[path]} />);
}

describe("LanguageSwitcher", () => {
  it("is not shown when the build has one language only", () => {
    const { container } = renderAt("/kontakt", "de", ["de"]);
    expect(container).toBeEmptyDOMElement();
  });

  it("links to the same page in every language, in that language", () => {
    renderAt("/en/leistungen/grundpflege", "en", ["de", "en", "ar"]);

    const german = screen.getByRole("link", { name: "Deutsch" });
    expect(german).toHaveAttribute("href", "/leistungen/grundpflege");
    expect(german).toHaveAttribute("lang", "de");
    expect(german).toHaveAttribute("hreflang", "de");
    expect(german).not.toHaveAttribute("aria-current");

    const english = screen.getByRole("link", { name: "English" });
    expect(english).toHaveAttribute("href", "/en/leistungen/grundpflege");
    expect(english).toHaveAttribute("aria-current", "true");

    const arabic = screen.getByRole("link", { name: "العربية" });
    expect(arabic).toHaveAttribute("href", "/ar/leistungen/grundpflege");
    expect(arabic).toHaveAttribute("dir", "rtl");
  });

  it("names the current language in the button", () => {
    renderAt("/", "de", ["de", "en"]);
    // The code ("DE") is the visible text on phones, the name on wider screens; CSS hides one.
    expect(screen.getByText("Sprache:", { exact: false }).closest("summary")).toHaveTextContent("Sprache:DEDeutsch");
  });

  it("closes on Escape and returns focus to the button", async () => {
    renderAt("/", "de", ["de", "en"]);
    const summary = screen.getByText("DE").closest("summary");
    const details = summary?.closest("details");
    if (!summary || !details) {
      throw new Error("switcher not rendered");
    }

    details.open = true;
    fireEvent(details, new Event("toggle"));
    await waitFor(() => {
      expect(details.open).toBe(true);
    });

    fireEvent.keyDown(document, { key: "Escape" });
    expect(details.open).toBe(false);
    expect(summary).toHaveFocus();
  });
});
