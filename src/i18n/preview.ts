import type { Locale } from "./routes";

/** Copy for the approved preview pages. Wording follows the approved text brief. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en ? "Operiq – Property and Secure" : "Operiq – Drift og Secure",
    homeDescription: en
      ? "Video surveillance design and delivery for commercial properties and retail chains. Technical operations and project coordination for commercial property owners."
      : "Prosjektering og levering av kameraanlegg for næringsbygg og butikkjeder. Teknisk drift og prosjektoppfølging for eiere av næringseiendom.",
    propertyLine: en
      ? "Technical operations and project coordination for commercial property owners."
      : "Teknisk drift og prosjektoppfølging for eiere av næringseiendom.",
    secureLine: en
      ? "Video surveillance design and delivery for commercial properties and retail chains."
      : "Prosjektering og levering av kameraanlegg for næringsbygg og butikkjeder.",
    propertyLabel: en ? "Operiq Property" : "Operiq Drift",
    secureLabel: "Operiq Secure",
    contactWord: en ? "Contact" : "Kontakt",
    menuWord: en ? "Property" : "Drift",
    menuWordNext: en ? "Drift" : "Property",
    lockWord: en ? "PROPERTY" : "DRIFT",
    lockWordNext: en ? "DRIFT" : "PROPERTY",

    secureTitle: en
      ? "Video surveillance systems for commercial properties and retail chains – Operiq Secure"
      : "Kameraanlegg for næringsbygg og butikkjeder – Operiq Secure",
    secureDescription: en
      ? "Operiq designs and delivers complete video surveillance systems. We work with organisations planning a new installation or upgrading an existing system, from shopping centre operators and retail chains to embassies."
      : "Operiq prosjekterer og leverer komplette kameraanlegg. Vi bistår kjøpesentre, butikkjeder, ambassader og andre virksomheter som trenger et nytt anlegg eller vil oppgradere et eksisterende.",
    secureHeading: en
      ? ["Video surveillance", "systems for", "commercial properties", "and retail chains"]
      : ["Kameraanlegg for", "næringsbygg og", "butikkjeder"],
    secureLead: en
      ? "Operiq designs and delivers complete video surveillance systems. We work with organisations planning a new installation or upgrading an existing system, from shopping centre operators and retail chains to embassies. You have one supplier responsible for the surveillance system from the initial site survey to handover."
      : "Operiq prosjekterer og leverer komplette kameraanlegg. Vi bistår kjøpesentre, butikkjeder, ambassader og andre virksomheter som trenger et nytt anlegg eller vil oppgradere et eksisterende. Dere får én leverandør med ansvar for kameraleveransen fra befaring til overlevering.",
    secureSeg: en
      ? "What do you need the footage to show when you investigate an incident? The answer guides camera placement, image quality, network design and recording capacity. We select equipment from different manufacturers and explain where your investment will make the greatest difference."
      : "Hva skal dere kunne se når en hendelse må undersøkes? Svaret avgjør hvor kameraene bør stå, hvilken bildekvalitet dere trenger, og hvordan nettverk og lagring skal dimensjoneres. Vi velger utstyr på tvers av produsenter og viser hvilke investeringer som gir størst nytte.",
    secureCta: en ? "Discuss a project" : "Diskuter et prosjekt",
    how: en ? "How we work" : "Se hvordan vi jobber",
    services: en
      ? [
          [
            "Site surveys and system design",
            "We assess the property, review the existing infrastructure and establish your surveillance requirements. You receive a camera layout showing the intended coverage, together with our recommendations and the reasons behind them.",
          ],
          [
            "Installation and handover",
            "We coordinate installation and take responsibility for integrating the cameras, network, recording equipment and video management software. We test the system and provide the documentation your team needs to operate it.",
          ],
          [
            "Upgrades and expansion",
            "We assess which cameras, cabling and systems you can retain and where an upgrade will make the greatest difference. For retail chains, we can develop a common standard and adapt each installation to the individual store.",
          ],
        ]
      : [
          [
            "Befaring og prosjektering",
            "Vi kartlegger eiendommen, eksisterende infrastruktur og kravene til overvåkningen. Dere får en kameraplan som viser hva anlegget skal dekke, hvilke løsninger vi anbefaler, og hvorfor.",
          ],
          [
            "Installasjon og overlevering",
            "Vi koordinerer installasjonen og tar ansvar for at kameraer, nettverk, opptak og videohåndtering fungerer sammen. Vi tester anlegget og leverer dokumentasjonen dere trenger for videre drift.",
          ],
          [
            "Oppgradering og utvidelse",
            "Vi vurderer hvilke kameraer, kabler og systemer dere kan bruke videre, og hvor en oppgradering gir størst effekt. For butikkjeder kan vi utarbeide en felles standard og tilpasse installasjonen til den enkelte butikk.",
          ],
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
    secureContactH: en ? "Planning a project or inviting tenders?" : "Har dere et prosjekt eller en tilbudsforespørsel?",
    secureContactLead: en
      ? "Get in touch at the planning stage or invite us to tender. Please include the properties involved, your intended timetable and any submission deadline."
      : "Ta kontakt tidlig i planleggingen, eller inviter oss til å gi tilbud. Oppgi gjerne hvilke eiendommer det gjelder, ønsket fremdrift og eventuell tilbudsfrist.",

    propertyTitle: en
      ? "Technical operations and project coordination for commercial property – Operiq Property"
      : "Teknisk drift og prosjektoppfølging for næringseiendom – Operiq Drift",
    propertyDescription: en
      ? "Operiq helps commercial property owners assess building systems, review service agreements and keep track of outstanding work. We identify what needs attention first, help you set priorities and coordinate the work on your behalf."
      : "Operiq hjelper gårdeiere med å få oversikt over tekniske anlegg, driftsavtaler og arbeider som må følges opp. Vi kartlegger hva som haster, gir dere grunnlag for å prioritere og følger opp gjennomføringen på deres vegne.",
    propertyHeading: en
      ? ["Technical operations", "and project coordination", "for commercial property"]
      : ["Teknisk drift og", "prosjektoppfølging", "for næringseiendom"],
    propertyLead: en
      ? "Operiq helps commercial property owners assess building systems, review service agreements and keep track of outstanding work. We identify what needs attention first, help you set priorities and coordinate the work on your behalf."
      : "Operiq hjelper gårdeiere med å få oversikt over tekniske anlegg, driftsavtaler og arbeider som må følges opp. Vi kartlegger hva som haster, gir dere grunnlag for å prioritere og følger opp gjennomføringen på deres vegne.",
    propertyCta: en ? "Contact Operiq Property" : "Kontakt Operiq Drift",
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
          [
            "Property reviews and action plans",
            "When you acquire a property or inherit a maintenance backlog, we review building systems, documentation, service agreements and outstanding work. You receive a prioritised action plan.",
          ],
          [
            "Contractors and cost control",
            "We coordinate contractors, handle tenant enquiries and check invoices against agreed terms and completed work.",
          ],
          [
            "Project coordination and documentation",
            "We oversee technical upgrades and repairs on the owner\u2019s behalf. We track progress, resolve questions with contractors and bring together the documentation needed to operate the building.",
          ],
        ]
      : [
          [
            "Kartlegging og driftsplan",
            "Ved overtakelse av en eiendom eller etterslep i driften går vi gjennom tekniske anlegg, dokumentasjon, serviceavtaler og utestående tiltak. Dere får en prioritert oversikt over hva som bør gjøres først.",
          ],
          [
            "Leverandører og kostnadskontroll",
            "Vi koordinerer leverandører, følger opp henvendelser fra leietakere og kontrollerer fakturaer mot avtaler og utført arbeid.",
          ],
          [
            "Prosjektoppfølging og dokumentasjon",
            "Vi følger opp tekniske tiltak og utbedringer på vegne av gårdeier. Vi holder oversikt over fremdriften, avklarer spørsmål med leverandørene og samler dokumentasjonen som trengs i videre drift.",
          ],
        ],
    propertyCaps: en
      ? ["Entrance. Illustration.", "Technical installation. Illustration.", "Documentation. Illustration."]
      : ["Inngangsparti. Illustrasjon.", "Teknisk anlegg. Illustrasjon.", "Dokumentasjon. Illustrasjon."],
    propertyContactH: en ? "Need a clearer picture of your property\u2019s operations?" : "Trenger dere bedre oversikt over driften?",
    propertyContactLead: en
      ? "Tell us about the property and where you need support. We can help with an initial review, a specific project or ongoing operational support."
      : "Fortell oss om eiendommen og hva dere trenger hjelp til. Vi kan bistå med en innledende kartlegging, et avgrenset prosjekt eller løpende oppfølging.",
    privacy: en ? "Privacy" : "Personvern",
    aboutMenu: en ? "About" : "Om oss",
    aboutTitle: en ? "About Operiq" : "Om Operiq",
    aboutDescription: en
      ? "Operiq brings together commercial property operations and video surveillance design. Our experience in day-to-day building operations informs how we design each system."
      : "Operiq kombinerer teknisk eiendomsdrift med prosjektering av kameraanlegg. Erfaring fra den daglige driften av næringsbygg gir oss innsikt i hvordan eiendommene brukes.",
    aboutH: en ? "About Operiq" : "Om Operiq",
    aboutIntro: en
      ? "Operiq brings together commercial property operations and video surveillance design. Our experience in day-to-day building operations informs how we design each system. We consider how people use the property, what the footage needs to show and what the operations team will need after handover."
      : "Operiq kombinerer teknisk eiendomsdrift med prosjektering av kameraanlegg. Erfaring fra den daglige driften av næringsbygg gir oss innsikt i hvordan eiendommene brukes, hvilke hendelser kunden trenger å dokumentere, og hva driftspersonalet trenger når anlegget er overlevert.",
    aboutSecure: en
      ? "Operiq Secure designs and delivers video surveillance systems for organisations. We select the cameras, network infrastructure and video management software for each project and take responsibility for the complete surveillance system."
      : "Operiq Secure prosjekterer og leverer kameraanlegg for profesjonelle kunder. Vi velger kameraer, nettverk og systemer for videohåndtering ut fra kravene i hvert prosjekt og tar ansvar for den samlede kameraleveransen.",
    aboutProperty: en
      ? "Operiq Property supports commercial property owners with technical operations, contractor coordination and project delivery."
      : "Operiq Drift bistår eiere av næringseiendom med teknisk drift, leverandøroppfølging og gjennomføring av prosjekter.",
    aboutClose: en
      ? "Operiq AS is a Hanwha Vision STEP Partner. Managing Director Sebastian Godtfredsen holds the Milestone XProtect Certified Design Engineer (XCDE) certification."
      : "Operiq AS er Hanwha Vision STEP-partner. Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
    touch: en ? "Contact us" : "Ta kontakt",
  };
}
