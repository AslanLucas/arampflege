import { site } from "../../content/site";
import { ArrowLink } from "../ArrowLink/ArrowLink";
import { ButtonLink } from "../ButtonLink/ButtonLink";
import { PhoneIcon } from "../Icon/icons";
import { useDictionary } from "../../i18n/useDictionary";
import { fill } from "../../i18n/format";
import { rich } from "../../i18n/terms";
import styles from "./ContactPrompt.module.css";

type ContactPromptProps = {
  title: string;
  text: string;
};

/** Closing call to action of a content page: phone call first, a message as the alternative. */
export function ContactPrompt({ title, text }: ContactPromptProps) {
  const { common, navigation } = useDictionary();

  return (
    <section aria-labelledby="kontakt-aufnehmen" className={styles.prompt}>
      <h2 id="kontakt-aufnehmen" className={styles.title}>
        {rich(title)}
      </h2>
      <p>{rich(text)}</p>
      <div className={styles.actions}>
        <ButtonLink to={site.phone.href}>
          <PhoneIcon />
          {fill(common.callNumber, { phone: site.phone.display })}
        </ButtonLink>
        <ArrowLink to={navigation.contactForm.to}>{navigation.contactForm.label}</ArrowLink>
      </div>
    </section>
  );
}
