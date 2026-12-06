import type { MetaDescriptor } from "react-router";
import { site } from "./content/site";
import type { Dictionary } from "./i18n/dictionary";
import { localeInfo } from "./i18n/locales";
import { localeDataOf } from "./i18n/useDictionary";
import { plain } from "./i18n/terms";

/** Link preview for Facebook, WhatsApp and others; source in scripts/og-image.html. */
export const ogImage = {
  path: "/images/og/aram-pflege.jpg",
  width: 1200,
  height: 630,
};

/** Absolute URL on the production domain; "/karriere/" and "/karriere" share one canonical URL. */
export function absoluteUrl(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return `${site.url}${path}`;
}

/** What a route's meta() receives; the root match carries the page's language and texts. */
export type MetaContext = {
  location: { pathname: string };
  matches: readonly ({ id: string; loaderData?: unknown } | undefined)[];
};

/** The dictionary of the page's language, for titles and descriptions in meta(). */
export function metaDictionary({ matches }: MetaContext): Dictionary {
  return localeDataOf(matches).dictionary;
}

/**
 * Title, description, canonical URL and Open Graph tags of a page. The pathname comes from the
 * meta function's `location`, so every prerendered page names its own address.
 */
export function pageMeta(context: MetaContext, pageTitle: string, pageDescription: string): MetaDescriptor[] {
  const { locale, dictionary } = localeDataOf(context.matches);
  const title = plain(pageTitle);
  const description = plain(pageDescription);
  const fullTitle = `${title} – ${site.legalName}`;
  const url = absoluteUrl(context.location.pathname);
  return [
    { title: fullTitle },
    // Unreviewed translations exist only on preview builds and must not reach search engines.
    ...(localeInfo[locale].published ? [] : [{ name: "robots", content: "noindex" }]),
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.legalName },
    { property: "og:locale", content: localeInfo[locale].ogLocale },
    { property: "og:url", content: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: `${site.url}${ogImage.path}` },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: String(ogImage.width) },
    { property: "og:image:height", content: String(ogImage.height) },
    { property: "og:image:alt", content: dictionary.meta.ogImageAlt },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
