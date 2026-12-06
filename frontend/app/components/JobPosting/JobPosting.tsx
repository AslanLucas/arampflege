import { applyPath, type Job } from "../../content/jobs";
import { Breadcrumbs } from "../Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "../ButtonLink/ButtonLink";
import { useDictionary } from "../../i18n/useDictionary";
import { rich } from "../../i18n/terms";
import styles from "./JobPosting.module.css";

type JobPostingProps = {
  job: Job;
};

function Section({ id, title, items, fallback }: { id: string; title: string; items: string[]; fallback: string }) {
  return (
    <section aria-labelledby={id} className={styles.section}>
      <h2 id={id}>{title}</h2>
      {items.length > 0 ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{rich(item)}</li>
          ))}
        </ul>
      ) : (
        <p>{fallback}</p>
      )}
    </section>
  );
}

export function JobPosting({ job }: JobPostingProps) {
  const text = useDictionary().ui.jobPosting;

  return (
    <div className={styles.posting}>
      <Breadcrumbs trail={[{ label: text.careers, to: "/karriere" }]} current={job.title} />
      <h1>
        {rich(job.title)}
        {job.subtitle && (
          <>
            {/* The dash keeps the heading a sentence for screen readers; visually the line break separates. */}
            <span className="visually-hidden"> – </span>
            <span className={styles.subtitle}>{job.subtitle}</span>
          </>
        )}
      </h1>
      <p className={styles.intro}>{rich(job.intro)}</p>
      <dl className={styles.facts}>
        <div>
          <dt>{text.scope}</dt>
          <dd>{job.scope}</dd>
        </div>
        <div>
          <dt>{text.location}</dt>
          <dd>{job.location}</dd>
        </div>
      </dl>
      <p>
        <ButtonLink to={applyPath(job.slug)}>{text.apply}</ButtonLink>
      </p>

      {job.draft && <p className={styles.note}>[[ENTWURF: Aufgaben und Voraussetzungen vom Kunden prüfen]]</p>}
      <Section id="aufgaben" title={text.tasks} items={job.tasks} fallback="[[INHALT FEHLT: Aufgaben]]" />
      <Section
        id="voraussetzungen"
        title={text.requirements}
        items={job.requirements}
        fallback="[[INHALT FEHLT: Voraussetzungen]]"
      />
      <Section
        id="angebot"
        title={text.offer}
        items={job.offer}
        fallback="[[INHALT FEHLT: Arbeitsbedingungen vom Kunden bestätigen]]"
      />

      <p className={styles.closing}>
        <ButtonLink to={applyPath(job.slug)}>{text.apply}</ButtonLink>
      </p>
    </div>
  );
}
