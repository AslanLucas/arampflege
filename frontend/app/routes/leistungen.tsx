import type { CSSProperties } from "react";
import { ArrowLink } from "../components/ArrowLink/ArrowLink";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { Faq } from "../components/Faq/Faq";
import { ContactPrompt } from "../components/ContactPrompt/ContactPrompt";
import { Container } from "../components/Container/Container";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { ServicePhoto } from "../components/ServicePhoto/ServicePhoto";
import { ServiceShowcase } from "../components/ServiceShowcase/ServiceShowcase";
import { StepList } from "../components/StepList/StepList";
import { serviceBySlug, type Payer, type Service } from "../content/services";
import { useReveal } from "../hooks/useReveal";
import { fill } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import type { Route } from "./+types/leistungen";
import { rich } from "../i18n/terms";
import styles from "./leistungen.module.css";

const collageSlugs = ["grundpflege", "betreuung-und-entlastung", "hauswirtschaft"];

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.services;
  return pageMeta(args, text.title, text.description);
};

function PayerCard({ payer, index }: { payer: Payer; index: number }) {
  const ref = useReveal<HTMLLIElement>(index * 100);
  return (
    <li ref={ref} className={styles.payer}>
      <h3 className={styles.payerName}>{rich(payer.name)}</h3>
      <p className={styles.payerBasis}>{rich(payer.basis)}</p>
      <p className={styles.payerText}>{rich(payer.text)}</p>
    </li>
  );
}

export default function Leistungen() {
  const { careGradeSteps, faq, navigation, pages, payers, services } = useDictionary();
  const text = pages.services;
  const collage = collageSlugs
    .map((slug) => serviceBySlug(services, slug))
    .filter((service): service is Service => service !== undefined);

  return (
    <>
      <div className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div className={styles.heroText}>
            <Breadcrumbs current={text.title} />
            <Eyebrow>{fill(text.eyebrow, { count: services.length })}</Eyebrow>
            <h1 className={styles.title}>{text.title}</h1>
            <p className={styles.lead}>{rich(text.lead)}</p>
            <p className={styles.heroLinks}>
              <ArrowLink to="#kostentraeger">{text.payersHeading}</ArrowLink>
              <ArrowLink to="#pflegegrad">{text.careGradeHeading}</ArrowLink>
            </p>
          </div>
          <div className={styles.collage} aria-hidden="true">
            {collage.map((service, index) => (
              <div key={service.slug} className={styles.collageItem} style={{ "--i": index } as CSSProperties}>
                <ServicePhoto service={service} sizes="(min-width: 60rem) 22vw, 45vw" className={styles.collagePhoto} />
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container>
        <section aria-label={text.listLabel} className={styles.services}>
          <ServiceShowcase services={services} />
        </section>

        <section id="kostentraeger" aria-labelledby="kostentraeger-titel" className={styles.block}>
          <h2 id="kostentraeger-titel">{text.payersHeading}</h2>
          <p className={styles.intro}>{rich(text.payersIntro)}</p>
          <ul className={styles.payers}>
            {payers.map((payer, index) => (
              <PayerCard key={payer.name} payer={payer} index={index} />
            ))}
          </ul>
        </section>

        <section id="pflegegrad" aria-labelledby="pflegegrad-titel" className={styles.block}>
          <h2 id="pflegegrad-titel">{text.careGradeHeading}</h2>
          <p className={styles.intro}>{rich(text.careGradeIntro)}</p>
          <StepList steps={careGradeSteps} />
          <p className={styles.action}>
            <ArrowLink to={navigation.contactForm.to}>{navigation.contactForm.label}</ArrowLink>
          </p>
        </section>

        <section id="fragen" aria-labelledby="fragen-titel" className={styles.block}>
          <h2 id="fragen-titel">{faq.title}</h2>
          <p className={styles.intro}>{rich(faq.intro)}</p>
          <Faq items={faq.items} sourceLabel={faq.sourceLabel} />
        </section>

        <div className={styles.prompt}>
          <ContactPrompt title={text.promptTitle} text={text.promptText} />
        </div>
      </Container>
    </>
  );
}
