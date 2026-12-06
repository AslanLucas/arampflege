import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ContactPrompt } from "../components/ContactPrompt/ContactPrompt";
import { Container } from "../components/Container/Container";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { ServiceAreaMap } from "../components/ServiceAreaMap/ServiceAreaMap";
import { site } from "../content/site";
import { fill, fillNodes } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import type { Route } from "./+types/einsatzgebiet";
import styles from "./einsatzgebiet.module.css";

const placeNames = site.places.map((place) => place.name).join(", ");

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.area;
  return pageMeta(args, text.title, fill(text.description, { places: placeNames }));
};

export default function Einsatzgebiet() {
  const text = useDictionary().pages.area;

  return (
    <>
      <div className={styles.hero}>
        <Container>
          <Breadcrumbs current={text.title} />
          <Eyebrow>{text.eyebrow}</Eyebrow>
          <h1 className={styles.title}>{text.title}</h1>
          <p className={styles.lead}>
            {fillNodes(text.lead, { epe: <span className={styles.nowrap}>Gronau-Epe</span> })}
          </p>
        </Container>
      </div>

      <Container>
        <section aria-labelledby="orte" className={styles.section}>
          <h2 id="orte">{text.placesHeading}</h2>
          <div className={styles.map}>
            <ServiceAreaMap listPosition="side" />
          </div>
          <p className={styles.note}>
            {fillNodes(text.note, { phone: <a href={site.phone.href}>{site.phone.display}</a> })}
          </p>
        </section>

        <div className={styles.prompt}>
          <ContactPrompt title={text.promptTitle} text={text.promptText} />
        </div>
      </Container>
    </>
  );
}
