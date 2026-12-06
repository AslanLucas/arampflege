import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router";
import { languageHints } from "../../i18n/languageHints";
import { localeInfo, preferredLocale, switchLocale, type Locale } from "../../i18n/locales";
import { useLocaleData } from "../../i18n/useDictionary";
import { Container } from "../Container/Container";
import { CloseIcon, GlobeIcon } from "../Icon/icons";
import styles from "./LanguageHint.module.css";

/** Exposes the bar's height to base.css (scroll-padding) and SiteLayout.module.css (room at the end). */
const HEIGHT_PROPERTY = "--language-hint-height";

const FOCUSABLE = "a[href], button, summary";

function nextVisibleFocusable(element: Element | null): HTMLElement | undefined {
  for (let sibling = element?.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
    const visible = [...sibling.querySelectorAll<HTMLElement>(FOCUSABLE)].find((item) => item.offsetParent !== null);
    if (visible) {
      return visible;
    }
  }
  return undefined;
}

function subscribeToLanguages(onChange: () => void) {
  window.addEventListener("languagechange", onChange);
  return () => {
    window.removeEventListener("languagechange", onChange);
  };
}

/**
 * The browser's languages, empty while prerendering and hydrating: the hint appears only after
 * hydration, so the prerendered HTML never contains it and hydration never mismatches.
 */
function useBrowserLanguages(): string[] {
  // A string, because the snapshot must stay equal between calls.
  const languages = useSyncExternalStore(
    subscribeToLanguages,
    () => navigator.languages.join(","),
    () => "",
  );
  return languages ? languages.split(",") : [];
}

/**
 * Points to the same page in the browser's language when this build has it (plan 2.4a).
 * Browser only, after hydration: prerendered pages never contain it. Never redirects and
 * stores nothing; once closed it stays closed until the page is reloaded.
 *
 * Fixed at the bottom, but early in the source (after the skip link): a screen reader user
 * who cannot read the page hears it first.
 */
export function LanguageHint() {
  const { locale, locales } = useLocaleData();
  const location = useLocation();
  const browserLanguages = useBrowserLanguages();
  const [dismissed, setDismissed] = useState(false);
  const bar = useRef<HTMLElement>(null);

  const preferred = preferredLocale(browserLanguages, locales);
  const target: Locale | undefined =
    preferred && preferred !== locale && languageHints[preferred] ? preferred : undefined;
  const hint = target && !dismissed ? languageHints[target] : undefined;

  useEffect(() => {
    const element = bar.current;
    if (!hint || !element) {
      return;
    }
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty(HEIGHT_PROPERTY, `${String(element.offsetHeight)}px`);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty(HEIGHT_PROPERTY);
    };
  }, [hint]);

  if (!target || !hint) {
    return null;
  }

  return (
    <aside ref={bar} aria-label={hint.label} lang={target} dir={localeInfo[target].dir} className={styles.bar}>
      <Container className={styles.inner}>
        <span className={styles.icon} aria-hidden="true">
          <GlobeIcon />
        </span>
        <p className={styles.text}>
          <span className={styles.sentence}>{hint.text}</span>{" "}
          <Link
            className={styles.link}
            to={switchLocale(location.pathname, target) + location.search}
            hrefLang={target}
          >
            {hint.link}
          </Link>
        </p>
        <button
          type="button"
          className={styles.close}
          aria-label={hint.close}
          onClick={() => {
            // The button disappears: move the keyboard on to what follows the hint in the source
            // (the header), instead of losing focus to the start of the page.
            const next = nextVisibleFocusable(bar.current);
            setDismissed(true);
            next?.focus();
          }}
        >
          <CloseIcon />
        </button>
      </Container>
    </aside>
  );
}
