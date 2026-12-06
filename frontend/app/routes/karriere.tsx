import { ArrowLink } from "../components/ArrowLink/ArrowLink";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "../components/ButtonLink/ButtonLink";
import { ContactPrompt } from "../components/ContactPrompt/ContactPrompt";
import { Container } from "../components/Container/Container";
import { EmployerPromises } from "../components/EmployerPromises/EmployerPromises";
import { JobList } from "../components/JobList/JobList";
import { applyPath } from "../content/jobs";
import { site } from "../content/site";
import { fillNodes } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import type { Route } from "./+types/karriere";
import { rich } from "../i18n/terms";
import styles from "./karriere.module.css";

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.careers;
  return pageMeta(args, text.title, text.description);
};

export default function Karriere() {
  const { careers, jobs, pages } = useDictionary();
  const text = pages.careers;

  return (
    <Container className={styles.page}>
      <Breadcrumbs current={text.title} />
      <div className={styles.intro}>
        <div>
          <h1>{text.title}</h1>
          <p className={styles.lead}>{rich(careers.intro)}</p>
        </div>
        {/* Stock photo, exception from AGENTS.md (decision 2026-10-22); licence in public/images/karriere/ */}
        <picture className={styles.photo}>
          <source
            type="image/avif"
            srcSet="/images/karriere/bewerbungsgespraech-640.avif 640w, /images/karriere/bewerbungsgespraech-1064.avif 1064w"
            sizes="(min-width: 60rem) 40vw, 100vw"
          />
          <img
            src="/images/karriere/bewerbungsgespraech-640.webp"
            srcSet="/images/karriere/bewerbungsgespraech-640.webp 640w, /images/karriere/bewerbungsgespraech-1064.webp 1064w"
            sizes="(min-width: 60rem) 40vw, 100vw"
            width={1064}
            height={709}
            alt={text.photoAlt}
            decoding="async"
          />
        </picture>
      </div>

      <div className={styles.wide}>
        <EmployerPromises />
      </div>

      <section aria-labelledby="offene-stellen" className={styles.section}>
        <h2 id="offene-stellen">{text.openingsHeading}</h2>
        {jobs.length > 0 ? (
          <>
            <JobList jobs={jobs} />
            <p className={styles.action}>
              <ArrowLink to={applyPath()}>{text.initiative}</ArrowLink>
            </p>
          </>
        ) : (
          <>
            <p>[[INHALT FEHLT: aktuelle Stellen]]</p>
            <p>{text.noOpenings}</p>
            <p className={styles.action}>
              <ButtonLink to={applyPath()}>{text.initiative}</ButtonLink>
            </p>
          </>
        )}
      </section>

      <section aria-labelledby="so-bewerben" className={styles.section}>
        <h2 id="so-bewerben">{text.howHeading}</h2>
        <p>{text.howText}</p>
        <p>{fillNodes(text.byEmail, { email: <a href={site.email.href}>{site.email.display}</a> })}</p>
      </section>

      <div className={styles.prompt}>
        <ContactPrompt title={text.promptTitle} text={text.promptText} />
      </div>
    </Container>
  );
}
