import { describe, expect, it } from "vitest";
import { jobs } from "./jobs";

describe("Dutch jobs", () => {
  it("keeps (m/v/x) in every title", () => {
    for (const job of jobs) expect(job.title, job.slug).toContain("(m/v/x)");
  });
});
