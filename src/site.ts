/**
 * Site-wide facts. Phone is intentionally empty until the owner approves a number.
 *
 * Telefonen er Sebastian Godtfredsens eget nummer, godkjent for publisering.
 *
 * Merket er Plate 1.1. Header og bunntekst bruker logo-secure-white-sand.svg.
 *
 * TODO(eier): Skal «MVA» stå ved org.nr? Det er utelatt til du bekrefter.
 */
export const site = {
  name: "Operiq",
  legalName: "Operiq AS",
  orgNr: "927 212 056",
  email: "post@operiq.no",
  /** Enquiry address for the page form. Not a secret. */
  enquiryEmail: "sebastian@operiq.no",
  /** Unpublished. Do not render this number. */
  phone: "",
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
  /** Public Turnstile site key. The secret is TURNSTILE_SECRET_KEY in Pages, not here. */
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
  { path: "/kameraovervaking" },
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
  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url + "/",
    email: site.email,
    logo: new URL("/brand/logo-white.svg", site.url).href,
    image: new URL("/og.jpg", site.url).href,
    description: site.description,
    areaServed: {
      "@type": "Country",
      name: "Norway",
    },
    address: businessPostalAddress(),
    identifier: {
      "@type": "PropertyValue",
      name: "Organisasjonsnummer",
      value: site.orgNr,
    },
  };

  if (site.phone) {
    organization.telephone = site.phone;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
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
