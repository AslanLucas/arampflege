import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { useHydrated } from "../../hooks/useHydrated";
import { site } from "../../content/site";
import { cx } from "../../utils/cx";
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  MessagesSquareIcon,
} from "../Icon/icons";
import { Container } from "../Container/Container";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";
import { LocaleLink, LocaleNavLink } from "../LocaleLink/LocaleLink";
import { useDictionary, useLocaleData } from "../../i18n/useDictionary";
import { fillNodes } from "../../i18n/format";
import styles from "./SiteHeader.module.css";

const NAVIGATION_ID = "hauptnavigation";

export function SiteHeader() {
  const hydrated = useHydrated();
  const { common, navigation, siteTexts, ui } = useDictionary();
  const { firstConsultation } = navigation;
  const multilingual = useLocaleData().locales.length > 1;
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLocationKey, setMenuLocationKey] = useState(location.key);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Every navigation closes the menu.
  if (menuLocationKey !== location.key) {
    setMenuLocationKey(location.key);
    setMenuOpen(false);
  }

  // Compact, translucent header once the page is scrolled; state lives in a data attribute.
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = header.current;
    if (!element) {
      return;
    }
    const update = () => {
      element.dataset.scrolled = String(window.scrollY > 8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Desktop: the header row is full (logo, five links, consultation button), so the
          language switcher gets a slim bar of its own above it. Phones show it in the bar. */}
      {multilingual && (
        <nav aria-label={ui.header.language} className={styles.utility}>
          <Container className={styles.utilityBar}>
            <LanguageSwitcher />
          </Container>
        </nav>
      )}
      <header ref={header} className={styles.header}>
        <Container
          className={cx(styles.bar, multilingual && styles.multilingual)}
        >
          <LocaleLink to="/" className={styles.logo}>
            <img
              src="/images/logo-aram-160.png"
              srcSet="/images/logo-aram-160.png 1x, /images/logo-aram-320.png 2x"
              width={64}
              height={64}
              alt=""
              className={styles.logoMark}
            />
            <span className={styles.wordmark}>
              <span className={styles.name}>{site.name}</span>
              <span className={styles.tagline}>{siteTexts.tagline}</span>
            </span>
          </LocaleLink>

          {/* Small screens: the number itself; from 40rem the free first consultation takes its place */}
          <a href={site.phone.href} className={styles.phone}>
            {fillNodes(
              common.callNumber,
              { phone: site.phone.display },
              (part) => (
                <span className="visually-hidden">{part}</span>
              ),
            )}
          </a>
          <LocaleLink to={firstConsultation.to} className={styles.consult}>
            <span className={styles.consultShine} aria-hidden="true" />
            <MessagesSquareIcon size={20} />
            {firstConsultation.label}
            <ArrowRightIcon size={18} />
          </LocaleLink>

          {multilingual && (
            <div className={styles.language}>
              <LanguageSwitcher />
            </div>
          )}

          {hydrated ? (
            <button
              ref={menuButton}
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls={NAVIGATION_ID}
              onClick={() => {
                setMenuOpen((open) => !open);
              }}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
              {ui.header.menu}
            </button>
          ) : (
            <a href="#seitennavigation" className={styles.menuButton}>
              <MenuIcon />
              {ui.header.menu}
            </a>
          )}

          <nav
            id={NAVIGATION_ID}
            aria-label={ui.header.navigation}
            className={styles.nav}
            data-open={menuOpen}
          >
            <ul className={styles.navList}>
              {navigation.main.map((item) => (
                <li key={item.to}>
                  <LocaleNavLink to={item.to} className={styles.navLink}>
                    {item.label}
                  </LocaleNavLink>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </header>
    </>
  );
}
