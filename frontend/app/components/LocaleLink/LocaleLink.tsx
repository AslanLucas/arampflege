import { Link, NavLink, type LinkProps, type NavLinkProps } from "react-router";
import { localizePath } from "../../i18n/locales";
import { useLocale } from "../../i18n/useDictionary";

// Links inside the site keep the visitor's language: "/kontakt" becomes "/en/kontakt" on the
// English pages. Content therefore always names the German path. "tel:", "mailto:" and
// external URLs pass through unchanged.

type LocaleLinkProps = Omit<LinkProps, "to"> & { to: string };

export function LocaleLink({ to, ...props }: LocaleLinkProps) {
  const locale = useLocale();
  return <Link to={localizePath(to, locale)} {...props} />;
}

type LocaleNavLinkProps = Omit<NavLinkProps, "to"> & { to: string };

export function LocaleNavLink({ to, ...props }: LocaleNavLinkProps) {
  const locale = useLocale();
  return <NavLink to={localizePath(to, locale)} {...props} />;
}
