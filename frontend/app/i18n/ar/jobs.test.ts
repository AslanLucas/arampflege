import { describe, expect, it } from "vitest";
import { jobs } from "./jobs";

describe("Arabic jobs", () => {
  it("spells out (m/w/d) in every title", () => {
    for (const job of jobs) expect(job.title, job.slug).toContain("(ذكر/أنثى/متنوع)");
  });
});
