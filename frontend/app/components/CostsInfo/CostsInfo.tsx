import type { Costs } from "../../content/services";
import { formatDate } from "../../utils/formatDate";
import { localeInfo } from "../../i18n/locales";
import { useLocaleData } from "../../i18n/useDictionary";
import { fillNodes } from "../../i18n/format";
import { rich } from "../../i18n/terms";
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
        <p key={paragraph}>{rich(paragraph)}</p>
      ))}
      <p className={styles.source}>
        {fillNodes(text.source, { source: rich(costs.source) })}
        {" · "}
        {fillNodes(text.checkedOn, {
          date: costs.checkedOn ? (
            <time dateTime={costs.checkedOn}>{formatDate(costs.checkedOn, localeInfo[locale].intl)}</time>
          ) : (
            <span lang="de" dir="ltr">
              [[INHALT FEHLT: Prüfdatum, vom Kunden freigegeben]]
            </span>
          ),
        })}
      </p>
    </>
  );
}
