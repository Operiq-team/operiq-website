import type { Locale } from "./routes";

/** Copy for the approved preview pages. Norwegian follows the mockups. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en ? "Operiq – Property and Secure" : "Operiq – Drift og Secure",
    homeDescription: en
      ? "Choose Operiq Property for commercial property operations, or Operiq Secure for camera systems in commercial buildings. Karl Johans gate 11, 0154 Oslo."
      : "Velg Operiq Drift for drift av næringseiendom, eller Operiq Secure for kameraanlegg til næringsbygg. Karl Johans gate 11, 0154 Oslo.",
    propertyLine: en ? "Commercial property operations." : "Drift av næringseiendom.",
    secureLine: en ? "Camera systems for commercial buildings." : "Kameraanlegg for næringsbygg.",
    propertyLabel: en ? "Operiq Property" : "Operiq Drift",
    secureLabel: "Operiq Secure",
    contactWord: en ? "Contact" : "Kontakt",
    menuWord: en ? "Property" : "Drift",
    menuWordNext: en ? "Drift" : "Property",
    lockWord: en ? "PROPERTY" : "DRIFT",
    lockWordNext: en ? "DRIFT" : "PROPERTY",

    secureTitle: en ? "Intelligent surveillance – Operiq Secure" : "Intelligent overvåkning – Operiq Secure",
    secureDescription: en
      ? "Modern surveillance systems for commercial properties and real estate portfolios. You own the system. Recordings stay on site. Karl Johans gate 11, Oslo."
      : "Moderne kameraanlegg for næringsbygg og eiendomsporteføljer. Du eier anlegget. Opptak lagres lokalt. Karl Johans gate 11, Oslo.",
    secureH1a: en ? "Intelligent Surveillance." : "Intelligent overvåkning.",
    secureH1b: en ? "You Own the System." : "Du eier den.",
    secureLead: en
      ? "Modern surveillance systems for commercial properties and real estate portfolios. Greater visibility, full control of your equipment and predictable costs – without unnecessary vendor lock-in."
      : "Moderne kameraanlegg for næringsbygg og eiendomsporteføljer. Bedre oversikt, full kontroll over eget utstyr og forutsigbare kostnader – uten unødvendig leverandørbinding.",
    secureSeg: en
      ? "We tailor systems for commercial property, housing cooperatives, shopping centres and buildings with high security requirements."
      : "Vi skreddersyr anlegg for næringseiendom, borettslag, kjøpesentre og bygg med høye sikkerhetskrav.",
    survey: en ? "Book a survey" : "Bestill befaring",
    surveyArrow: en ? "Book a survey →" : "Bestill befaring →",
    how: en ? "See how we work" : "Se hvordan vi jobber",
    services: en
      ? [
          ["System design", "On-site survey, camera plan and drawings. We supply all makes and adapt the system to the building."],
          ["Installation", "Cabling and mounting, fibre where the distance requires it. A separate camera network with PoE and UPS. O&M documentation at handover."],
          ["Existing systems", "Extension and upgrade of a system you already have."],
        ]
      : [
          ["Prosjektering", "Befaring på stedet, kameraplan og tegninger. Vi leverer alle merker og tilpasser anlegget til bygget."],
          ["Installasjon", "Kabling og montering, fiber der avstanden krever det. Eget kameranett med PoE og UPS. FDV-dokumentasjon ved overlevering."],
          ["Eksisterende anlegg", "Utvidelse og oppgradering av anlegg du allerede har."],
        ],
    secureCaps: en
      ? ["Cameras on the façade. Illustration.", "Camera detail. Illustration.", "Camera network. Illustration."]
      : ["Kameraer på fasaden. Illustrasjon.", "Kameradetalj. Illustrasjon.", "Kameranett. Illustrasjon."],
    refs: en ? "References" : "Referanser",
    kirk: en
      ? "Complete, advanced camera surveillance with its own fibre infrastructure in central Oslo."
      : "Komplett, avansert kameraovervåkning med egen fiberinfrastruktur i Oslo sentrum.",
    hegde: en
      ? "Complete, advanced camera surveillance in a commercial building."
      : "Komplett, avansert kameraovervåkning i næringsbygg.",
    cred: en
      ? "Operiq AS is a Hanwha Vision STEP partner. Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Operiq AS er Hanwha Vision STEP-partner. Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",

    propertyTitle: en ? "Commercial property operations – Operiq Property" : "Drift av næringseiendom – Operiq Drift",
    propertyDescription: en
      ? "Operiq Property looks after the day-to-day running of commercial buildings, and follows up tenants, suppliers and agreements. Karl Johans gate 11, 0154 Oslo."
      : "Operiq Drift tar hånd om den daglige driften av næringsbygg, og følger opp leietakere, leverandører og avtaler. Karl Johans gate 11, 0154 Oslo.",
    propertyH1a: en ? "Commercial property" : "Drift av",
    propertyH1b: en ? "operations." : "næringseiendom.",
    propertyLead: en
      ? "We look after the day-to-day running of commercial buildings, and follow up tenants, suppliers and agreements."
      : "Vi tar hånd om den daglige driften av næringsbygg, og følger opp leietakere, leverandører og avtaler.",
    touch: en ? "Get in touch" : "Ta kontakt",
    propertyServices: en
      ? [
          ["Operations and management", "Day-to-day running and technical management of commercial property."],
          ["Tenants and suppliers", "Follow-up of tenants, suppliers and agreements."],
          ["Documentation", "O&M documentation and internal control."],
        ]
      : [
          ["Drift og forvaltning", "Daglig drift og teknisk forvaltning av næringseiendom."],
          ["Leietakere og leverandører", "Oppfølging av leietakere, leverandører og avtaler."],
          ["Dokumentasjon", "FDV-dokumentasjon og internkontroll."],
        ],
    propertyCaps: en
      ? ["Entrance. Illustration.", "Technical installation. Illustration.", "Documentation. Illustration."]
      : ["Inngangsparti. Illustrasjon.", "Teknisk anlegg. Illustrasjon.", "Dokumentasjon. Illustrasjon."],
    propertyRef: en ? "Reference – text follows approval." : "Referanse – tekst kommer etter godkjenning",
    privacy: en ? "Privacy" : "Personvern",
    role: en ? "Managing Director" : "daglig leder",
  };
}
