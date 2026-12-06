import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ContactPanel } from "../components/ContactPanel/ContactPanel";
import { Container } from "../components/Container/Container";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { ContactForm } from "../features/contact/ContactForm";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import { StoreProvider } from "../store/StoreProvider";
import type { Route } from "./+types/kontakt";
import styles from "./formPage.module.css";

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.contact;
  return pageMeta(args, text.title, text.description);
};

export default function Kontakt() {
  const text = useDictionary().pages.contact;

  return (
    <Container>
      <Breadcrumbs current={text.title} />
      <header className={styles.pageIntro}>
        <Eyebrow>{text.eyebrow}</Eyebrow>
        <h1>{text.heading}</h1>
        <p className={styles.lead}>{text.lead}</p>
      </header>
      <div className={styles.contactGrid}>
        <section aria-labelledby="erreichbarkeit" className={styles.details}>
          <h2 id="erreichbarkeit" className={styles.columnTitle}>
            {text.detailsHeading}
          </h2>
          <ContactPanel />
        </section>

        <section aria-labelledby="nachricht" className={styles.formCard}>
          <h2 id="nachricht" className={styles.sectionTitle}>
            {text.formHeading}
          </h2>
          <p className={styles.formIntro}>{text.formIntro}</p>
          <StoreProvider>
            <ContactForm />
          </StoreProvider>
        </section>
      </div>
    </Container>
  );
}
