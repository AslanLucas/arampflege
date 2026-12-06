import { serviceHighlights, servicePath, type Service } from "../../content/services";
import { useReveal } from "../../hooks/useReveal";
import { ArrowRightIcon, CheckIcon } from "../Icon/icons";
import { ServicePhoto } from "../ServicePhoto/ServicePhoto";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { useDictionary } from "../../i18n/useDictionary";
import { rich } from "../../i18n/terms";
import styles from "./ServiceShowcase.module.css";

type ShowcaseItemProps = {
  service: Service;
};

function ShowcaseItem({ service }: ShowcaseItemProps) {
  const ref = useReveal<HTMLLIElement>();
  const text = useDictionary().ui.serviceCards;
  const [payer] = service.facts;

  return (
    <li ref={ref} className={styles.item}>
      <div className={styles.media}>
        <ServicePhoto service={service} sizes="(min-width: 60rem) 45vw, 100vw" className={styles.photo} />
      </div>
      <div className={styles.body}>
        <p className={styles.payer}>
          <span className="visually-hidden">{payer.label}: </span>
          {rich(payer.value)}
        </p>
        <h2 className={styles.name}>
          <LocaleLink to={servicePath(service)} className={styles.link}>
            {rich(service.name)}
          </LocaleLink>
        </h2>
        <p className={styles.summary}>{rich(service.summary)}</p>
        <ul className={styles.highlights}>
          {serviceHighlights(service).map((item) => (
            <li key={item}>
              <span className={styles.check} aria-hidden="true">
                <CheckIcon size={16} />
              </span>
              {rich(item)}
            </li>
          ))}
        </ul>
        <span className={styles.more} aria-hidden="true">
          {text.more}
          <ArrowRightIcon size={18} />
        </span>
      </div>
    </li>
  );
}

type ServiceShowcaseProps = {
  services: Service[];
};

/**
 * One large row per service, photo and text alternating sides on wide screens.
 * The whole row is clickable; the service name stays the link's accessible name.
 */
export function ServiceShowcase({ services }: ServiceShowcaseProps) {
  return (
    <ol className={styles.list}>
      {services.map((service) => (
        <ShowcaseItem key={service.slug} service={service} />
      ))}
    </ol>
  );
}
