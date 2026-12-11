import { site, whatsappHref } from "../../content/site";
import { ButtonLink } from "../ButtonLink/ButtonLink";
import { MessageCircleIcon, PhoneIcon } from "../Icon/icons";
import { useDictionary } from "../../i18n/useDictionary";
import styles from "./MobileContactBar.module.css";

export function MobileContactBar() {
  const { navigation, ui } = useDictionary();
  const { firstConsultation } = navigation;

  return (
    <>
      {/* Reserves the bar's height so it never covers the end of the page. */}
      <div className={styles.spacer} aria-hidden="true" />
      <aside
        aria-label={ui.mobileContactBar.label}
        className={styles.bar}
        data-columns={site.whatsapp ? 3 : 2}
      >
        <ButtonLink to={site.phone.href} variant="primary">
          <PhoneIcon />
          {ui.mobileContactBar.call}
        </ButtonLink>
        <ButtonLink to={firstConsultation.to} variant="secondary">
          {firstConsultation.label}
        </ButtonLink>
        {site.whatsapp && (
          <ButtonLink to={whatsappHref(site.whatsapp)} variant="secondary">
            <MessageCircleIcon />
            {ui.mobileContactBar.whatsapp}
          </ButtonLink>
        )}
      </aside>
    </>
  );
}
