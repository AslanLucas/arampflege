import type { NavigationItem } from "../../content/navigation";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import { useDictionary } from "../../i18n/useDictionary";
import { rich } from "../../i18n/terms";
import styles from "./Breadcrumbs.module.css";

type BreadcrumbsProps = {
  /** Pages above the current one; the start page is added automatically. */
  trail?: NavigationItem[];
  current: string;
};

export function Breadcrumbs({ trail = [], current }: BreadcrumbsProps) {
  const text = useDictionary().ui.breadcrumbs;

  return (
    <nav aria-label={text.label} className={styles.breadcrumbs}>
      <ol className={styles.list}>
        {[{ label: text.start, to: "/" }, ...trail].map((item) => (
          <li key={item.to} className={styles.item}>
            <LocaleLink to={item.to}>{rich(item.label)}</LocaleLink>
          </li>
        ))}
        <li className={styles.item}>
          <span aria-current="page">{rich(current)}</span>
        </li>
      </ol>
    </nav>
  );
}
