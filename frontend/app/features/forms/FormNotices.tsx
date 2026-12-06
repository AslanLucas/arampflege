import { site } from "../../content/site";
import { fill, fillNodes } from "../../i18n/format";
import { useDictionary } from "../../i18n/useDictionary";
import { LocaleLink } from "../../components/LocaleLink/LocaleLink";
import styles from "../../components/Form/Form.module.css";

/** "sie" everywhere, "du" on the careers pages (docs/CONTENT.md). */
type Address = "sie" | "du";

type NoticeProps = {
  address?: Address;
};

/** Short note at every form about what happens with the data (docs/DESIGN.md, "Vertrauen"). */
export function PrivacyNotice({ address = "sie" }: NoticeProps) {
  const text = useDictionary().forms.notices;
  const days = address === "du" ? site.retention.applicationDays : site.retention.requestDays;

  return (
    <p className={styles.privacy}>
      {fill(text.privacy[address], { days })}{" "}
      {fillNodes(text.privacyMore, { link: <LocaleLink to="/datenschutz">{text.privacyLink}</LocaleLink> })}
    </p>
  );
}

export const CONSENT_LABEL = "[[INHALT FEHLT: Einwilligungstext vom Kunden bzw. Datenschutzbeauftragten]]";

/** Forms need JavaScript to send; without it the phone number is the alternative. */
export function NoScriptNotice({ address = "sie" }: NoticeProps) {
  const { common, forms } = useDictionary();
  const text = forms.notices;

  return (
    <noscript>
      <p>
        {text.noScript} {text.noScriptPhone[address]}{" "}
        <a href={site.phone.href}>{fill(common.callNumber, { phone: site.phone.display })}</a>
      </p>
    </noscript>
  );
}
