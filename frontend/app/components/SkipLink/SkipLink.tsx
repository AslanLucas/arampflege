import { useDictionary } from "../../i18n/useDictionary";
import styles from "./SkipLink.module.css";

type SkipLinkProps = {
  targetId: string;
};

export function SkipLink({ targetId }: SkipLinkProps) {
  const { ui } = useDictionary();

  return (
    <a href={`#${targetId}`} className={styles.skipLink}>
      {ui.skipLink}
    </a>
  );
}
