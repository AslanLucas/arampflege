import type { Costs } from "../../content/services";
import { formatDate } from "../../utils/formatDate";
import { useLocaleData } from "../../i18n/useDictionary";
import { fill, fillNodes } from "../../i18n/format";
import styles from "./CostsInfo.module.css";

type CostsInfoProps = {
  costs: Costs;
};

/** Cost information always shows its legal source and the date the client checked it. */
export function CostsInfo({ costs }: CostsInfoProps) {
  const { locale, dictionary } = useLocaleData();
  const text = dictionary.ui.costs;

  return (
    <>
      {costs.text.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p className={styles.source}>
        {fill(text.source, { source: costs.source })}
        {" · "}
        {fillNodes(text.checkedOn, {
          date: costs.checkedOn ? (
            <time dateTime={costs.checkedOn}>{formatDate(costs.checkedOn, locale)}</time>
          ) : (
            "[[INHALT FEHLT: Prüfdatum, vom Kunden freigegeben]]"
          ),
        })}
      </p>
    </>
  );
}
