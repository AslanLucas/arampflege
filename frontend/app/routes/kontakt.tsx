import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ContactPanel } from "../components/ContactPanel/ContactPanel";
import { Container } from "../components/Container/Container";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { site } from "../content/site";
import { ContactForm } from "../features/contact/ContactForm";
import { pageMeta } from "../meta";
import { StoreProvider } from "../store/StoreProvider";
import type { Route } from "./+types/kontakt";
import styles from "./formPage.module.css";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    "Kontakt",
    `Telefon, E-Mail und Anschrift der ${site.legalName} in ${site.region}, Bürozeiten ${site.officeHours}. Schreiben Sie uns oder vereinbaren Sie ein kostenloses Erstgespräch.`,
    location.pathname,
  );

export default function Kontakt() {
  return (
    <Container>
      <Breadcrumbs current="Kontakt" />
      <header className={styles.pageIntro}>
        <Eyebrow>Kontakt</Eyebrow>
        <h1>Sprechen Sie mit uns</h1>
        <p className={styles.lead}>
          Rufen Sie an oder schreiben Sie uns. Wir besprechen mit Ihnen, welche Unterstützung Sie brauchen.
        </p>
      </header>
      <div className={styles.contactGrid}>
        <section aria-labelledby="erreichbarkeit" className={styles.details}>
          <h2 id="erreichbarkeit" className={styles.columnTitle}>
            Telefon, E-Mail und Adresse
          </h2>
          <ContactPanel />
        </section>

        <section aria-labelledby="nachricht" className={styles.formCard}>
          <h2 id="nachricht" className={styles.sectionTitle}>
            Schreiben Sie uns
          </h2>
          <p className={styles.formIntro}>
            Schreiben Sie kurz, worum es geht. Wir melden uns {site.replyBy}.
          </p>
          <StoreProvider>
            <ContactForm />
          </StoreProvider>
        </section>
      </div>
    </Container>
  );
}
