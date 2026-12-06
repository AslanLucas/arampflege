import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { localeInfo, localizePath, splitLocale } from "../../i18n/locales";
import { useDictionary, useLocaleData } from "../../i18n/useDictionary";
import { CheckIcon, GlobeIcon } from "../Icon/icons";
import styles from "./LanguageSwitcher.module.css";

/**
 * Links to the current page in every language of this build (docs/PLAN-MEHRSPRACHIGKEIT.md, 2.4).
 * A <details> element, so it opens without JavaScript; once hydrated, Escape, a click outside
 * and every navigation close it. No flags: languages are not countries.
 */
export function LanguageSwitcher() {
  const { locale, locales } = useLocaleData();
  const { ui } = useDictionary();
  const location = useLocation();
  const details = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);

  // Every navigation, including the switch itself, closes the list.
  useEffect(() => {
    if (details.current) {
      details.current.open = false;
    }
  }, [location.key]);

  useEffect(() => {
    if (!open) {
      return;
    }
    function close(focusSummary: boolean) {
      if (details.current) {
        details.current.open = false;
        if (focusSummary) {
          details.current.querySelector("summary")?.focus();
        }
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close(true);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!details.current?.contains(event.target as Node)) {
        close(false);
      }
    }
    // Tabbing past the last language closes the list, like leaving a menu.
    function onFocusIn(event: FocusEvent) {
      if (!details.current?.contains(event.target as Node)) {
        close(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  if (locales.length < 2) {
    return null;
  }

  const { path } = splitLocale(location.pathname);

  return (
    <details
      ref={details}
      className={styles.switcher}
      onToggle={(event) => {
        setOpen(event.currentTarget.open);
      }}
    >
      <summary className={styles.summary}>
        <GlobeIcon />
        <span className="visually-hidden">{ui.header.language}:</span>
        <span className={styles.code}>{locale.toUpperCase()}</span>
        <span className={styles.name}>{localeInfo[locale].name}</span>
      </summary>
      <ul className={styles.list}>
        {locales.map((target) => {
          const { name, dir } = localeInfo[target];
          const current = target === locale;
          return (
            <li key={target}>
              <Link
                to={localizePath(path, target) + location.search}
                className={styles.link}
                lang={target}
                hrefLang={target}
                dir={dir === "rtl" ? "rtl" : undefined}
                aria-current={current ? "true" : undefined}
              >
                {name}
                {current && <CheckIcon size={18} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
