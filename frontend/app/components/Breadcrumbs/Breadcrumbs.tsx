import type { NavigationItem } from "../../content/navigation";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import styles from "./Breadcrumbs.module.css";

type BreadcrumbsProps = {
  /** Pages above the current one; the start page is added automatically. */
  trail?: NavigationItem[];
  current: string;
};

export function Breadcrumbs({ trail = [], current }: BreadcrumbsProps) {
  return (
    <nav aria-label="Sie sind hier" className={styles.breadcrumbs}>
      <ol className={styles.list}>
        {[{ label: "Start", to: "/" }, ...trail].map((item) => (
          <li key={item.to} className={styles.item}>
            <LocaleLink to={item.to}>{item.label}</LocaleLink>
          </li>
        ))}
        <li className={styles.item}>
          <span aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
