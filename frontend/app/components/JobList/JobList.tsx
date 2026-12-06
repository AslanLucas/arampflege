import { jobListTitle, jobPath, type Job } from "../../content/jobs";
import { ArrowRightIcon } from "../Icon/icons";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { rich } from "../../i18n/terms";
import styles from "./JobList.module.css";

type JobListProps = {
  jobs: Job[];
};

export function JobList({ jobs }: JobListProps) {
  return (
    <ul className={styles.list}>
      {jobs.map((job) => (
        <li key={job.slug} className={styles.item}>
          <h3 className={styles.title}>
            <LocaleLink to={jobPath(job)} className={styles.link}>
              {rich(jobListTitle(job))}
              <ArrowRightIcon size={20} />
            </LocaleLink>
          </h3>
          <p className={styles.meta}>
            {job.scope} · {job.location}
          </p>
        </li>
      ))}
    </ul>
  );
}
