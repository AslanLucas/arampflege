// Job postings maintained as website content (see backend/AGENTS.md). Only real postings
// confirmed by the client go here; remove them as soon as a position is filled.
// The texts are in app/i18n/<locale>/jobs.ts.

export type Job = {
  slug: string;
  /** Title with "(m/w/d)"; also the breadcrumb, page title and value in the application form. */
  title: string;
  /** Optional addition: "Title, subtitle" in the list, a second line under the heading of the posting. */
  subtitle?: string;
  /** Short welcome text under the heading. */
  intro: string;
  /** e.g. "Teilzeit, 20 Stunden pro Woche" */
  scope: string;
  location: string;
  tasks: string[];
  requirements: string[];
  /** Only conditions the client has confirmed; never invented benefits or salaries. */
  offer: string[];
  /** True while tasks and requirements are unreviewed drafts. */
  draft: boolean;
};

export const INITIATIVE = "initiativ";

/** "Title, subtitle" for lists and running text. */
export function jobListTitle(job: Job, separator = ", "): string {
  return job.subtitle ? `${job.title}${separator}${job.subtitle}` : job.title;
}

export function jobPath(job: Job): string {
  return `/karriere/${job.slug}`;
}

export function applyPath(slug?: string): string {
  return slug ? `/karriere/bewerben?stelle=${encodeURIComponent(slug)}` : "/karriere/bewerben";
}

export function jobBySlug(jobs: Job[], slug: string | null | undefined): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}
