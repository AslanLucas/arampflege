import { describe, expect, it } from "vitest";
import { INITIATIVE } from "../../content/jobs";
import { jobs } from "./jobs";

describe("jobs content", () => {
  it("uses unique slugs that the API accepts", () => {
    const slugs = jobs.map((job) => job.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]{1,80}$/);
      expect(slug).not.toBe(INITIATIVE);
    }
  });

  it("keeps (m/w/d) in every title and has no open placeholders", () => {
    for (const job of jobs) {
      expect(job.title, job.slug).toContain("(m/w/d)");
      expect(JSON.stringify(job), job.slug).not.toMatch(/INHALT FEHLT|ENTWURF/);
    }
  });
});
