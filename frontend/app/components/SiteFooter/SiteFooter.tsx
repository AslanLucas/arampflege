import { site } from "../../content/site";
import { Container } from "../Container/Container";
import { DetailList } from "../DetailList/DetailList";
import { PostalAddress } from "../PostalAddress/PostalAddress";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { useDictionary } from "../../i18n/useDictionary";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const { navigation, siteTexts, ui } = useDictionary();
  const text = ui.footer;

  return (
    <footer className={styles.footer} data-surface="brand">
      <Container className={styles.grid}>
        <section aria-labelledby="footer-kontakt" className={styles.contact}>
          <p className={styles.wordmark}>
            <span className={styles.name}>{site.name}</span>
            <span className={styles.tagline}>{siteTexts.tagline}</span>
          </p>
          <h2 id="footer-kontakt" className={styles.heading}>
            {text.contactHeading}
          </h2>
          <PostalAddress />
          <DetailList
            details={[
              {
                term: text.phone,
                description: (
                  <a href={site.phone.href} className={styles.numeric}>
                    {site.phone.display}
                  </a>
                ),
              },
              { term: text.email, description: <a href={site.email.href}>{site.email.display}</a> },
              { term: text.officeHours, description: siteTexts.officeHours },
            ]}
          />
          <p>
            <LocaleLink to={navigation.contactForm.to}>{navigation.contactForm.label}</LocaleLink>
          </p>
        </section>

        <nav id="seitennavigation" aria-labelledby="footer-seiten" className={styles.pages}>
          <h2 id="footer-seiten" className={styles.heading}>
            {text.pagesHeading}
          </h2>
          <ul className={styles.list}>
            {navigation.main.map((item) => (
              <li key={item.to}>
                <LocaleLink to={item.to}>{item.label}</LocaleLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-rechtliches" className={styles.legal}>
          <h2 id="footer-rechtliches" className={styles.heading}>
            {text.legalHeading}
          </h2>
          <ul className={styles.list}>
            {navigation.legal.map((item) => (
              <li key={item.to}>
                <LocaleLink to={item.to}>{item.label}</LocaleLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Decorative: the name is already written out above */}
        <div className={styles.logo} aria-hidden="true">
          <img
            src="/images/logo-aram-160.png"
            srcSet="/images/logo-aram-160.png 1x, /images/logo-aram-320.png 2x"
            width={160}
            height={160}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </Container>

      {/* Credit requested by the client; eulah.de is only contacted on click */}
      <Container className={styles.credit}>
        <a href="https://eulah.de" lang="en" dir="ltr" className={styles.creditLink}>
          <span className={styles.creditLabel}>{text.credit}</span>
          <span className={styles.creditName}>Eulah IT</span>
          <span aria-hidden="true">↗</span>
        </a>
      </Container>
    </footer>
  );
}
