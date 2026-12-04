import type { Locale } from "./routes";

/** Copy for the approved preview pages. Wording follows the approved text brief. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en
      ? "Operiq – Surveillance systems for commercial properties and retail chains"
      : "Operiq – Kameraanlegg for næringsbygg og butikkjeder",
    homeTabTitle: en ? "Operiq – Surveillance systems" : "Operiq – Overvåkingssystemer",
    homeDescription: en
      ? "Design, installation and ongoing support for surveillance systems at commercial properties, shopping centres and retail chains."
      : "Prosjektering, installasjon og drift av kameraanlegg for næringsbygg, kjøpesentre og butikkjeder.",
    fieldSecureHeading: en ? "Surveillance systems" : "Kameraanlegg",
    fieldSecureText: en
      ? "Design, installation and ongoing support for commercial properties, shopping centres and retail chains."
      : "Prosjektering, installasjon og drift for næringsbygg, kjøpesentre og butikkjeder.",
    fieldProjectsHeading: en ? "Selected projects" : "Referanseprosjekter",
    fieldProjectsText: en
      ? "Explore two surveillance projects in Oslo."
      : "Se hvordan vi har løst konkrete oppdrag i Oslo.",
    tenderLink: en ? "Project and tender enquiries" : "Prosjekt- og anbudsforespørsler",
    menuSecure: en ? "Surveillance systems" : "Kameraanlegg",
    menuProjects: en ? "Projects" : "Referanser",
    contactWord: en ? "Contact" : "Kontakt",
    menuToggle: en ? "Menu" : "Meny",

    secureTitle: en
      ? "Surveillance system design and delivery – Operiq"
      : "Prosjektering og levering av kameraanlegg – Operiq",
    secureDescription: en
      ? "Operiq designs and delivers surveillance systems for individual properties, shopping centres and organisations with multiple sites."
      : "Operiq leverer kameraanlegg for enkelteiendommer, kjøpesentre og virksomheter med flere lokasjoner.",
    secureHeading: en ? "Surveillance system design and delivery" : "Prosjektering og levering av kameraanlegg",
    secureLead: en
      ? "Operiq designs and delivers surveillance systems for individual properties, shopping centres and organisations with multiple sites. We assess what the footage needs to show, which parts of the existing system can be retained and the cost of ownership over time."
      : "Operiq leverer kameraanlegg for enkelteiendommer, kjøpesentre og virksomheter med flere lokasjoner. Vi vurderer hva opptakene skal dokumentere, hvilke deler av dagens anlegg som kan brukes videre, og hva løsningen vil koste å eie og drifte.",
    secureSeg: en
      ? "What do you need the footage to show when you investigate an incident? The answer guides camera placement, image quality, network design and recording capacity. We select equipment from different manufacturers and explain where your investment will make the greatest difference."
      : "Hva skal dere kunne se når en hendelse må undersøkes? Svaret avgjør hvor kameraene bør stå, hvilken bildekvalitet dere trenger, og hvordan nettverk og lagring skal dimensjoneres. Vi velger utstyr på tvers av produsenter og viser hvilke investeringer som gir størst nytte.",
    secureCta: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    viewProjects: en ? "View selected projects" : "Se referanseprosjekter",
    tender: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    tenderHref: en
      ? "mailto:post@operiq.no?subject=Invitation%20to%20tender"
      : "mailto:post@operiq.no?subject=Tilbudsforesp%C3%B8rsel",
    services: en
      ? [
          [
            "Site surveys and system design",
            "We select cameras, network equipment and software from a range of manufacturers to meet each project’s requirements. During the site survey we record what the footage needs to show. You receive a camera layout and the reasoning for placement, network and storage.",
          ],
          [
            "Installation and handover",
            "A dedicated project manager is your point of contact from the initial site survey through to handover. We coordinate the installation, test that the cameras, network, recording equipment and video management software work together, and provide the documentation your team needs to operate the system.",
          ],
          [
            "Upgrades and expansion",
            "If you operate several stores or properties, we can set a common standard for the surveillance systems and adapt each installation to the site. Service and maintenance can be covered by one agreement.",
          ],
          [
            "Service and maintenance",
            "With a service agreement, your team knows who to contact if something goes wrong and when the system is due to be checked. Together, we agree on which parts of the system we will check, how often and how we will handle faults.",
          ],
        ]
      : [
          [
            "Befaring og prosjektering",
            "Vi velger kameraer, nettverk og programvare fra flere produsenter ut fra prosjektets krav. På befaringen kartlegger vi hva opptakene skal dokumentere. Dere får en kameraplan og en begrunnelse for plassering, nettverk og lagring.",
          ],
          [
            "Installasjon og overlevering",
            "Dere har én prosjektleder å forholde dere til fra befaring til overlevering. Vi koordinerer installasjonen, tester at kameraer, nettverk, opptak og videohåndtering fungerer sammen, og leverer dokumentasjonen dere trenger for å drifte anlegget.",
          ],
          [
            "Oppgradering og utvidelse",
            "Har dere flere butikker eller eiendommer, kan vi utarbeide en felles standard for kameraanleggene og tilpasse hvert anlegg til stedet. Service og vedlikehold kan samles i én avtale.",
          ],
          [
            "Service og vedlikehold",
            "Med en serviceavtale vet dere hvem dere skal kontakte hvis noe svikter, og når anlegget skal kontrolleres. Sammen avtaler vi hvilke deler av anlegget vi skal følge opp, hvor ofte vi skal kontrollere dem, og hvordan vi håndterer feil.",
          ],
        ],
    secureCaps: en
      ? ["Cameras on the façade. Illustration.", "Camera detail. Illustration.", "Camera network. Illustration."]
      : ["Kameraer på fasaden. Illustrasjon.", "Kameradetalj. Illustrasjon.", "Kameranett. Illustrasjon."],
    refs: en ? "Selected projects" : "Referanseprosjekter",
    kirkTitle: "Kirkeristen, Oslo",
    kirkKicker: en ? "Surveillance system and fibre infrastructure" : "Kameraanlegg og fiberinfrastruktur",
    kirk: en
      ? "Operiq is responsible for the design, installation and ongoing operation of the surveillance system at Kirkeristen. The long cable runs made fibre a natural choice. The network is planned so that the property owner can later use the infrastructure for access control and network services for tenants."
      : "Operiq har ansvar for prosjektering, installasjon og løpende drift av kameraanlegget på Kirkeristen. De lange kabelstrekkene gjorde fiber til et naturlig valg. Nettet er planlagt slik at gårdeieren senere kan bruke infrastrukturen til adgangskontroll og nettverkstjenester for leietakerne.",
    hegdeTitle: "Hegdehaugsveien 36, Oslo",
    hegdeKicker: en ? "Surveillance system for a housing cooperative with commercial premises" : "Kameraanlegg for borettslag med næringslokaler",
    hegde: en
      ? "Operiq supplied a complete surveillance system with recording and storage for a large housing cooperative with homes and commercial premises. Coverage includes the car park, waste rooms, basement and communal stairwells."
      : "Operiq leverte et komplett kameraanlegg med opptak og lagring til et større borettslag med boliger og næringslokaler. Anlegget dekker blant annet parkeringshus, avfallsrom, kjeller og oppganger.",
    cred: en
      ? "Operiq AS is a partner of Axis Communications and a STEP partner of Hanwha Vision. Managing Director Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision. Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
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
          ["Eksisterende kameraanlegg", "existing"],
        ],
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
    formCompany: en ? "Organisation" : "Virksomhet",
    formEmail: en ? "Email" : "E-post",
    formMessage: en ? "Message" : "Melding",
    formDirection: en ? "This concerns" : "Dette gjelder",
    formDrift: en ? "Property operations" : "Eiendomsdrift",
    formSecure: en ? "Surveillance systems" : "Kameraanlegg",
    formSend: en ? "Send enquiry" : "Send forespørsel",
    formOk: en
      ? "Thank you for your enquiry. We have received your message."
      : "Takk for henvendelsen. Vi har mottatt meldingen din.",
    formErr: en ? "The message was not sent. Please try again." : "Meldingen ble ikke sendt. Prøv igjen.",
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
      ? "Operiq combines system design and project management for surveillance systems, from requirements to handover."
      : "Operiq kombinerer teknisk prosjektering og prosjektledelse i leveranser av kameraanlegg, fra kravavklaring til overlevering.",
    aboutH: en ? "About Operiq" : "Om Operiq",
    aboutIntro: en
      ? "Operiq combines system design and project management in the delivery of surveillance systems. We treat cameras, networks, storage and video management as one system and follow the work from the requirements through to handover. Experience from technical property operations informs how the systems are used, maintained and developed further."
      : "Operiq kombinerer teknisk prosjektering og prosjektledelse i leveranser av kameraanlegg. Vi ser kameraer, nettverk, lagring og videohåndtering i sammenheng og følger opp gjennomføringen fra kravavklaring til overlevering. Erfaring fra teknisk eiendomsdrift gir oss innsikt i hvordan anleggene skal brukes, vedlikeholdes og videreutvikles.",
    aboutDriftLink: en ? "Operiq Property: technical operations and project coordination" : "Operiq Drift: teknisk drift og prosjektoppfølging",
    aboutClose: en
      ? "Operiq AS is a partner of Axis Communications and a STEP partner of Hanwha Vision. Managing Director Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision. Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
    touch: en ? "Contact us" : "Ta kontakt",
    backToSecure: en ? "Surveillance system design and delivery" : "Prosjektering og levering av kameraanlegg",
    topics: {
      retail: {
        title: en ? "Surveillance systems for retail chains – Operiq" : "Kameraanlegg for butikkjeder – Operiq",
        description: en
          ? "A common standard for the chain, with coverage and installation adapted to each shop. Rollout can proceed in stages."
          : "En felles standard for kjeden, med dekning og installasjon tilpasset hver butikk. Utrullingen kan skje etappevis.",
        heading: en ? "Surveillance systems for retail chains" : "Kameraanlegg for butikkjeder",
        lead: en
          ? "We design a common standard for the chain and adapt coverage and installation to each shop. Rollout can proceed in stages, with one project manager and documentation for each site."
          : "Vi prosjekterer en felles standard for kjeden og tilpasser dekning og installasjon til hver butikk. Utrullingen kan skje etappevis, med én prosjektleder og dokumentasjon per lokasjon.",
        body: en
          ? [
              "The standard covers equipment, network principles and the documents each shop receives. The plan for a shop follows its entrances, sales floor and deliveries.",
              "One project manager follows the rollout from the first shop through later stages.",
            ]
          : [
              "Standarden omfatter utstyr, nettverksprinsipper og dokumentasjonen hver butikk får. Planen for en butikk følger innganger, salgsflate og varemottak.",
              "Én prosjektleder følger utrullingen fra første butikk og gjennom senere etapper.",
            ],
        cta: en ? "Discuss a retail rollout" : "Diskuter et prosjekt for kjeden",
      },
      centres: {
        title: en ? "Surveillance systems for shopping centres and commercial properties – Operiq" : "Kameraanlegg for kjøpesentre og næringsbygg – Operiq",
        description: en
          ? "Coverage for entrances, shared areas, parking and deliveries, planned with the property owner or centre management."
          : "Dekning for innganger, fellesarealer, parkering og varemottak, avklart med gårdeier eller senterledelse.",
        heading: en ? "Surveillance systems for shopping centres and commercial properties" : "Kameraanlegg for kjøpesentre og næringsbygg",
        lead: en
          ? "We design coverage for entrances, shared areas, parking and deliveries. With the property owner or centre management, we agree which areas the system should cover and how the installation can proceed while the property remains in use."
          : "Vi prosjekterer dekning for innganger, fellesarealer, parkering og varemottak. Sammen med gårdeier eller senterledelse avklarer vi hvilke områder anlegget skal dekke, og hvordan installasjonen kan gjennomføres mens eiendommen er i bruk.",
        body: en
          ? [
              "The survey records entrances, shared areas, car parks and delivery points, and which of them the system should cover.",
              "The installation sequence is agreed so that shops and shared areas can stay in use.",
            ]
          : [
              "Befaringen tar med innganger, fellesarealer, parkering og varemottak, og hvilke av dem anlegget skal dekke.",
              "Rekkefølgen på installasjonen avtales slik at butikker og fellesarealer kan holdes i bruk.",
            ],
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
      },
      portfolio: {
        title: en ? "A common standard for surveillance across your property portfolio – Operiq" : "En felles standard for porteføljens kameraanlegg – Operiq",
        description: en
          ? "A survey of the differences between properties, and common principles for equipment, network and documentation."
          : "En kartlegging av forskjellene mellom eiendommene, og felles prinsipper for utstyr, nettverk og dokumentasjon.",
        heading: en ? "A common standard for surveillance across your property portfolio" : "En felles standard for porteføljens kameraanlegg",
        lead: en
          ? "We survey the differences between the properties and prepare common principles for equipment, network and documentation. This gives the property owner a basis for setting priorities and carrying out upgrades over several years."
          : "Vi kartlegger forskjellene mellom eiendommene og utarbeider felles prinsipper for utstyr, nettverk og dokumentasjon. Det gir gårdeieren et grunnlag for å prioritere tiltak og gjennomføre oppgraderinger over flere år.",
        body: en
          ? [
              "The survey shows which properties have similar systems, and where documentation or the network differs.",
              "The principles are used when the owner decides the order of later upgrades.",
            ]
          : [
              "Kartleggingen viser hvilke eiendommer som har like anlegg, og hvor dokumentasjon eller nettverk skiller seg.",
              "Prinsippene brukes når gårdeieren skal velge rekkefølge på senere oppgraderinger.",
            ],
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
      },
      warehouse: {
        title: en ? "Surveillance systems for warehouses and logistics facilities – Operiq" : "Kameraanlegg for lager og logistikk – Operiq",
        description: en
          ? "At gates, docks and deliveries, distance, light and goods flow decide what the footage can show."
          : "Ved porter, ramper og varemottak avgjør avstand, lysforhold og vareflyt hvilke detaljer opptakene kan vise.",
        heading: en ? "Surveillance systems for warehouses and logistics facilities" : "Kameraanlegg for lager og logistikk",
        lead: en
          ? "At gates, docks and deliveries, distance, light and the flow of goods decide which details the footage can show. We use these conditions to choose camera placement, optics and the network."
          : "Ved porter, ramper og varemottak avgjør avstand, lysforhold og vareflyt hvilke detaljer opptakene kan vise. Vi bruker disse forholdene til å velge kameraplassering, optikk og nettverksløsning.",
        body: en
          ? [
              "At a gate or dock we look at the distance to vehicles and goods, the light in the evening and at night, and which events the recordings need to show.",
              "That decides placement, optics and whether fibre is needed between buildings.",
            ]
          : [
              "Ved port eller rampe ser vi på avstand til kjøretøy og varer, lyset om kveld og natt, og hvilke hendelser opptakene skal vise.",
              "Det avgjør plassering, optikk og om det trengs fiber mellom bygg.",
            ],
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
      },
      existing: {
        title: en ? "Assessment and modernisation of existing surveillance systems – Operiq" : "Tilstandsvurdering og modernisering av kameraanlegg – Operiq",
        description: en
          ? "A survey of image quality, coverage, recording, network and current agreements, with a recommendation on what to keep, upgrade or replace."
          : "En kartlegging av bildekvalitet, dekning, opptak, nettverk og eksisterende avtaler, med en anbefaling om hva som bør beholdes, oppgraderes eller erstattes.",
        heading: en ? "Assessment and modernisation of existing surveillance systems" : "Tilstandsvurdering og modernisering av kameraanlegg",
        lead: en
          ? "We survey image quality, coverage, recording, the network and current agreements. You receive a reasoned recommendation on which parts of the system should be kept, upgraded or replaced."
          : "Vi kartlegger bildekvalitet, dekning, opptak, nettverk og eksisterende avtaler. Dere får en begrunnet anbefaling om hvilke deler av anlegget som bør beholdes, oppgraderes eller erstattes.",
        body: en
          ? [
              "The review covers the cameras, the recorder, the network and the agreements that apply to the system.",
              "The recommendation separates what can be kept, what should be upgraded and what should be replaced.",
            ]
          : [
              "Gjennomgangen omfatter kameraene, opptakeren, nettverket og avtalene som gjelder anlegget.",
              "Anbefalingen skiller mellom det som kan beholdes, det som bør oppgraderes, og det som bør erstattes.",
            ],
        cta: en ? "Discuss a project" : "Diskuter et prosjekt",
      },
    },
  };
}
