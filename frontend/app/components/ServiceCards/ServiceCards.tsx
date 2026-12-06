import type { ComponentType } from "react";
import { serviceHighlights, servicePath, type Service } from "../../content/services";
import { useReveal } from "../../hooks/useReveal";
import {
  ArrowRightIcon,
  CalendarClockIcon,
  CheckIcon,
  ClipboardCheckIcon,
  HouseIcon,
  MessagesSquareIcon,
  RotateIcon,
  ShowerHeadIcon,
  SyringeIcon,
  UsersIcon,
} from "../Icon/icons";
import { ServicePhoto } from "../ServicePhoto/ServicePhoto";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { useDictionary } from "../../i18n/useDictionary";
import { fillNodes } from "../../i18n/format";
import { rich } from "../../i18n/terms";
import styles from "./ServiceCards.module.css";

const icons: Partial<Record<string, ComponentType<{ size?: number }>>> = {
  grundpflege: ShowerHeadIcon,
  behandlungspflege: SyringeIcon,
  verhinderungspflege: CalendarClockIcon,
  hauswirtschaft: HouseIcon,
  "betreuung-und-entlastung": UsersIcon,
  pflegeberatung: MessagesSquareIcon,
};

type ServiceCardProps = {
  service: Service;
  index: number;
};

/**
 * Flip card: photo, name and payer on the front, explanation, examples and link on the back. It turns on hover and
 * when its link receives keyboard focus. Without a fine pointer or with "reduce motion"
 * both sides are shown one below the other. Screen readers always read both sides.
 */
function ServiceCard({ service, index }: ServiceCardProps) {
  const ref = useReveal<HTMLLIElement>(index * 80);
  const Icon = icons[service.slug] ?? ClipboardCheckIcon;
  const [payer] = service.facts;
  const text = useDictionary().ui.serviceCards;

  return (
    <li ref={ref} className={styles.card}>
      <div className={styles.inner}>
        <div className={styles.front}>
          <div className={styles.media}>
            <ServicePhoto service={service} sizes="(min-width: 60rem) 30vw, (min-width: 40rem) 45vw, 100vw" className={styles.photo} />
            <span className={styles.flipHint} aria-hidden="true">
              <RotateIcon size={18} />
            </span>
          </div>
          <span className={styles.icon} aria-hidden="true">
            <Icon size={26} />
          </span>
          <div className={styles.frontText}>
            <h3 className={styles.name}>{rich(service.name)}</h3>
            <p className={styles.payer}>
              <span className="visually-hidden">{payer.label}: </span>
              {rich(payer.value)}
            </p>
          </div>
        </div>
        <div className={styles.back} data-surface="brand">
          <p className={styles.summary}>{rich(service.summary)}</p>
          <ul className={styles.highlights}>
            {serviceHighlights(service).map((item) => (
              <li key={item}>
                <CheckIcon size={16} />
                {rich(item)}
              </li>
            ))}
          </ul>
          <LocaleLink to={servicePath(service)} className={styles.link}>
            {fillNodes(text.toService, { name: <span className="visually-hidden">{rich(service.name)}</span> })}
            <ArrowRightIcon size={18} />
          </LocaleLink>
        </div>
      </div>
    </li>
  );
}

type ServiceCardsProps = {
  services: Service[];
};

export function ServiceCards({ services }: ServiceCardsProps) {
  return (
    <ul className={styles.grid}>
      {services.map((service, index) => (
        <ServiceCard key={service.slug} service={service} index={index} />
      ))}
    </ul>
  );
}
