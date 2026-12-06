import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { Container } from "../components/Container/Container";
import { site } from "../content/site";
import { ApplicationForm } from "../features/application/ApplicationForm";
import { fill, fillNodes } from "../i18n/format";
import { useDictionary } from "../i18n/useDictionary";
import { metaDictionary, pageMeta } from "../meta";
import { StoreProvider } from "../store/StoreProvider";
import type { Route } from "./+types/bewerben";
import styles from "./formPage.module.css";

export const meta: Route.MetaFunction = (args) => {
  const text = metaDictionary(args).pages.apply;
  return pageMeta(args, text.title, text.description);
};

export default function Bewerben() {
  const { common, pages } = useDictionary();
  const text = pages.apply;

  return (
    <Container>
      <Breadcrumbs trail={[{ label: text.careers, to: "/karriere" }]} current={text.title} />
      <h1>{text.title}</h1>
      <p className={styles.lead}>{text.lead}</p>
      <p>
        {fillNodes(text.talk, {
          call: <a href={site.phone.href}>{fill(common.callNumber, { phone: site.phone.display })}</a>,
        })}
      </p>
      <div className={styles.form}>
        <StoreProvider>
          <ApplicationForm />
        </StoreProvider>
      </div>
    </Container>
  );
}
