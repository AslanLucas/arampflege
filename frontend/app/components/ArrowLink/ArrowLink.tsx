import type { ReactNode } from "react";
import { ArrowRightIcon } from "../Icon/icons";
import { LocaleLink } from "../LocaleLink/LocaleLink";
import styles from "./ArrowLink.module.css";

type ArrowLinkProps = {
  to: string;
  children: ReactNode;
};

export function ArrowLink({ to, children }: ArrowLinkProps) {
  return (
    <LocaleLink to={to} className={styles.link}>
      {children}
      <ArrowRightIcon size={18} />
    </LocaleLink>
  );
}
