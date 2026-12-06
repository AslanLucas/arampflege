import type { ReactNode } from "react";
import { useDictionary, useLocale } from "../../i18n/useDictionary";
import styles from "./GermanOnly.module.css";

/**
 * Content that exists in German only: the legal pages until they are translated after the
 * German legal review (docs/PLAN-MEHRSPRACHIGKEIT.md, section 3). On other language versions a
 * note in the page language comes first; the German text is marked lang="de" and runs left to
 * right, also on Arabic pages. German pages render the content unchanged.
 */
export function GermanOnly({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const { ui } = useDictionary();
  if (locale === "de") {
    return children;
  }
  return (
    <>
      <p className={styles.notice}>{ui.germanOnly}</p>
      <div lang="de" dir="ltr">
        {children}
      </div>
    </>
  );
}

/** A German page name in the breadcrumbs of another language, marked as German. */
export function useGermanLabel(label: string): string {
  return useLocale() === "de" ? label : `{de:${label}}`;
}
