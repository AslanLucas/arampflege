import { describe, expect, it } from "vitest";
import { de } from "./de";
import { ar } from "./ar";
import { en } from "./en";
import { nl } from "./nl";
import { ru } from "./ru";
import { tr } from "./tr";
import type { Dictionary } from "./dictionary";
import { plain } from "./terms";

// Every translation must keep what the code relies on: the same list lengths, the same slugs,
// links and icons, and the same placeholders. The type checks the keys; this checks the values.

const translations: Record<string, Dictionary> = { en, nl, tr, ru, ar };

/** Values that are identifiers, not text: they must be the same in every language. */
const identityKeys = new Set(["to", "icon", "slug", "src"]);
/** "value" is an option value sent to the API (e.g. "pflegefachkraft") or, in facts, visible text. */
const isIdentity = (key: string, source: string) =>
  identityKeys.has(key) || (key === "value" && /^[a-z0-9-]+$/.test(source));

const placeholders = (text: string) => [...plain(text).matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();

function compare(source: unknown, translation: unknown, path: string, problems: string[]) {
  if (Array.isArray(source)) {
    if (!Array.isArray(translation) || translation.length !== source.length) {
      problems.push(`${path}: list length differs`);
      return;
    }
    source.forEach((item, index) => {
      compare(item, translation[index], `${path}[${String(index)}]`, problems);
    });
  } else if (source !== null && typeof source === "object") {
    for (const [key, value] of Object.entries(source)) {
      compare(value, (translation as Record<string, unknown>)[key], `${path}.${key}`, problems);
    }
  } else if (typeof source === "string" && typeof translation === "string") {
    const key = path.split(".").pop()?.replace(/\[\d+\]$/, "") ?? "";
    if (isIdentity(key, source) && translation !== source) problems.push(`${path}: must stay "${source}"`);
    if (placeholders(source).join() !== placeholders(translation).join()) {
      problems.push(`${path}: placeholders differ`);
    }
    if (source !== "" && translation.trim() === "") problems.push(`${path}: empty`);
  } else if (translation !== source) {
    problems.push(`${path}: must stay ${String(source)}`);
  }
}

describe.each(Object.entries(translations))("%s dictionary", (locale, dictionary) => {
  it("keeps lists, identifiers and placeholders of the German source", () => {
    const problems: string[] = [];
    compare(de, dictionary, locale, problems);
    expect(problems).toEqual([]);
  });

  it("marks German terms correctly", () => {
    const text = JSON.stringify(dictionary);
    // A term marker must be closed and must not be nested or empty.
    expect(text).not.toMatch(/\{de:[^}]*\{|\{de:\}/);
    expect(plain(text)).not.toContain("{de:");
  });
});
