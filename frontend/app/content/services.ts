// Language-neutral shape of the services; the texts are in app/i18n/<locale>/services.ts.

/** Who pays, with the legal basis. The check date stays open until the client approves the text. */
export type Costs = {
  text: string[];
  source: string;
  /** ISO date, e.g. "2026-10-01"; null until the client has approved the text */
  checkedOn: string | null;
};

export type Fact = {
  label: string;
  value: string;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  /** Alt text of the photo in public/images/leistungen/<slug>-<width>.(avif|webp) */
  photoAlt: string;
  /** Decorative scene in public/animations shown instead of the photo at the top of the page. */
  heroAnimation?: { src: string; width: number; height: number };
  /** Key facts below the page title; the first one names who pays. */
  facts: [Fact, Fact, Fact];
  /** True while audience, scope, costs and application are unreviewed drafts. */
  draft: boolean;
  audience: string;
  scope: string[];
  costs: Costs;
  /** One entry per step; rendered as a numbered list. */
  application: string[];
};

export type Payer = {
  name: string;
  basis: string;
  text: string;
};

/** Up to three scope items for teasers; placeholders stay on the detail page. */
export function serviceHighlights(service: Service): string[] {
  return service.scope.filter((item) => !item.startsWith("[[")).slice(0, 3);
}

export function servicePath(service: Service): string {
  return `/leistungen/${service.slug}`;
}

export function serviceBySlug(services: Service[], slug: string | undefined): Service | undefined {
  return services.find((service) => service.slug === slug);
}
