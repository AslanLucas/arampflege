import type { CSSProperties, ReactNode } from "react";
import { useLocation } from "react-router";
import { ArrowLink } from "../components/ArrowLink/ArrowLink";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "../components/ButtonLink/ButtonLink";
import { ContactPrompt } from "../components/ContactPrompt/ContactPrompt";
import { Container } from "../components/Container/Container";
import { CostsInfo } from "../components/CostsInfo/CostsInfo";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { LottieScene } from "../components/LottieScene/LottieScene";
import { CheckIcon, PhoneIcon } from "../components/Icon/icons";
import { OnThisPage, type PageSection } from "../components/OnThisPage/OnThisPage";
import { ServiceList } from "../components/ServiceList/ServiceList";
import { ServicePhoto } from "../components/ServicePhoto/ServicePhoto";
import { serviceBySlug, type Service } from "../content/services";
import { site } from "../content/site";
import { useReveal } from "../hooks/useReveal";
import { fill } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import type { Route } from "./+types/leistung";
import { rich } from "../i18n/terms";
import styles from "./leistung.module.css";

// routes.ts registers this module once per service, so every path has a matching service.
function serviceAt(services: Service[], pathname: string): Service {
  const service = serviceBySlug(services, pathname.split("/").filter(Boolean).pop());
  if (!service) {
    throw new Error(`No service for path ${pathname}`);
  }
  return service;
}

export const meta: Route.MetaFunction = (args) => {
  const { pages, services } = metaDictionary(args);
  const service = serviceAt(services, args.location.pathname);
  return pageMeta(args, service.name, fill(pages.service.description, { summary: service.summary }));
};

type ContentSectionProps = {
  section: PageSection;
  children: ReactNode;
};

function ContentSection({ section, children }: ContentSectionProps) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-titel`} className={styles.section}>
      <h2 id={`${section.id}-titel`}>{section.label}</h2>
      {children}
    </section>
  );
}

/** Scope as a checklist whose items appear one after another. */
function ScopeList({ items }: { items: string[] }) {
  const ref = useReveal<HTMLUListElement>();
  return (
    <ul ref={ref} className={styles.checks}>
      {items.map((item, index) => (
        <li key={item} style={{ "--n": index } as CSSProperties}>
          <span className={styles.check} aria-hidden="true">
            <CheckIcon size={16} />
          </span>
          {rich(item)}
        </li>
      ))}
    </ul>
  );
}

/** Application steps on a vertical line that draws itself when it scrolls into view. */
function Timeline({ steps }: { steps: string[] }) {
  const ref = useReveal<HTMLOListElement>();
  return (
    <ol ref={ref} className={styles.timeline}>
      {steps.map((step, index) => (
        <li key={step} style={{ "--n": index } as CSSProperties}>
          {rich(step)}
        </li>
      ))}
    </ol>
  );
}

export default function Leistung() {
  const { common, navigation, pages, services } = useDictionary();
  const text = pages.service;
  const sections = {
    audience: { id: "fuer-wen", label: text.sections.audience },
    scope: { id: "leistungsumfang", label: text.sections.scope },
    costs: { id: "kosten", label: text.sections.costs },
    application: { id: "antrag", label: text.sections.application },
  } satisfies Record<string, PageSection>;
  const service = serviceAt(services, useLocation().pathname);
  const position = services.indexOf(service) + 1;
  const otherServices = services.filter((candidate) => candidate.slug !== service.slug);

  return (
    <>
      <div className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div className={styles.heroText}>
            <Breadcrumbs trail={[{ label: pages.services.title, to: "/leistungen" }]} current={service.name} />
            <Eyebrow>{fill(text.position, { position, count: services.length })}</Eyebrow>
            <h1 className={styles.title}>{rich(service.name)}</h1>
            <p className={styles.lead}>{rich(service.summary)}</p>
            <div className={styles.actions}>
              <ButtonLink to={site.phone.href}>
                <PhoneIcon />
                {fill(common.callNumber, { phone: site.phone.display })}
              </ButtonLink>
              <ArrowLink to={navigation.contactForm.to}>{navigation.contactForm.label}</ArrowLink>
            </div>
          </div>
          {service.heroAnimation ? (
            <LottieScene {...service.heroAnimation} className={styles.heroScene} />
          ) : (
            <div className={styles.heroMedia}>
              <ServicePhoto service={service} sizes="(min-width: 60rem) 45vw, 100vw" priority className={styles.heroPhoto} />
            </div>
          )}
        </Container>
      </div>

      <Container>
        <dl className={styles.facts} aria-label={text.factsLabel}>
          {service.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{rich(fact.value)}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <OnThisPage sections={Object.values(sections)} />
          </aside>

          <div className={styles.content}>
            <ContentSection section={sections.audience}>
              <p className={styles.audience}>{rich(service.audience)}</p>
            </ContentSection>

            <ContentSection section={sections.scope}>
              <ScopeList items={service.scope} />
            </ContentSection>

            <ContentSection section={sections.costs}>
              <div className={styles.costs}>
                <CostsInfo costs={service.costs} />
              </div>
            </ContentSection>

            <ContentSection section={sections.application}>
              <Timeline steps={service.application} />
            </ContentSection>

            <div className={styles.prompt}>
              <ContactPrompt title={fill(text.promptTitle, { name: service.name })} text={text.promptText} />
            </div>
          </div>
        </div>

        <section aria-labelledby="weitere-leistungen" className={styles.more}>
          <h2 id="weitere-leistungen">{text.more}</h2>
          <ServiceList services={otherServices} headingLevel="h3" showPhotos />
        </section>
      </Container>
    </>
  );
}
