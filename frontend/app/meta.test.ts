import { describe, expect, it } from "vitest";
import { site } from "./content/site";
import { absoluteUrl, pageMeta } from "./meta";

function find(meta: ReturnType<typeof pageMeta>, key: string, value: string) {
  return meta.find((entry) => (entry as Record<string, unknown>)[key] === value) as Record<string, string> | undefined;
}

describe("pageMeta", () => {
  const meta = pageMeta("Kontakt", "So erreichen Sie uns.", "/kontakt/");

  it("ends every title with the company name", () => {
    expect(meta[0]).toEqual({ title: `Kontakt – ${site.legalName}` });
  });

  it("names the canonical URL on the production domain without a trailing slash", () => {
    expect(find(meta, "rel", "canonical")?.href).toBe(`${site.url}/kontakt`);
    expect(find(meta, "property", "og:url")?.content).toBe(`${site.url}/kontakt`);
    expect(absoluteUrl("/")).toBe(`${site.url}/`);
  });

  it("describes the link preview with title, text and an absolute image URL", () => {
    expect(find(meta, "property", "og:title")?.content).toBe(`Kontakt – ${site.legalName}`);
    expect(find(meta, "property", "og:description")?.content).toBe("So erreichen Sie uns.");
    expect(find(meta, "property", "og:image")?.content).toMatch(/^https:\/\/arampflege\.de\/images\/og\/.+\.jpg$/);
    expect(find(meta, "property", "og:image:alt")?.content).toBeTruthy();
    expect(find(meta, "name", "twitter:card")?.content).toBe("summary_large_image");
  });
});
