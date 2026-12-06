import { describe, expect, it } from "vitest";
import { jobs } from "./jobs";

describe("Turkish jobs", () => {
  it("keeps (k/e/d) in every title", () => {
    for (const job of jobs) expect(job.title, job.slug).toContain("(k/e/d)");
  });
});
