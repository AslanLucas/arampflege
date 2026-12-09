import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
  type ShouldRevalidateFunction,
} from "react-router";
import type { Route } from "./+types/root";
import { Container } from "./components/Container/Container";
import { LocaleLink } from "./components/LocaleLink/LocaleLink";
import { SiteLayout } from "./components/SiteLayout/SiteLayout";
import { site } from "./content/site";
import { localBusiness, toJsonLd } from "./content/structuredData";
import { localeData, type LocaleData } from "./i18n/dictionary";
import { fill, fillNodes } from "./i18n/format";
import { defaultLocale, localeInfo, splitLocale } from "./i18n/locales";
import { useDictionary } from "./i18n/useDictionary";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";

export const links: Route.LinksFunction = () => [
  ...[
    "/fonts/atkinson-hyperlegible-next-latin-400-normal.woff2",
    "/fonts/plus-jakarta-sans-latin-500-normal.woff2",
  ].map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  })),
  // The heart from the logo without the wordmark, which is unreadable at tab size. "?v=2" makes
  // browsers drop icons they cached from earlier deployments.
  { rel: "icon", href: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48" },
  { rel: "icon", href: "/favicon-32.png?v=2", type: "image/png", sizes: "32x32" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
];

// Runs at build time for every prerendered page: the page's language comes from its URL prefix.
export function loader({ request }: Route.LoaderArgs): LocaleData {
  return localeData(splitLocale(new URL(request.url).pathname).locale);
}

// Load the other dictionary when a link leads into another language.
export const shouldRevalidate: ShouldRevalidateFunction = ({ currentUrl, nextUrl, defaultShouldRevalidate }) =>
  splitLocale(currentUrl.pathname).locale !== splitLocale(nextUrl.pathname).locale || defaultShouldRevalidate;

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  const data = useRouteLoaderData<LocaleData>("root");
  const locale = data?.locale ?? defaultLocale;

  return (
    <html lang={locale} dir={localeInfo[locale].dir}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <Meta />
        <Links />
        {localeInfo[locale].fonts?.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(localBusiness) }} />
      </head>
      <body>
        <SiteLayout>{children}</SiteLayout>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return <ErrorPage notFound={notFound}>{import.meta.env.DEV && error instanceof Error && <pre>{error.stack}</pre>}</ErrorPage>;
}

type ErrorPageProps = {
  notFound: boolean;
  children?: ReactNode;
};

/** Shared by the error boundary and the prerendered 404 page (routes/not-found.tsx). */
export function ErrorPage({ notFound, children }: ErrorPageProps) {
  const { common, errors } = useDictionary();

  return (
    <Container>
      <title>{`${notFound ? errors.notFoundTitle : errors.errorTitle} – ${site.legalName}`}</title>
      <meta name="robots" content="noindex" />
      <h1>{notFound ? errors.notFoundHeading : errors.errorHeading}</h1>
      <p>
        {fillNodes(errors.help, {
          home: <LocaleLink to="/">{errors.home}</LocaleLink>,
          call: <a href={site.phone.href}>{fill(common.callNumber, { phone: site.phone.display })}</a>,
        })}
      </p>
      {children}
    </Container>
  );
}
