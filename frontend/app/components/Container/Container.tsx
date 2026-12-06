import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Container.module.css";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  /** For content in another language than the page, e.g. German legal texts on English pages. */
  lang?: string;
};

export function Container({ children, className, lang }: ContainerProps) {
  return (
    <div className={cx(styles.container, className)} lang={lang}>
      {children}
    </div>
  );
}
