import type { ReactNode } from "react";
import { site, whatsappHref } from "../../content/site";
import { ArrowLink } from "../ArrowLink/ArrowLink";
import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from "../Icon/icons";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { PostalAddress } from "../PostalAddress/PostalAddress";
import { useDictionary } from "../../i18n/useDictionary";
import { fill, fillNodes } from "../../i18n/format";
import styles from "./ContactPanel.module.css";

function CardTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <h3 className={styles.cardTitle}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {children}
    </h3>
  );
}

/** Every way to reach the office, stacked as cards; the static map needs no third-party request. */
export function ContactPanel() {
  const { common, siteTexts, ui } = useDictionary();
  const text = ui.contactPanel;

  return (
    <div className={styles.panel}>
      <div className={styles.phoneCard} data-surface="brand">
        <CardTitle icon={<PhoneIcon size={18} />}>{text.phone}</CardTitle>
        <a href={site.phone.href} className={styles.bigPhone}>
          {fillNodes(common.callNumber, { phone: site.phone.display }, (part) => (
            <span className="visually-hidden">{part}</span>
          ))}
        </a>
        <p className={styles.cardText}>{fill(text.reachable, { hours: siteTexts.officeHours })}</p>
        {text.spokenLanguages && <p className={styles.cardText}>{text.spokenLanguages}</p>}
      </div>

      <div className={styles.card}>
        <CardTitle icon={<MailIcon size={18} />}>{text.email}</CardTitle>
        <a href={site.email.href} className={styles.value}>
          {site.email.display}
        </a>
        <p className={styles.cardText}>{fill(text.replyBy, { replyBy: siteTexts.replyBy })}</p>
      </div>

      {/* Target of the WhatsApp button in the mobile contact bar while no number is set */}
      <div className={styles.card} id="whatsapp" tabIndex={-1}>
        <CardTitle icon={<MessageCircleIcon size={18} />}>{text.whatsapp}</CardTitle>
        {site.whatsapp ? (
          <a
            href={whatsappHref(site.whatsapp)}
            className={styles.value}
            aria-label={fill(text.whatsappLink, { number: site.whatsapp.display })}
          >
            {site.whatsapp.display}
          </a>
        ) : (
          <p className={styles.value}>{text.whatsappMissing}</p>
        )}
        <p className={styles.cardText}>{fill(text.replyBy, { replyBy: siteTexts.replyBy })}</p>
        <p className={styles.cardText}>
          <LocaleLink to="/datenschutz#whatsapp-titel">{text.whatsappPrivacy}</LocaleLink>
        </p>
      </div>

      <div className={styles.card}>
        <CardTitle icon={<MapPinIcon size={18} />}>{text.address}</CardTitle>
        <PostalAddress />
        <figure className={styles.map}>
          <div className={styles.mapFrame}>
            <picture>
              <source srcSet="/images/karte-standort.avif" type="image/avif" />
              <img
                src="/images/karte-standort.webp"
                width={960}
                height={480}
                loading="lazy"
                decoding="async"
                alt={fill(text.mapAlt, { street: site.address.street })}
                className={styles.mapImage}
              />
            </picture>
            <span className={styles.pin} aria-hidden="true">
              <MapPinIcon size={36} />
            </span>
          </div>
          <figcaption className={styles.attribution}>
            {fillNodes(ui.mapCredit, {
              link: <a href="https://www.openstreetmap.org/copyright">{ui.mapCreditLink}</a>,
            })}
          </figcaption>
        </figure>
        <a href={site.address.mapUrl} className={styles.mapLink}>
          {text.openInMaps}
        </a>
      </div>

      <div className={styles.card}>
        <CardTitle icon={<ClockIcon size={18} />}>{text.officeHours}</CardTitle>
        <table className={styles.hours}>
          <tbody>
            {siteTexts.officeHoursByDay.map(({ days, hours }) => (
              <tr key={days}>
                <th scope="row">{days}</th>
                <td>{hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.area}>
        <p>{fillNodes(text.area, { area: <strong>{siteTexts.serviceArea}</strong> })}</p>
        <ArrowLink to="/einsatzgebiet">{text.areaLink}</ArrowLink>
      </div>
    </div>
  );
}
