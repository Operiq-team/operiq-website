import type { Locale } from "./routes";

/** Copy for the approved preview pages. Wording follows the approved text brief. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en
      ? "Operiq – Surveillance systems"
      : "Operiq – Kameraovervåking for virksomheter",
    homeTabTitle: en ? "Operiq – Surveillance systems" : "Operiq – Kameraovervåking for virksomheter",
    homeDescription: en
      ? "Operiq designs, installs and operates surveillance systems for businesses and public sector organisations. Our work ranges from individual installations to complex projects across multiple sites."
      : "Operiq prosjekterer, installerer og drifter kamerasystemer for private og offentlige virksomheter. Vi tar oppdrag fra enkeltinstallasjoner til komplekse prosjekter på tvers av flere lokasjoner.",
    homeH: en ? "Surveillance systems" : "Kameraovervåking for virksomheter",
    homeLead: en
      ? "Operiq designs, installs and operates surveillance systems for businesses and public sector organisations. We select technology based on what the footage needs to show, which parts of your existing system you can keep, and what the system will cost to run."
      : "Operiq prosjekterer, installerer og drifter kamerasystemer for private og offentlige virksomheter. Vi velger teknologi ut fra hva opptakene skal vise, hva dere kan bruke videre, og hva løsningen vil koste å drifte.",
    fieldSecureHeading: en ? "Surveillance systems" : "Kameraovervåking",
    fieldSecureText: en
      ? "Design, installation and operation for businesses and public sector organisations."
      : "Prosjektering, installasjon og drift for private og offentlige virksomheter.",
    fieldProjectsHeading: en ? "Selected projects" : "Referanseprosjekter",
    fieldProjectsText: en
      ? "Explore two surveillance projects in Oslo."
      : "Se hvordan vi har løst konkrete oppdrag i Oslo.",
    tenderLink: en ? "Project and tender enquiries" : "Prosjekt- og anbudsforespørsler",
    menuSecure: en ? "Surveillance systems" : "Kameraovervåking",
    menuProjects: en ? "Projects" : "Referanser",
    contactWord: en ? "Contact" : "Kontakt",
    menuToggle: en ? "Menu" : "Meny",

    secureTitle: en
      ? "Surveillance system design and delivery – Operiq"
      : "Systemer for kameraovervåking – Operiq",
    secureDescription: en
      ? "We start with what the footage needs to show and which parts of your existing system can be retained. We select cameras, network equipment and software from a range of manufacturers, taking account of both the initial investment and ongoing operating costs."
      : "Hva skal opptakene dokumentere, og hva kan brukes videre av dagens utstyr? Det er utgangspunktet når vi prosjekterer et kamerasystem. Vi velger kameraer, nettverk og programvare fra flere produsenter og vurderer både investeringen og hva systemet vil koste å drifte.",
    secureHeading: en ? "Surveillance system design and delivery" : "Systemer for kameraovervåking",
    secureLead: en
      ? "We start with what the footage needs to show and which parts of your existing system can be retained. We select cameras, network equipment and software from a range of manufacturers, taking account of both the initial investment and ongoing operating costs."
      : "Hva skal opptakene dokumentere, og hva kan brukes videre av dagens utstyr? Det er utgangspunktet når vi prosjekterer et kamerasystem. Vi velger kameraer, nettverk og programvare fra flere produsenter og vurderer både investeringen og hva systemet vil koste å drifte.",
    secureSeg: en ? "" : "",
    secureCta: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    viewProjects: en ? "View selected projects" : "Se referanseprosjekter",
    tender: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    tenderHref: en
      ? "mailto:post@operiq.no?subject=Invitation%20to%20tender"
      : "mailto:post@operiq.no?subject=Tilbudsforesp%C3%B8rsel",
    services: en
      ? [
          [
            "Site survey and design",
            "During the site survey we record the areas the cameras need to cover, the lighting and the infrastructure on site. You receive a camera layout with the reasoning for placement, network and storage.",
          ],
          [
            "Installation and handover",
            "A single project manager oversees the work from the initial site survey through to handover. We coordinate the installation, test that the cameras, recording and software work together, and hand over the documentation your team needs to operate the system.",
          ],
          [
            "Upgrades and expansion",
            "We assess which parts of the existing system can be retained and what should be upgraded. For organisations with several sites, we can prepare a common standard and plan the work in stages.",
          ],
          [
            "Operation and maintenance",
            "Operiq can look after the surveillance system after handover. We agree which parts of the system we will operate, how often it will be checked, and how faults will be followed up.",
          ],
        ]
      : [
          [
            "Befaring og prosjektering",
            "På befaringen kartlegger vi områdene kameraene skal dekke, lysforholdene og infrastrukturen på stedet. Dere får en kameraplan med begrunnelse for plassering, nettverk og lagring.",
          ],
          [
            "Installasjon og overlevering",
            "Én prosjektleder følger leveransen fra befaring til overlevering. Vi koordinerer installasjonen, tester at kameraer, opptak og programvare fungerer sammen, og overleverer dokumentasjonen dere trenger i driften.",
          ],
          [
            "Oppgradering og utvidelse",
            "Vi vurderer hvilke deler av det eksisterende systemet som kan brukes videre, og hva som bør oppgraderes. For virksomheter med flere lokasjoner kan vi utarbeide en felles standard og planlegge gjennomføringen i etapper.",
          ],
          [
            "Drift og vedlikehold",
            "Operiq kan følge opp kamerasystemet etter overlevering. Vi avtaler hvilke deler av systemet vi skal drifte, hvor ofte det skal kontrolleres, og hvordan feil skal følges opp.",
          ],
        ],
    refs: en ? "Selected projects" : "Referanseprosjekter",
    kirkTitle: "Kirkeristen, Oslo",
    kirkKicker: en ? "Video surveillance and network infrastructure" : "Kameraovervåking og digital infrastruktur",
    kirkClient: en ? "Client: Fauna Kirkeristen AS" : "Oppdragsgiver: Fauna Kirkeristen AS",
    kirkParas: en
      ? [
          "Fauna Eiendom and Andenæs AS are developing Kirkeristen into a food destination in central Oslo. The historic property will be refurbished over several years to accommodate restaurants, shops and other tenants.",
          "Operiq designed and installed the surveillance system at Kirkeristen and built a fibre network across the property. Fibre was chosen for the long cable runs and provides a foundation for new network services as the property is developed.",
          "Operiq is responsible for operating the surveillance system and for the continued development of the property\u2019s digital infrastructure.",
        ]
      : [
          "Fauna Eiendom og Andenæs AS utvikler Kirkeristen til en matattraksjon i Oslo sentrum. Det historiske anlegget skal rehabiliteres over flere år og få plass til restauranter, utsalgssteder og andre leietakere.",
          "Operiq har prosjektert og installert kamerasystemet på Kirkeristen og etablert et fibernett på eiendommen. Fiber ble valgt på grunn av de lange kabelstrekkene og gir et grunnlag for nye nettverkstjenester etter hvert som eiendommen utvikles.",
          "Operiq har ansvar for driften av kamerasystemet og for videreutviklingen av eiendommens digitale infrastruktur.",
        ],
    kirkAlt: en
      ? "The illuminated brick façade and arched entrance of Kirkeristen in Oslo."
      : "Kirkeristens opplyste teglfasade og buede inngangsparti i Oslo.",
    hegdeTitle: "Hegdehaugsveien 36, Oslo",
    hegdeKicker: en ? "Surveillance system replacement and expansion" : "Utskifting og utvidelse av kamerasystemet",
    hegdeParas: en
      ? [
          "Hegdehaugsveien 36 is a residential building with commercial premises at street level. Operiq removed the existing surveillance system and installed a new one with video recording and storage.",
          "The upgrade extended coverage across the property. The system now covers areas including the car park, waste rooms, basement and communal stairwells.",
          "Operiq is responsible for ongoing maintenance of the surveillance system.",
        ]
      : [
          "Hegdehaugsveien 36 er et boligsameie med næringslokaler på gateplan. Operiq demonterte det eksisterende kamerasystemet og erstattet det med et nytt system for kameraovervåking, opptak og lagring.",
          "Som del av oppgraderingen utvidet vi dekningen. Systemet dekker i dag blant annet parkeringshuset, avfallsrom, kjeller og oppganger.",
          "Operiq har ansvar for løpende vedlikehold av kamerasystemet.",
        ],
    hegdeAlt: en
      ? "Hegdehaugsveien 36 with flats above illuminated commercial premises at street level."
      : "Hegdehaugsveien 36 med boliger over opplyste næringslokaler på gateplan.",
    cred: en
      ? "Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner. Managing Director Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner. Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
    sectorsLabel: en ? "Example applications" : "Eksempler på bruksområder",
    sectors: en
      ? [
          ["Retail chains", "retail"],
          ["Shopping centres and commercial properties", "commercial"],
          ["Property portfolios", "portfolio"],
          ["Warehouses and logistics", "warehouse"],
          ["Existing surveillance systems", "existing"],
        ]
      : [
          ["Butikkjeder", "retail"],
          ["Kjøpesentre og næringsbygg", "commercial"],
          ["Eiendomsporteføljer", "portfolio"],
          ["Lager og logistikk", "warehouse"],
          ["Eksisterende kamerasystemer", "existing"],
        ],
    secureContactH: en ? "Project and tender enquiries" : "Prosjekt- og anbudsforespørsler",
    secureContactLead: en
      ? "Tell us what the system needs to cover, where the work will take place and any deadline for submitting a proposal."
      : "Beskriv gjerne hva systemet skal dekke, hvor prosjektet skal gjennomføres, og eventuell tilbudsfrist.",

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
    formCompany: en ? "Organisation" : "Virksomhet",
    formEmail: en ? "Email" : "E-post",
    formMessage: en ? "Message" : "Melding",
    formSend: en ? "Send enquiry" : "Send forespørsel",
    formOk: en
      ? "Thank you for your enquiry. We have received your message."
      : "Takk for henvendelsen. Vi har mottatt meldingen din.",
    formErr: en
      ? "The message was not sent. Your message is still in the form. Try again."
      : "Meldingen ble ikke sendt. Teksten står fortsatt i skjemaet. Prøv igjen.",
    formErrTurnstile: en
      ? "The security check was not confirmed. Your message is still in the form. Try again, or write to post@operiq.no."
      : "Sikkerhetssjekken ble ikke bekreftet. Teksten står fortsatt i skjemaet. Prøv igjen, eller skriv til post@operiq.no.",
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
      ? "Operiq brings together surveillance system design and project management. We design the system so that cameras, network infrastructure, storage and software work together. We manage the project from initial requirements through to handover."
      : "Operiq kombinerer teknisk prosjektering og prosjektledelse innen kameraovervåking. Vi planlegger kameraer, nettverk, lagring og programvare som ett system og følger leveransen fra kravavklaring til overlevering.",
    aboutH: en ? "About Operiq" : "Om Operiq",
    aboutIntro: en
      ? "Operiq brings together surveillance system design and project management. We design the system so that cameras, network infrastructure, storage and software work together. We manage the project from initial requirements through to handover. Our experience in property operations informs how we plan for day-to-day use and maintenance."
      : "Operiq kombinerer teknisk prosjektering og prosjektledelse innen kameraovervåking. Vi planlegger kameraer, nettverk, lagring og programvare som ett system og følger leveransen fra kravavklaring til overlevering. Erfaring fra teknisk eiendomsdrift gir oss et praktisk perspektiv på hvordan systemene skal brukes og vedlikeholdes.",
    aboutDriftLink: en ? "Operiq Property: technical operations and project coordination" : "Operiq Drift: teknisk drift og prosjektoppfølging",
    aboutName: "Sebastian Godtfredsen",
    aboutRole: en ? "Managing Director" : "Daglig leder",
    aboutCert: "Milestone XProtect Certified Design Engineer (XCDE)",
    aboutClose: en
      ? "Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner."
      : "Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.",
    touch: en ? "Contact us" : "Ta kontakt",
    backToSecure: en ? "Surveillance system design and delivery" : "Systemer for kameraovervåking",
    topics: {
      retail: {
        title: en ? "Surveillance systems for retail chains – Operiq" : "Kameraovervåking for butikkjeder – Operiq",
        description: en
          ? "A retail chain can use a common standard for surveillance even when the shops differ in size and layout. We plan the rollout in stages, with one project manager for the chain."
          : "En butikkjede kan ha en felles standard for kameraovervåking selv om butikkene har ulik størrelse og planløsning. Vi planlegger utrullingen i etapper, med én prosjektleder for kjeden.",
        heading: en ? "Surveillance systems for retail chains" : "Kameraovervåking for butikkjeder",
        lead: en
          ? "A retail chain can use a common standard for surveillance even when the shops differ in size and layout. We plan the rollout in stages, with one project manager for the chain."
          : "En butikkjede kan ha en felles standard for kameraovervåking selv om butikkene har ulik størrelse og planløsning. Vi planlegger utrullingen i etapper, med én prosjektleder for kjeden.",
        columns: en
          ? [
              ["Common to the chain", "Which equipment the shops will use, how it connects to the network, and how the installations are documented."],
              ["Adapted to each shop", "We adapt camera placement and coverage to entrances, the sales floor and goods receiving areas."],
            ]
          : [
              ["Felles for kjeden", "Hvilket utstyr butikkene skal bruke, hvordan det kobles til nettverket, og hvordan installasjonene dokumenteres."],
              ["Tilpasses hver butikk", "Vi tilpasser kameraplassering og dekning til innganger, salgsflate og varemottak."],
            ],
        cta: en ? "Discuss a retail rollout" : "Diskuter et prosjekt for kjeden",
      },
      centres: {
        title: en ? "Surveillance systems for shopping centres and commercial properties – Operiq" : "Kameraovervåking for kjøpesentre og næringsbygg – Operiq",
        description: en
          ? "With the property owner or centre management, we agree what the footage needs to show at entrances, in shared areas, in parking areas and at loading bays. We plan the installation around opening hours and activity in the building."
          : "Sammen med gårdeier eller senterledelse avklarer vi hva opptakene skal dokumentere ved innganger, i fellesarealer, på parkeringsområder og ved varemottak. Vi planlegger installasjonen rundt åpningstider og aktivitet i bygget.",
        heading: en ? "Surveillance systems for shopping centres and commercial properties" : "Kameraovervåking for kjøpesentre og næringsbygg",
        lead: en
          ? "With the property owner or centre management, we agree what the footage needs to show at entrances, in shared areas, in parking areas and at loading bays. We plan the installation around opening hours and activity in the building."
          : "Sammen med gårdeier eller senterledelse avklarer vi hva opptakene skal dokumentere ved innganger, i fellesarealer, på parkeringsområder og ved varemottak. Vi planlegger installasjonen rundt åpningstider og aktivitet i bygget.",
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
        project: en
          ? { href: "/en/secure/#kirkeristen", label: "View the Kirkeristen project" }
          : { href: "/secure/#kirkeristen", label: "Se prosjektet på Kirkeristen" },
      },
      portfolio: {
        title: en ? "A common standard for surveillance across your property portfolio – Operiq" : "En felles standard for kameraovervåking – Operiq",
        description: en
          ? "We survey the surveillance systems across the properties and prepare a common standard for equipment, network and documentation. This gives the property owner a basis for prioritising investment and planning upgrades over several years."
          : "Vi kartlegger kamerasystemene på tvers av eiendommene og utarbeider en felles standard for utstyr, nettverk og dokumentasjon. Det gir gårdeieren et grunnlag for å prioritere investeringene og planlegge oppgraderinger over flere år.",
        heading: en ? "A common standard for surveillance across your property portfolio" : "En felles standard for kameraovervåking",
        lead: en
          ? "We survey the surveillance systems across the properties and prepare a common standard for equipment, network and documentation. This gives the property owner a basis for prioritising investment and planning upgrades over several years."
          : "Vi kartlegger kamerasystemene på tvers av eiendommene og utarbeider en felles standard for utstyr, nettverk og dokumentasjon. Det gir gårdeieren et grunnlag for å prioritere investeringene og planlegge oppgraderinger over flere år.",
        overview: en
          ? [
              ["Keep", "Equipment that meets current needs and works with the rest of the system."],
              ["Upgrade", "Systems where targeted upgrades can improve coverage or increase storage capacity."],
              ["Replace", "Equipment that no longer meets requirements or would cost more to retain than to replace."],
            ]
          : [
              ["Beholde", "Utstyr som dekker behovet og kan brukes videre med resten av anlegget."],
              ["Oppgradere", "Anlegg der målrettede tiltak kan gi bedre dekning eller økt lagringskapasitet."],
              ["Erstatte", "Utstyr som ikke lenger oppfyller kravene, eller som koster mer å videreføre enn å erstatte."],
            ],
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
      },
      warehouse: {
        title: en ? "Surveillance systems for warehouses and logistics facilities – Operiq" : "Kameraovervåking for lager og logistikk – Operiq",
        description: en
          ? "At gates, loading bays and goods receiving areas, distance, light and the flow of goods decide which details the footage can show. We assess conditions in daylight and at night when we choose camera placement and optics."
          : "Ved porter, lasteramper og varemottak avgjør avstand, lysforhold og vareflyt hvilke detaljer opptakene kan vise. Vi vurderer forholdene både på dagtid og om natten når vi velger kameraplassering og optikk.",
        heading: en ? "Surveillance systems for warehouses and logistics facilities" : "Kameraovervåking for lager og logistikk",
        lead: en
          ? "At gates, loading bays and goods receiving areas, distance, light and the flow of goods decide which details the footage can show. We assess conditions in daylight and at night when we choose camera placement and optics."
          : "Ved porter, lasteramper og varemottak avgjør avstand, lysforhold og vareflyt hvilke detaljer opptakene kan vise. Vi vurderer forholdene både på dagtid og om natten når vi velger kameraplassering og optikk.",
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
      },
      existing: {
        title: en ? "Assessment and upgrade of existing surveillance systems – Operiq" : "Vurdering og oppgradering av eksisterende kamerasystemer – Operiq",
        description: en
          ? "We assess image quality, coverage, recording, the network and current agreements. You receive a reasoned recommendation on what can be retained, where an upgrade will do the most good, and what should be replaced."
          : "Vi vurderer bildekvalitet, dekning, opptak, nettverk og eksisterende avtaler. Dere får en begrunnet anbefaling om hva som kan brukes videre, hvor en oppgradering gir størst nytte, og hva som bør erstattes.",
        heading: en ? "Assessment and upgrade of existing surveillance systems" : "Vurdering og oppgradering av eksisterende kamerasystemer",
        lead: en
          ? "We assess image quality, coverage, recording, the network and current agreements. You receive a reasoned recommendation on what can be retained, where an upgrade will do the most good, and what should be replaced."
          : "Vi vurderer bildekvalitet, dekning, opptak, nettverk og eksisterende avtaler. Dere får en begrunnet anbefaling om hva som kan brukes videre, hvor en oppgradering gir størst nytte, og hva som bør erstattes.",
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
        project: en
          ? { href: "/en/secure/#hegdehaugsveien", label: "See how we upgraded the system at Hegdehaugsveien 36" }
          : { href: "/secure/#hegdehaugsveien", label: "Se hvordan vi oppgraderte systemet i Hegdehaugsveien 36" },
      },
    },
  };
}
