import type { Locale } from "./routes";

/** Copy for the approved preview pages. Wording follows the approved text brief. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en
      ? "Operiq – Surveillance systems for organisations"
      : "Operiq – Kameraovervåking for virksomheter",
    homeTabTitle: en ? "Operiq – Surveillance systems for organisations" : "Operiq – Kameraovervåking for virksomheter",
    homeDescription: en
      ? "Operiq designs, installs and operates surveillance systems for businesses and public sector organisations. Our work ranges from individual installations to complex projects across multiple sites."
      : "Operiq prosjekterer, installerer og drifter kamerasystemer for private og offentlige virksomheter. Vi tar oppdrag fra enkeltinstallasjoner til komplekse prosjekter på tvers av flere lokasjoner.",
    homeH: en ? "Effective surveillance starts at the drawing board." : "God kameraovervåking begynner på tegnebrettet.",
    homeLead: en
      ? "With Operiq, you have one supplier for system design, installation and ongoing operation. We\u2019re free to choose cameras, software and storage from different manufacturers. We base that choice on what you need to see in the footage and what the system will cost to run over time."
      : "Med Operiq får dere én leverandør for prosjektering, installasjon og drift. Vi velger fritt mellom produsenter når vi setter sammen kameraer, programvare og lagring. Valget styres av hva opptakene skal vise og hva systemet vil koste over tid.",
    fieldSecureHeading: en ? "Surveillance systems" : "Kameraovervåking",
    fieldSecureText: en
      ? "Design, installation and operation for businesses and public sector organisations."
      : "Prosjektering, installasjon og drift for private og offentlige virksomheter.",
    fieldProjectsHeading: en ? "Selected projects" : "Referanseprosjekter",
    fieldProjectsText: en
      ? "Explore two surveillance projects in Oslo."
      : "Se hvordan vi har løst konkrete oppdrag i Oslo.",
    tenderLink: en ? "Contact us" : "Kontakt oss",
    menuSecure: en ? "Surveillance systems" : "Kameraovervåking",
    menuProjects: en ? "Projects" : "Referanser",
    contactWord: en ? "Contact" : "Kontakt",
    menuToggle: en ? "Menu" : "Meny",

    secureTitle: en
      ? "Surveillance system design and delivery – Operiq"
      : "Systemer for kameraovervåking – Operiq",
    secureTabTitle: en
      ? undefined
      : "Kameraovervåking for virksomheter – prosjektering og drift | Operiq",
    secureDescription: en
      ? "Surveillance systems for businesses and public sector organisations. Operiq designs new systems, upgrades existing ones and offers ongoing maintenance."
      : "Kameraovervåking for private og offentlige virksomheter. Operiq prosjekterer nye systemer, oppgraderer eksisterende og tilbyr drift og vedlikehold.",
    secureHeading: en ? "Surveillance system design and delivery" : "Systemer for kameraovervåking",
    secureLead: en
      ? "Operiq designs new surveillance systems and upgrades existing ones for businesses and public sector organisations. We work on individual buildings and multi-site projects. We are free to specify equipment and software from the manufacturers that best meet each project\u2019s requirements."
      : "Operiq prosjekterer nye kamerasystemer og oppgraderer eksisterende anlegg for private og offentlige virksomheter. Vi tar oppdrag i enkeltbygg og på tvers av flere eiendommer. Vi står fritt til å velge utstyr og programvare som passer kravene i hvert prosjekt.",
    secureSeg: en ? "" : "",
    secureCta: en ? "Contact us" : "Kontakt oss",
    viewProjects: en ? "View selected projects" : "Se referanseprosjekter",
    homeProject: en ? "View the Kirkeristen project" : "Se prosjektet på Kirkeristen",
    tender: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    tenderHref: en
      ? "mailto:post@operiq.no?subject=Invitation%20to%20tender"
      : "mailto:post@operiq.no?subject=Tilbudsforesp%C3%B8rsel",
    services: en
      ? [
          [
            "Site survey and design",
            "During the site survey, we clarify which areas the cameras need to cover and what the footage needs to show in each area. You receive a plan showing the proposed camera positions, together with our recommendations for the network and storage.",
          ],
          [
            "Installation and handover",
            "One project manager oversees the work from the initial survey to handover. We coordinate the installation, test recording and playback, and provide the documentation your team needs to use and maintain the system.",
          ],
          [
            "Upgrades and expansion",
            "We assess which parts of the existing system can be retained and what should be upgraded. For organisations with several sites, we can prepare a common standard and plan the work in stages.",
          ],
          [
            "Operation and maintenance",
            "After handover, Operiq can run and maintain the system for you. We agree with you what the service covers, how often we inspect the system and how we handle faults.",
          ],
        ]
      : [
          [
            "Befaring og prosjektering",
            "På befaringen avklarer vi hvilke områder kameraene skal dekke, og hvilke detaljer opptakene må vise i hvert område. Dere får en plan som viser hvor kameraene bør plasseres, sammen med våre anbefalinger for nettverk og lagring.",
          ],
          [
            "Installasjon og overlevering",
            "Én prosjektleder følger arbeidet fra befaring til overlevering. Vi koordinerer installasjonen, tester opptak og avspilling og gir dere dokumentasjonen dere trenger for å bruke og drifte systemet.",
          ],
          [
            "Oppgradering og utvidelse",
            "Vi vurderer hvilke deler av det eksisterende systemet som kan brukes videre, og hva som bør oppgraderes. For virksomheter med flere lokasjoner kan vi utarbeide en felles standard og planlegge gjennomføringen i etapper.",
          ],
          [
            "Drift og vedlikehold",
            "Etter overlevering kan Operiq ta ansvar for drift og vedlikehold. Sammen avtaler vi hva tjenesten skal omfatte, hvor ofte systemet skal kontrolleres og hvordan vi følger opp feil.",
          ],
        ],
    refs: en ? "Selected projects" : "Referanseprosjekter",
    kirkTitle: "Kirkeristen, Oslo",
    kirkKicker: en ? "Surveillance systems and digital infrastructure" : "Kameraovervåking og digital infrastruktur",
    kirkClient: en ? "Client: Fauna Kirkeristen AS" : "Oppdragsgiver: Fauna Kirkeristen AS",
    kirkParas: en
      ? [
          "Operiq designed and installed the surveillance system at Kirkeristen and built a fibre network across the property. We operate the surveillance system and are responsible for the ongoing development of the property\u2019s digital infrastructure.",
          "Fauna Eiendom and Andenæs AS are developing Kirkeristen into a food destination in central Oslo. The historic property will be refurbished in stages over several years to accommodate restaurants, shops and other tenants. We chose fibre for the long cable runs. As the property develops, the same fibre network can support access control and network services for tenants.",
        ]
      : [
          "Operiq har prosjektert og installert kamerasystemet på Kirkeristen og etablert et fibernett på eiendommen. Vi drifter kamerasystemet og har ansvar for videreutviklingen av eiendommens digitale infrastruktur.",
          "Fauna Eiendom og Andenæs AS utvikler Kirkeristen til en matdestinasjon i Oslo sentrum. Det historiske anlegget skal rehabiliteres over flere år for å gi plass til restauranter, utsalgssteder og andre leietakere. Vi valgte fiber på grunn av de lange kabelstrekkene. Etter hvert som eiendommen utvikles, kan det samme fibernettet brukes til adgangskontroll og nettverkstjenester for leietakerne.",
        ],
    kirkAlt: en
      ? "The illuminated brick façade and arched entrance of Kirkeristen in Oslo."
      : "Kirkeristens opplyste teglfasade og buede inngangsparti i Oslo.",
    hegdeTitle: "Hegdehaugsveien 36, Oslo",
    hegdeKicker: en ? "Surveillance system replacement and expansion" : "Utskifting og utvidelse av kamerasystemet",
    hegdeParas: en
      ? [
          "Hegdehaugsveien 36 is a residential building in central Oslo with commercial premises at street level. Operiq removed the old surveillance system and installed a new one with video recording, storage and wider coverage.",
          "The system covers the property\u2019s rear courtyards and open outdoor areas, as well as the car park, bin stores, basement and communal stairwells. Operiq is responsible for ongoing maintenance.",
        ]
      : [
          "Hegdehaugsveien 36 er et boligsameie i Oslo sentrum med næringslokaler på gateplan. Operiq demonterte det gamle kamerasystemet og installerte et nytt med opptak, lagring og utvidet dekning.",
          "Systemet dekker bakgårder og åpne utearealer på eiendommen, i tillegg til parkeringshuset, avfallsrom, kjeller og oppganger. Operiq har ansvar for løpende vedlikehold.",
        ],
    hegdeAlt: en
      ? "Hegdehaugsveien 36 with flats above illuminated commercial premises at street level."
      : "Hegdehaugsveien 36 med boliger over opplyste næringslokaler på gateplan.",
    partnerH: en ? "Partnerships" : "Partnerskap",
    partnerId: en ? "partnerships" : "partnerskap",
    partnerSentence: en
      ? "Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner."
      : "Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.",
    partnerCert: en
      ? "Managing Director Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
    partnerBadges: [
      ["Milestone Systems partner", "milestone-systems-partner", 1186, 1196],
      ["Axis Communications Authorised Channel Partner", "axis-communications-authorized-partner", 1212, 1471],
      ["Hanwha Vision STEP partner", "hanwha-vision-step-partner", 1082, 809],
    ] as const,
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
    secureContactH: en ? "Contact Operiq" : "Kontakt Operiq",
    secureContactLead: en
      ? "Tell us where the project will take place and how we can help."
      : "Fortell oss hvor prosjektet skal gjennomføres og hva dere trenger hjelp til.",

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
      ? "When you take over a commercial property or need to address a maintenance backlog, we review the building systems, service contracts and outstanding work. We provide a prioritised action plan and can coordinate contractors and oversee the work on your behalf."
      : "Når dere overtar en næringseiendom eller skal ta igjen et vedlikeholdsetterslep, kartlegger vi tekniske anlegg, avtaler og utestående arbeid. Dere får en prioritert driftsplan. Vi kan også koordinere leverandørene og følge opp arbeidet på deres vegne.",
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
            "We review the documentation, service agreements and outstanding tasks. The plan sets out which work should take priority.",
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
            "Vi går gjennom dokumentasjon, serviceavtaler og tiltak som gjenstår. Driftsplanen viser hva som bør gjøres først.",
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
      ? "Operiq combines surveillance system design with project management. We plan how the cameras, network, storage and software will work together and manage the project from the initial brief through to handover. Our experience in property operations helps us identify early on the access and documentation your team will need to run and maintain the system."
      : "Operiq kombinerer teknisk prosjektering og prosjektledelse innen kameraovervåking. Vi planlegger kameraer, nettverk, lagring og programvare som ett system og leder prosjektet fra kravavklaring til overlevering. Erfaringen fra eiendomsdrift gjør at vi tidlig avklarer hvilke tilganger og hvilken dokumentasjon driftsteamet trenger for å bruke og vedlikeholde systemet.",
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
          ? "We develop a common surveillance standard for the chain and tailor the camera layout to each store. A single project manager coordinates the rollout, which can be carried out in stages."
          : "Vi utarbeider en felles standard for kameraovervåking i kjeden og tilpasser kameraplasseringen til hver butikk. Utrullingen kan gjennomføres i etapper, med én prosjektleder for hele kjeden.",
        columns: en
          ? [
              ["Across the chain", "The standard specifies the equipment, network connections and documentation required for each installation."],
              ["At each store", "Each store\u2019s layout guides camera placement at entrances, on the sales floor and in the delivery area."],
            ]
          : [
              ["Felles for kjeden", "Standarden beskriver hvilket utstyr butikkene skal bruke, hvordan det kobles til nettverket og hvordan hver installasjon skal dokumenteres."],
              ["Tilpasses hver butikk", "Vi bruker butikkens planløsning til å bestemme hvor kameraene bør plasseres ved inngangene, på salgsflaten og i varemottaket."],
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
          ? "We plan the installation around opening hours and the day-to-day running of the property. Working with the property owner or centre manager, we identify the coverage needed at entrances, in shared areas, in car parks and at loading bays."
          : "Vi planlegger installasjonen rundt åpningstidene og den daglige driften i bygget. Sammen med gårdeier eller senterledelse avklarer vi hva kameraene skal dekke ved innganger, i fellesarealer, på parkeringsområder og ved varemottak.",
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
        afterLead: en
          ? "In properties with several tenants, we work with the owner or centre manager to establish who needs access to recordings and when installers can work in each part of the building. The facilities team can then plan the work and give affected tenants advance notice."
          : "I bygg med flere leietakere avklarer vi med gårdeier eller senterledelse hvem som trenger tilgang til opptakene, og når montørene kan arbeide i de ulike delene av bygget. Det gir driftsteamet grunnlag for å planlegge arbeidet og varsle berørte leietakere.",
        project: en
          ? { href: "/en/secure/#kirkeristen", label: "View the Kirkeristen project" }
          : { href: "/secure/#kirkeristen", label: "Se prosjektet på Kirkeristen" },
      },
      portfolio: {
        title: en ? "A common standard for surveillance across your property portfolio – Operiq" : "En felles standard for kameraovervåking – Operiq",
        tabTitle: en ? undefined : "Kameraovervåking for eiendomsporteføljer | Operiq",
        description: en
          ? "We survey the surveillance systems across the properties and prepare a common standard for equipment, network and documentation. This gives the property owner a basis for prioritising investment and planning upgrades over several years."
          : "Vi kartlegger kamerasystemene på tvers av eiendommene og utarbeider en felles standard for utstyr, nettverk og dokumentasjon. Det gir gårdeieren et grunnlag for å prioritere investeringene og planlegge oppgraderinger over flere år.",
        heading: en ? "Surveillance across your property portfolio" : "Kameraovervåking på tvers av eiendommer",
        lead: en
          ? "We assess the surveillance systems across your properties and develop a common standard for equipment, networks and documentation. This helps you decide which buildings to upgrade first and which investments can wait."
          : "Vi kartlegger kamerasystemene i porteføljen og utarbeider en felles standard for utstyr, nettverk og dokumentasjon. Det gir dere grunnlag for å velge hvilke bygg som bør oppgraderes først, og hvilke investeringer som kan vente.",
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
          ? "At the gate, you may need an overview of vehicle movements. At the loading bay, you may need a closer view of a delivery. When choosing camera positions and lenses, we consider viewing distances, how goods move through the site and how lighting conditions change from day to night."
          : "Ved porten kan oversikt over trafikken være viktigst. Ved lasterampen kan det være detaljene i en levering som teller. Når vi velger kameraplassering og optikk, vurderer vi avstandene, hvordan varene beveger seg gjennom anlegget og hvordan lyset endrer seg gjennom døgnet.",
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
        afterLead: en
          ? "During the site survey, we ask which incidents you need to investigate. If you need to trace a delivery from arrival to unloading, for example, we walk the route with you and clarify what the footage needs to show at the gate and at the loading bay."
          : "På befaringen tar vi utgangspunkt i hendelser dere trenger å kunne undersøke i ettertid. Skal dere for eksempel følge en levering fra innkjøring til lossing, går vi gjennom kjøreruten med dere og avklarer hva opptakene må vise ved porten og ved rampen.",
      },
      existing: {
        title: en ? "Assessment and upgrade of existing surveillance systems – Operiq" : "Vurdering og oppgradering av eksisterende kamerasystemer – Operiq",
        description: en
          ? "We assess image quality, coverage, recording, the network and current agreements. You receive a reasoned recommendation on what can be retained, where an upgrade will do the most good, and what should be replaced."
          : "Vi vurderer bildekvalitet, dekning, opptak, nettverk og eksisterende avtaler. Dere får en begrunnet anbefaling om hva som kan brukes videre, hvor en oppgradering gir størst nytte, og hva som bør erstattes.",
        heading: en ? "Upgrading an existing surveillance system" : "Oppgradering av eksisterende kamerasystemer",
        lead: en
          ? "Which equipment can you keep, and what should you replace? We assess image quality, coverage, recording and network infrastructure. We also review your existing contracts. Our recommendations explain which upgrades would make the biggest difference and why."
          : "Hva kan dere beholde, og hva bør skiftes ut? Vi vurderer bildekvalitet, dekning, opptak og nettverk og går gjennom dagens avtaler. Dere får en anbefaling som viser hvilke oppgraderinger som gir størst nytte, og hvorfor.",
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
        project: en
          ? { href: "/en/secure/#hegdehaugsveien", label: "See how we upgraded the system at Hegdehaugsveien 36" }
          : { href: "/secure/#hegdehaugsveien", label: "Se hvordan vi oppgraderte systemet i Hegdehaugsveien 36" },
      },
    },
  };
}
