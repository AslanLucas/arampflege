/** A WhatsApp Business number, international without "+" for wa.me, and as shown. */
export type WhatsApp = { number: string; display: string };

// Single source for the care service's master data, the same in every language (texts such as the
// office hours are in app/i18n/<locale>/site.ts). Placeholders are tracked in docs/OFFENE-PUNKTE.md.
export const site = {
  /** Wordmark next to the logo; titles and running text use legalName (client, 2026-11-30). */
  name: "Aram Pflege",
  legalName: "Aram Pflege GmbH",
  /** Production address, for canonical URLs, link previews and the sitemap. */
  url: "https://arampflege.de",
  /** Short form for running text: "in Gronau und den umliegenden Gemeinden". */
  region: "Gronau",
  /** Places served, confirmed by the client on 2026-10-22 ("u. a."; more places nearby on request). */
  places: [
    { name: "Gronau", postalCode: "48599" },
    { name: "Gronau-Epe", postalCode: "48599" },
    { name: "Ochtrup", postalCode: "48607" },
    { name: "Heek", postalCode: "48619" },
    { name: "Ahaus", postalCode: "48683" },
  ],
  phone: {
    display: "02562\u00a08162218",
    href: "tel:+4925628162218",
  },
  email: {
    display: "info@arampflege.de",
    href: "mailto:info@arampflege.de",
  },
  /**
   * WhatsApp Business (customer idea 2026-11-30). null until the account exists: the contact card
   * then shows a placeholder and the mobile contact bar has no WhatsApp button. Only ever a plain
   * wa.me link, never an embedded widget, so nothing reaches Meta before a visitor taps it.
   */
  whatsapp: null as WhatsApp | null,
  address: {
    street: "Ochtruper Straße 83",
    postalCodeAndCity: "48599 Gronau (Westfalen)",
    /** Opens the office in Google Maps (app on phones); Google is only contacted when the visitor clicks. */
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Aram%20Pflege%20GmbH%2C%20Ochtruper%20Stra%C3%9Fe%2083%2C%2048599%20Gronau",
  },
  register: {
    court: "Amtsgericht Coesfeld",
    number: "HRB 24086",
  },
  managingDirector: "Stephan Gabriel",
  /** Institutionskennzeichen for billing with health and care insurers (client, 2026-11-30). */
  institutionCode: "462560774",
  supervisoryAuthority: {
    name: "Kreis Borken, WTG-Behörde (Heimaufsicht)",
    street: "Burloer Straße 93",
    postalCodeAndCity: "46325 Borken",
  },
  /** For structured data (schema.org openingHoursSpecification). */
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:00" },
  /** Days after which requests and applications are deleted automatically (confirmed 2026-10-23); must match
   * "Retention" in backend/src/Pflege.Api/appsettings.json (checked by datenschutz.test.tsx). */
  retention: { requestDays: 90, applicationDays: 180 },
} as const;

/** Opens a chat in the WhatsApp app or on WhatsApp's website. */
export function whatsappHref(whatsapp: WhatsApp): string {
  return `https://wa.me/${whatsapp.number}`;
}
