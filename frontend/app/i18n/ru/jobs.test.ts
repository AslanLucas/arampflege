import { describe, expect, it } from "vitest";
import { jobs } from "./jobs";

describe("Russian jobs", () => {
  it("keeps (м/ж/д) in every title", () => {
    for (const job of jobs) expect(job.title, job.slug).toContain("(м/ж/д)");
  });
});
