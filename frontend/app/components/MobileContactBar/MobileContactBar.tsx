import { site } from "../../content/site";
import { ButtonLink } from "../ButtonLink/ButtonLink";
import { PhoneIcon } from "../Icon/icons";
import { useDictionary } from "../../i18n/useDictionary";
import styles from "./MobileContactBar.module.css";

export function MobileContactBar() {
  const { navigation, ui } = useDictionary();
  const { firstConsultation } = navigation;

  return (
    <>
      {/* Reserves the bar's height so it never covers the end of the page. */}
      <div className={styles.spacer} aria-hidden="true" />
      <aside aria-label={ui.mobileContactBar.label} className={styles.bar}>
        <ButtonLink to={site.phone.href} variant="primary">
          <PhoneIcon />
          {ui.mobileContactBar.call}
        </ButtonLink>
        <ButtonLink to={firstConsultation.to} variant="secondary">
          {firstConsultation.label}
        </ButtonLink>
      </aside>
    </>
  );
}
