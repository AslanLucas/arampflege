import { site } from "../../content/site";
import styles from "./PostalAddress.module.css";

/**
 * A German postal address in every language. Each line is its own left-to-right unit, so on
 * Arabic pages "48599 Gronau (Westfalen)" keeps its order while the block stays right-aligned.
 */
export function PostalAddress() {
  return (
    <address lang="de" className={styles.address}>
      <span dir="ltr">{site.legalName}</span>
      <br />
      <span dir="ltr">{site.address.street}</span>
      <br />
      <span dir="ltr">{site.address.postalCodeAndCity}</span>
    </address>
  );
}
