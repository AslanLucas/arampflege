import { index, route, type RouteConfig, type RouteConfigEntry } from "@react-router/dev/routes";
// Slugs are the same in every language; German is the source.
import { jobs } from "./i18n/de/jobs";
import { services } from "./i18n/de/services";
import { builtLocales } from "./i18n/dictionary";
import { defaultLocale, type Locale } from "./i18n/locales";

// Every language of this build (published, plus drafts with I18N_DRAFTS=1) gets the same pages: German without a prefix, the others under
// "/<code>/" with the German paths behind it (docs/PLAN-MEHRSPRACHIGKEIT.md, 2.1).

type Page = { path: string; file: string; id?: string };

const pages: Page[] = [
  { path: "", file: "routes/home.tsx" },
  { path: "leistungen", file: "routes/leistungen.tsx" },
  ...services.map((service) => ({
    path: `leistungen/${service.slug}`,
    file: "routes/leistung.tsx",
    id: `leistung-${service.slug}`,
  })),
  { path: "einsatzgebiet", file: "routes/einsatzgebiet.tsx" },
  { path: "ueber-uns", file: "routes/ueber-uns.tsx" },
  { path: "karriere", file: "routes/karriere.tsx" },
  { path: "karriere/bewerben", file: "routes/bewerben.tsx" },
  ...jobs.map((job) => ({ path: `karriere/${job.slug}`, file: "routes/stelle.tsx", id: `stelle-${job.slug}` })),
  { path: "kontakt", file: "routes/kontakt.tsx" },
  { path: "impressum", file: "routes/impressum.tsx" },
  { path: "datenschutz", file: "routes/datenschutz.tsx" },
  { path: "barrierefreiheit", file: "routes/barrierefreiheit.tsx" },
];

function localeRoutes(locale: Locale): RouteConfigEntry[] {
  if (locale === defaultLocale) {
    return pages.map(({ path, file, id }) => (path === "" ? index(file) : route(path, file, id ? { id } : {})));
  }
  // A module used by several routes needs a distinct id for each of them.
  return pages.map(({ path, file, id }) =>
    route(path === "" ? locale : `${locale}/${path}`, file, { id: `${id ?? file.replace(/\.tsx$/, "")}-${locale}` }),
  );
}

export default [
  ...builtLocales().flatMap(localeRoutes),
  // Unknown addresses. Prerendered once as /404 and served by the host as 404.html
  // (react-router.config.ts, scripts/not-found-page.mjs).
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
