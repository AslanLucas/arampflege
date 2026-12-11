import type { FaqItem } from "../../i18n/de/faq";
import { rich } from "../../i18n/terms";
import { ChevronDownIcon } from "../Icon/icons";
import styles from "./Faq.module.css";

type FaqProps = {
  items: FaqItem[];
  /** Label before the source of an answer, e.g. "Quelle:". */
  sourceLabel: string;
};

/**
 * Questions as native <details>: they open with keyboard and screen reader, and without
 * JavaScript. All answers stay in the HTML, so search engines and in-page search find them.
 */
export function Faq({ items, sourceLabel }: FaqProps) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary className={styles.question}>
            <span>{rich(item.question)}</span>
            <span className={styles.marker}>
              <ChevronDownIcon size={22} />
            </span>
          </summary>
          <div className={styles.answer}>
            {item.answer.map((paragraph) => (
              <p key={paragraph}>{rich(paragraph)}</p>
            ))}
            {item.source && (
              <p className={styles.source}>
                {sourceLabel} {item.source}
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
