import { ContactPanel } from "../components/ContactPanel/ContactPanel";
import { ServiceAreaMap } from "../components/ServiceAreaMap/ServiceAreaMap";
import { ArrowLink } from "../components/ArrowLink/ArrowLink";
import { ButtonLink } from "../components/ButtonLink/ButtonLink";
import { Container } from "../components/Container/Container";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { HeroVideo } from "../components/HeroVideo/HeroVideo";
import { ArrowRightIcon, PhoneIcon } from "../components/Icon/icons";
import { PhotoPlaceholder } from "../components/PhotoPlaceholder/PhotoPlaceholder";
import { Reveal } from "../components/Reveal/Reveal";
import { Section } from "../components/Section/Section";
import { ServiceCards } from "../components/ServiceCards/ServiceCards";
import { StepList } from "../components/StepList/StepList";
import { site } from "../content/site";
import { fill } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import type { Route } from "./+types/home";
import { LocaleLink } from "../components/LocaleLink/LocaleLink";
import { rich } from "../i18n/terms";
import styles from "./home.module.css";

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.home;
  return pageMeta(args, text.title, text.description);
};

const heroClips = ["/videos/pflege-1.mp4", "/videos/pflege-2.mp4", "/videos/pflege-3.mp4"];

export default function Home() {
  const { common, home, navigation, pages, services, siteTexts } = useDictionary();
  const { areaTeaser, careerTeaser, careProcess, contactTeaser, hero, servicesTeaser, teamTeaser } = home;
  const { contactForm, firstConsultation } = navigation;
  const text = pages.home;
  const callNumber = fill(common.callNumber, { phone: site.phone.display });

  return (
    <>
      <div className={styles.hero} data-surface="brand">
        <HeroVideo clips={heroClips} poster="/videos/pflege-1-poster.webp" />
        <Container className={styles.heroGrid}>
          <div className={styles.heroText}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className={styles.heroTitle}>{hero.title}</h1>
            <p className={styles.lead}>{rich(hero.lead)}</p>
            <div className={styles.actions}>
              <ButtonLink to={site.phone.href} variant="inverse" size="large">
                <PhoneIcon />
                {callNumber}
              </ButtonLink>
              <LocaleLink to={firstConsultation.to} className={styles.consult}>
                {firstConsultation.label}
                <ArrowRightIcon size={18} />
              </LocaleLink>
            </div>
            <dl className={styles.availabilityList} aria-label={text.availability}>
              <div>
                <dt>{text.officeHours}</dt>
                <dd>{siteTexts.officeHours}</dd>
              </div>
            </dl>
          </div>
          {/* Decorative: the header already shows the logo. Only on wide screens, where the space is free;
              "lazy" keeps phones, where it is hidden, from loading it at all. */}
          <div className={styles.heroLogo} aria-hidden="true">
            <img
              src="/images/logo-aram-320.png"
              width={320}
              height={320}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.heroLogoImage}
            />
          </div>
        </Container>
      </div>

      <Section id="leistungen" title={servicesTeaser.title} intro={<p>{rich(servicesTeaser.intro)}</p>}>
        <ServiceCards services={services} />
        <p className={styles.sectionAction}>
          <ArrowLink to="/leistungen">{text.allServices}</ArrowLink>
        </p>
      </Section>

      <Section id="einsatzgebiet" title={areaTeaser.title} className={styles.areaGrid}>
        {(heading) => (
          <>
            <div className={styles.areaMedia}>
              <ServiceAreaMap listPosition="hidden" />
            </div>
            <div className={styles.areaText}>
              <Eyebrow>{areaTeaser.eyebrow}</Eyebrow>
              {heading}
              <p className={styles.areaLead}>{areaTeaser.text}</p>
              <p>{areaTeaser.note}</p>
              <div className={styles.areaActions}>
                <ButtonLink to="/einsatzgebiet">{text.areaLink}</ButtonLink>
                <a href={site.phone.href} className={styles.areaPhone}>
                  {callNumber}
                </a>
              </div>
            </div>
          </>
        )}
      </Section>

      <Section
        id="ablauf"
        title={careProcess.title}
        tone="alt"
      >
        <StepList steps={careProcess.steps} />
        <p className={styles.sectionAction}>
          <ButtonLink to={firstConsultation.to}>{firstConsultation.label}</ButtonLink>
        </p>
      </Section>

      <Section id="team" title={teamTeaser.title} className={styles.teamGrid}>
        {(heading) => (
          <>
            <Reveal className={styles.teamPhoto}>
              <PhotoPlaceholder motif={teamTeaser.photo} ratio="5 / 4" />
            </Reveal>
            <Reveal className={styles.teamText} delayMs={120}>
              <Eyebrow>{teamTeaser.eyebrow}</Eyebrow>
              {heading}
              <p className={styles.teamQuote}>{rich(teamTeaser.text)}</p>
              <p className={styles.teamDetail}>{teamTeaser.detail}</p>
              <ArrowLink to="/ueber-uns">{text.teamLink}</ArrowLink>
            </Reveal>
          </>
        )}
      </Section>

      <Section id="karriere" title={careerTeaser.title} flushTop>
        {(heading) => (
          <Reveal>
            <div className={styles.careerPanel} data-surface="brand">
            <div className={styles.careerText}>
              <Eyebrow>{text.careerEyebrow}</Eyebrow>
              {heading}
              <p>{rich(careerTeaser.text)}</p>
            </div>
            <ButtonLink to="/karriere" variant="inverse">
              {text.careerLink}
            </ButtonLink>
            </div>
          </Reveal>
        )}
      </Section>

      <Section id="kontakt" title={contactTeaser.title} tone="alt" className={styles.contactGrid}>
        {(heading) => (
          <>
            <div className={styles.contactText}>
              <Eyebrow>{contactTeaser.eyebrow}</Eyebrow>
              {heading}
              <p className={styles.contactLead}>{rich(contactTeaser.text)}</p>
              <div className={styles.contactActions}>
                <ButtonLink to={contactForm.to}>{contactForm.label}</ButtonLink>
              </div>
            </div>
            <ContactPanel />
          </>
        )}
      </Section>
    </>
  );
}
