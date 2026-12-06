import { describe, expect, it } from "vitest";
import { jobs } from "./jobs";

describe("English jobs", () => {
  it("keeps (m/f/d) in every title", () => {
    for (const job of jobs) expect(job.title, job.slug).toContain("(m/f/d)");
  });
});
