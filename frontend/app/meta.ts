import type { MetaDescriptor } from "react-router";
import { site } from "./content/site";

/** Link preview for Facebook, WhatsApp and others; source in scripts/og-image.html. */
export const ogImage = {
  path: "/images/og/aram-pflege.jpg",
  width: 1200,
  height: 630,
  alt: `Logo der ${site.legalName}, ambulanter Pflegedienst in ${site.serviceArea}, Telefon ${site.phone.display}`,
};

/** Absolute URL on the production domain; "/karriere/" and "/karriere" share one canonical URL. */
export function absoluteUrl(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return `${site.url}${path}`;
}

/**
 * Title, description, canonical URL and Open Graph tags of a page. `pathname` comes from the
 * meta function's `location`, so every prerendered page names its own address.
 */
export function pageMeta(title: string, description: string, pathname: string): MetaDescriptor[] {
  const fullTitle = `${title} – ${site.legalName}`;
  const url = absoluteUrl(pathname);
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.legalName },
    { property: "og:locale", content: "de_DE" },
    { property: "og:url", content: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: `${site.url}${ogImage.path}` },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: String(ogImage.width) },
    { property: "og:image:height", content: String(ogImage.height) },
    { property: "og:image:alt", content: ogImage.alt },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
