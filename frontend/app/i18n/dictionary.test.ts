// @vitest-environment node
import { describe, expect, it } from "vitest";
import { builtLocales, localeData } from "./dictionary";
import { localeInfo } from "./locales";

describe("builtLocales", () => {
  it("builds published languages only, unless drafts are enabled", () => {
    expect(builtLocales(false).every((locale) => localeInfo[locale].published)).toBe(true);
    expect(builtLocales(false)[0]).toBe("de");
    expect(builtLocales(true)).toEqual(expect.arrayContaining(builtLocales(false)));
  });
});

describe("localeData", () => {
  it("gives a page its language, direction and texts", () => {
    const data = localeData("de");
    expect(data).toMatchObject({ locale: "de", dir: "ltr" });
    expect(data.dictionary.ui.header.menu).toBe("Menü");
  });
});
