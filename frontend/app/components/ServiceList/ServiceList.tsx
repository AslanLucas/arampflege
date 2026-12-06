import { servicePath, type Service } from "../../content/services";
import { ArrowRightIcon } from "../Icon/icons";
import { ServicePhoto } from "../ServicePhoto/ServicePhoto";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { rich } from "../../i18n/terms";
import styles from "./ServiceList.module.css";

type ServiceListProps = {
  services: Service[];
  /** Heading level of the service names, depending on the surrounding page. */
  headingLevel: "h2" | "h3";
  /** Small photo at the start of each row. */
  showPhotos?: boolean;
};

/** One row per service; the whole row is clickable while the name stays the link's accessible name. */
export function ServiceList({ services, headingLevel: Heading, showPhotos = false }: ServiceListProps) {
  return (
    <ul className={styles.list}>
      {services.map((service) => (
        <li key={service.slug} className={styles.item}>
          {showPhotos && (
            <span className={styles.thumb} aria-hidden="true">
              <ServicePhoto service={service} sizes="7rem" className={styles.thumbPhoto} />
            </span>
          )}
          <Heading className={styles.name}>
            <LocaleLink to={servicePath(service)} className={styles.link}>
              {rich(service.name)}
            </LocaleLink>
          </Heading>
          <p className={styles.summary}>{rich(service.summary)}</p>
          <span className={styles.arrow} aria-hidden="true">
            <ArrowRightIcon size={18} />
          </span>
        </li>
      ))}
    </ul>
  );
}
