/**
 * Site-wide facts. The telephone is in JSON-LD only and is not shown on the pages.
 *
 * Merket er Plate 1.1. Headeren bruker logo-white.svg på alle sider.
 *
 * TODO(eier): Skal «MVA» stå ved org.nr? Det er utelatt til du bekrefter.
 */
export const site = {
  name: "Operiq",
  legalName: "Operiq AS",
  orgNr: "927 212 056",
  email: "post@operiq.no",
  /** JSON-LD telephone. Not rendered on the pages. */
  telephone: "+47 919 94 544",
  /** E.164 form of the JSON-LD number. Not rendered on the pages. */
  telephoneE164: "+4791994544",
  /** Enquiry address for the page form. Not a secret. */
  enquiryEmail: "post@operiq.no",
  city: "Oslo",
  url: "https://operiq.no",
  locale: "nb_NO",
  /**
   * Forretningsadresse. Postadresse (postalAddress) vises bare på personvernsiden,
   * aldri som kontor- eller forretningsadresse.
   * Dekning er en egen setning: no «Leverer i hele landet», en «Delivering throughout Norway».
   */
  address: {
    street: "Karl Johans gate 11",
    postalCode: "0154",
    locality: "Oslo",
    country: "NO",
  },
  postalAddress: {
    street: "Langelandveien 9",
    postalCode: "3420",
    locality: "Lierskogen",
    country: "NO",
  },
  coverage: {
    nb: "Leverer i hele landet",
    en: "Delivering throughout Norway",
  },
  description:
    "Operiq prosjekterer og monterer kameraovervåkning for næringsbygg. Du eier anlegget. Opptak lagres lokalt. Karl Johans gate 11, Oslo. Leverer i hele landet.",
  /**
   * The form posts to /api/contact. Delivery uses Resend only when
   * RESEND_API_KEY, CONTACT_TO and CONTACT_FROM are set in the host.
   * Do not put those values in the repo. Without them the endpoint returns 503.
   */
  contactMode: "server" as const,
  /**
   * Production Turnstile site key. Pages builds use PUBLIC_TURNSTILE_SITE_KEY
   * via resolveTurnstileSiteKey(). The secret is TURNSTILE_SECRET_KEY, not here.
   */
  turnstileSiteKey: "0x4AAAAAAGKqOVUuNIkKxLIa",
  turnstilePrivacyUrl: "https://www.cloudflare.com/turnstile-privacy-policy/",
};

export function legalLineFor(locale: "nb" | "en" = "nb"): string {
  const label = locale === "en" ? "Org. no." : "org.nr";
  return `${site.legalName} · ${label} ${site.orgNr}`;
}

function formatStreetLine(address: { street: string; postalCode: string; locality: string }): string {
  return `${address.street}, ${address.postalCode} ${address.locality}`;
}

/** Forretningsadresse, synlig i bunntekst, om oss, kontakt og kamera-info. */
export function businessAddressLine(): string {
  return formatStreetLine(site.address);
}

/** Postadresse. Bare personvernsiden. */
export function postalAddressLine(): string {
  return formatStreetLine(site.postalAddress);
}

/** Schema.org PostalAddress for forretningsadressen. Ikke postadressen. */
export function businessPostalAddress(): Record<string, string> {
  return {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.locality,
    addressCountry: site.address.country,
  };
}

const shareImage = new URL("/og/operiq-share-2026-12b.png", site.url).href;

/** Monday–Friday 09:00–16:00, one specification so the hours cannot disagree with themselves. */
export function openingHoursSpecification(): Record<string, unknown> {
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "16:00",
  };
}

/**
 * One business entity. LocalBusiness carries the office hours; Organization keeps
 * legalName, the organisation number and the existing @id the Service points at.
 */
export function organizationEntity(options: {
  description: string;
  identifierName: string;
  inLanguage?: string;
  image?: string;
}): Record<string, unknown> {
  return {
    "@type": ["LocalBusiness", "Organization"],
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    legalName: site.legalName,
    url: `${site.url}/`,
    email: site.email,
    telephone: site.telephone,
    logo: new URL("/brand/logo-white.svg", site.url).href,
    image: options.image ?? shareImage,
    description: options.description,
    ...(options.inLanguage ? { inLanguage: options.inLanguage } : {}),
    areaServed: {
      "@type": "Country",
      name: "Norway",
    },
    address: businessPostalAddress(),
    openingHoursSpecification: [openingHoursSpecification()],
    identifier: {
      "@type": "PropertyValue",
      name: options.identifierName,
      value: site.orgNr,
    },
  };
}

export const legalLine = legalLineFor("nb");

export const nav = [
  { href: "/naeringsbygg", label: "Næringsbygg" },
  { href: "/lager-og-logistikk", label: "Lager" },
  { href: "/eiendomsportefoljer", label: "Portefølje" },
  { href: "/#referanse", label: "Referanser" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const pages = [
  { path: "/" },
  { path: "/secure" },
  { path: "/naeringsbygg" },
  { path: "/lager-og-logistikk" },
  { path: "/eiendomsportefoljer" },
  { path: "/eksisterende-kameraanlegg" },
  { path: "/butikk" },
  { path: "/om-oss" },
  { path: "/kontakt" },
  { path: "/personvern" },
  { path: "/kamera-info" },
] as const;

export function canonicalUrl(path: string): string {
  return new URL(path || "/", site.url).href;
}

export function organizationJsonLd(): Record<string, unknown> {
  const orgId = `${site.url}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationEntity({
        description: site.description,
        identifierName: "Organisasjonsnummer",
      }),
      {
        "@type": "Service",
        name: "Kameraovervåkning for næringsbygg",
        serviceType: "Kameraovervåkning",
        provider: { "@id": orgId },
        areaServed: {
          "@type": "Country",
          name: "Norway",
        },
        description: site.description,
      },
    ],
  };
}
