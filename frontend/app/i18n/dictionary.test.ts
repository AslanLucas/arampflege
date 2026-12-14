// @vitest-environment node
import { describe, expect, it } from "vitest";
import { builtLocales, draftsEnabled, localeData } from "./dictionary";
import { localeInfo } from "./locales";

describe("builtLocales", () => {
  it("builds published languages only, unless drafts are enabled", () => {
    expect(builtLocales(false).every((locale) => localeInfo[locale].published)).toBe(true);
    expect(builtLocales(false)[0]).toBe("de");
    expect(builtLocales(true)).toEqual(expect.arrayContaining(builtLocales(false)));
  });

  it("keeps the unreviewed English draft out of a production build", () => {
    expect(builtLocales(false)).not.toContain("en");
    expect(builtLocales(true)).toContain("en");
  });
});

describe("draftsEnabled", () => {
  it("turns drafts on with I18N_DRAFTS=1 or on a Vercel preview build, and off otherwise", () => {
    expect(draftsEnabled({ I18N_DRAFTS: "1" })).toBe(true);
    expect(draftsEnabled({ VERCEL: "1" })).toBe(true);
    expect(draftsEnabled({})).toBe(false);
    expect(draftsEnabled({ I18N_DRAFTS: "0" })).toBe(false);
  });
});

describe("localeData", () => {
  it("gives a page its language, direction and texts", () => {
    const data = localeData("de");
    expect(data).toMatchObject({ locale: "de", dir: "ltr" });
    expect(data.dictionary.ui.header.menu).toBe("Menü");
  });
});
