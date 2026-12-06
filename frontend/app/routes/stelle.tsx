import { useLocation, type MetaFunction } from "react-router";
import { Container } from "../components/Container/Container";
import { JobPosting } from "../components/JobPosting/JobPosting";
import { jobBySlug, jobListTitle, type Job } from "../content/jobs";
import { fill } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";

// routes.ts registers this module once per job, so every path has a matching job.
function jobAt(jobs: Job[], pathname: string): Job {
  const job = jobBySlug(jobs, pathname.split("/").filter(Boolean).pop());
  if (!job) {
    throw new Error(`No job for path ${pathname}`);
  }
  return job;
}

// Generic type: without any jobs this module is not registered, so no route types are generated.
export const meta: MetaFunction = (args) => {
  const { common, jobs, pages } = metaDictionary(args);
  const job = jobAt(jobs, args.location.pathname);
  return pageMeta(
    args,
    job.title,
    fill(pages.job.description, { title: jobListTitle(job, common.listSeparator), scope: job.scope, location: job.location }),
  );
};

export default function Stelle() {
  const { jobs } = useDictionary();

  return (
    <Container>
      <JobPosting job={jobAt(jobs, useLocation().pathname)} />
    </Container>
  );
}
