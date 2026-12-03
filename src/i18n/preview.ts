import type { Locale } from "./routes";

/** Keeps “day-to-day” on one line. A normal hyphen is a line-break opportunity. */
const day = "day\u2011to\u2011day";
const Day = "Day\u2011to\u2011day";

/** Copy for the approved preview pages. Norwegian follows the mockups. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en ? "Operiq – Property and Secure" : "Operiq – Drift og Secure",
    homeDescription: en
      ? "Choose Operiq Property for commercial property operations, or Operiq Secure for camera systems in commercial buildings. Karl Johans gate 11, 0154 Oslo."
      : "Velg Operiq Drift for drift av næringseiendom, eller Operiq Secure for kameraanlegg til næringsbygg. Karl Johans gate 11, 0154 Oslo.",
    propertyLine: en ? "Commercial property operations." : "Drift av næringseiendom.",
    secureLine: en ? "Surveillance, security and IT" : "Overvåkning, sikkerhet og IT",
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
    secureIt: en
      ? "We also deliver IT infrastructure for businesses: fibre, networking, websites and adapting AI tools to day-to-day operations."
      : "Vi leverer også IT-infrastruktur for bedrifter: fiber, nettverk, nettsider og tilpasning av AI-verktøy til egen drift.",
    touch: en ? "Contact us" : "Ta kontakt",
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
      ? `Operiq Property looks after the ${day} running of commercial buildings, and follows up tenants, suppliers and agreements. Karl Johans gate 11, 0154 Oslo.`
      : "Operiq Drift tar hånd om den daglige driften av næringsbygg, og følger opp leietakere, leverandører og avtaler. Karl Johans gate 11, 0154 Oslo.",
    propertyH1a: en ? "Commercial property" : "Drift av",
    propertyH1b: en ? "operations." : "næringseiendom.",
    propertyLead: en
      ? `We look after the ${day} running of commercial buildings, and follow up tenants, suppliers and agreements.`
      : "Vi tar hånd om den daglige driften av næringsbygg, og følger opp leietakere, leverandører og avtaler.",
    formName: en ? "Name" : "Navn",
    formCompany: en ? "Company" : "Firma",
    formEmail: en ? "Email" : "E-post",
    formMessage: en ? "Message" : "Melding",
    formDirection: en ? "This concerns" : "Dette gjelder",
    formDrift: en ? "Property" : "Drift",
    formSecure: "Secure",
    formSend: en ? "Send" : "Send",
    formHoney: en ? "Website" : "Nettsted",
    propertyServices: en
      ? [
          ["Operations and management", `${Day} running and technical management of commercial property.`],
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
    aboutMenu: en ? "About" : "Om oss",
    aboutTitle: en ? "About – Operiq" : "Om oss – Operiq",
    aboutDescription: en
      ? "Operiq Secure designs and delivers advanced camera systems for businesses and commercial buildings. Operiq Property assists building owners with day-to-day operation. Karl Johans gate 11, 0154 Oslo."
      : "Operiq Secure prosjekterer og leverer avanserte kameraanlegg for bedrifter og næringsbygg. Operiq Drift bistår gårdeiere med den daglige driften. Karl Johans gate 11, 0154 Oslo.",
    aboutH: en ? "About" : "Om oss",
    aboutSecure: en
      ? "Operiq Secure designs and delivers advanced camera systems for businesses and commercial buildings. We map what the client needs to see and document, and use our expertise in IT and security to choose cameras, plan their placement and size the network and storage."
      : "Operiq Secure prosjekterer og leverer avanserte kameraanlegg for bedrifter og næringsbygg. Vi kartlegger hva kunden trenger å se og dokumentere, og bruker vår kompetanse innen IT og sikkerhet til å velge kameraer, planlegge plasseringen og dimensjonere nettverk og lagring.",
    aboutProperty: en
      ? "Operiq Property assists building owners with the day-to-day operation of commercial buildings. We follow up tenant enquiries, coordinate suppliers and make sure operation and service agreements are followed up."
      : "Operiq Drift bistår gårdeiere med den daglige driften av næringsbygg. Vi følger opp henvendelser fra leietakere, koordinerer leverandører og sørger for at drifts‑ og serviceavtaler følges opp.",
    aboutPartner: en
      ? "Operiq AS is a Hanwha Vision STEP partner."
      : "Operiq AS er Hanwha Vision STEP-partner.",
    aboutSebastian: en
      ? "Sebastian Godtfredsen is CEO and CFO of Operiq AS. He is certified as a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Sebastian Godtfredsen er daglig leder og CFO i Operiq AS. Han er sertifisert som Milestone XProtect Certified Design Engineer (XCDE).",
    aboutSegments: en
      ? "We tailor systems for commercial property, housing cooperatives, shopping centres and buildings with high security requirements."
      : "Vi skreddersyr anlegg for næringseiendom, borettslag, kjøpesentre og bygg med høye sikkerhetskrav.",
  };
}
