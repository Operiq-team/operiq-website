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
    homeH: en ? "Effective surveillance starts at the drawing board." : "Effektiv kameraovervåking begynner på tegnebrettet.",
    /** Kept on one line on a narrow phone so "på" is not split from "tegnebrettet." */
    homeHKeep: en ? "" : "på tegnebrettet.",
    homeLead: en
      ? "Operiq designs surveillance systems around the details you need to capture. As an independent provider, we select equipment and software to balance image quality, functionality and total cost of ownership. One provider for design, installation, ongoing system management and maintenance."
      : "Operiq prosjekterer kamerasystemer ut fra hva dere trenger å se i opptakene. Vi velger fritt mellom produsenter og balanserer bildekvalitet, funksjonalitet og livsløpskostnader. Én leverandør fra prosjektering og installasjon til drift og vedlikehold.",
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
    menuAi: en ? "AI and automation" : "AI og automatisering",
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
    secureHeading: en ? "Surveillance system design and installation" : "Kameraovervåking for virksomheter",
    secureLead: en
      ? "Operiq designs, installs and upgrades surveillance systems for businesses and public sector organisations. Whether the project covers a single building or an entire property portfolio, we are free to select equipment and software from different manufacturers to meet your requirements. We can also manage and maintain the system after handover."
      : "Operiq prosjekterer, installerer og oppgraderer kamerasystemer for private og offentlige virksomheter. Enten prosjektet omfatter ett bygg eller en hel eiendomsportefølje, står vi fritt til å velge utstyr og programvare fra ulike produsenter ut fra prosjektets krav. Vi kan også ta ansvar for teknisk drift og vedlikehold.",
    secureSeg: en ? "" : "",
    secureCta: en ? "Contact us" : "Kontakt oss",
    viewProjects: en ? "View selected projects" : "Se referanseprosjekter",
    homeProject: en ? "View the Kirkeristen project" : "Se prosjektet på Kirkeristen",
    homeFeatureTitle: "Kirkeristen, Oslo",
    homeFeatureBody: en
      ? "Fauna Kirkeristen AS commissioned Operiq to design and install the surveillance system and build the fibre network. We continue to manage the camera system and are responsible for developing the property\u2019s digital infrastructure."
      : "For Fauna Kirkeristen AS prosjekterte og installerte Operiq kamerasystemet og etablerte fibernettet. I dag drifter vi kamerasystemet og har ansvar for å videreutvikle eiendommens digitale infrastruktur.",
    homeFeatureLink: en ? "Explore the Kirkeristen project" : "Se leveransen på Kirkeristen",
    homeAiH: en ? "AI and workflow automation" : "AI og automatisering",
    homeAiText: en
      ? "When a task spans several systems, people spend time finding information and entering it again. Operiq helps you identify which steps to automate and which decisions should stay with your team."
      : "Når ansatte må hente opplysninger fra flere systemer for å løse én oppgave, går mye tid til leting og dobbeltarbeid. Operiq hjelper dere å finne hvilke steg som kan automatiseres, og hvor en fagperson bør ta beslutningen.",
    homeAiLink: en ? "Explore our AI services" : "Se hvordan Operiq arbeider med AI",
    tender: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    tenderHref: en
      ? "mailto:post@operiq.no?subject=Invitation%20to%20tender"
      : "mailto:post@operiq.no?subject=Tilbudsforesp%C3%B8rsel",
    services: en
      ? [
          [
            "Site survey and design",
            "During the site survey, we clarify which areas need coverage and what detail the footage must capture. You receive a camera layout and our recommendations for network infrastructure and storage.",
          ],
          [
            "Installation and handover",
            "One project manager oversees the work from the initial survey to handover. We coordinate the installation, test recording and playback, and provide the documentation your team needs to use and maintain the system.",
          ],
          [
            "Upgrades and expansion",
            "Upgrading a surveillance system does not always mean replacing it entirely. We assess existing equipment, network infrastructure and storage against your new requirements. For organisations with multiple sites, we can develop a common standard and phase the rollout.",
            "See what you can keep and where an upgrade makes sense",
          ],
          [
            "Operation and maintenance",
            "Operiq can manage and maintain your system after handover. The agreement sets out which components we check, how often we check them and how we respond to faults.",
          ],
        ]
      : [
          [
            "Befaring og prosjektering",
            "På befaringen avklarer vi hvilke områder kameraene skal dekke, og hvilke detaljer opptakene må vise i hvert område. Dere får en kameraplan som viser hvor kameraene bør stå, og våre anbefalinger for nettverk og lagring.",
          ],
          [
            "Installasjon og overlevering",
            "Dere har én prosjektleder med ansvar for gjennomføringen fra befaring til overlevering. Vi koordinerer installasjonen, tester opptak og avspilling og gir dere dokumentasjonen dere trenger for å bruke og drifte systemet.",
          ],
          [
            "Oppgradering og utvidelse",
            "En oppgradering krever ikke alltid at hele systemet skiftes ut. Vi vurderer eksisterende utstyr, nettverk og lagring opp mot nye krav. For virksomheter med flere lokasjoner kan vi utarbeide en felles standard og planlegge gjennomføringen i etapper.",
            "Se hva dere kan beholde, og hva som bør oppgraderes",
          ],
          [
            "Drift og vedlikehold",
            "Etter overlevering kan Operiq ta ansvar for teknisk drift og vedlikehold. Avtalen beskriver hvilke deler av systemet som kontrolleres, hvor ofte og hvordan feil følges opp.",
          ],
        ],
    refs: en ? "Selected projects" : "Referanseprosjekter",
    kirkTitle: "Kirkeristen, Oslo",
    kirkKicker: en ? "Surveillance and digital infrastructure" : "Kameraovervåking og digital infrastruktur",
    kirkClient: en ? "Client: Fauna Kirkeristen AS" : "Oppdragsgiver: Fauna Kirkeristen AS",
    kirkParas: en
      ? [
          "Operiq designed and installed the surveillance system and laid the fibre network at Kirkeristen. We remain responsible for the technical operation of the camera system and for developing the site\u2019s digital infrastructure.",
          "The long cable runs and the need for a scalable network made fibre the natural choice. The same infrastructure can support additional services, including access control and Wi-Fi, with separate VLANs for tenants and building systems. As the property develops, the owner can expand the network and introduce new services while building on the original investment.",
          "Kirkeristen is a listed property in central Oslo. The owners plan to restore it in stages, with space for restaurants, shops and other tenants.",
        ]
      : [
          "Operiq prosjekterte og installerte kamerasystemet og etablerte fibernettet på Kirkeristen. Vi har ansvar for den tekniske driften av kamerasystemet og for å videreutvikle eiendommens digitale infrastruktur.",
          "De lange kabelstrekkene og gårdeierens behov for en skalerbar digital infrastruktur gjorde fiber til et naturlig valg. Fibernettet kan også benyttes til blant annet adgangskontroll og trådløst nett, med separate VLAN for leietakere og tekniske systemer. Gårdeieren kan dermed utvide infrastrukturen i takt med eiendommens utvikling og bygge videre på investeringen som allerede er gjort.",
          "Kirkeristen er et fredet anlegg i Oslo sentrum. Gårdeierne planlegger en trinnvis rehabilitering med restauranter, utsalgssteder og lokaler for andre leietakere.",
        ],
    kirkAlt: en
      ? "The illuminated brick façade and arched entrance of Kirkeristen in Oslo."
      : "Kirkeristens opplyste teglfasade og buede inngangsparti i Oslo.",
    kirkRackAlt: en
      ? "Switch and fibre in the camera system at Kirkeristen"
      : "Switch og fiber i kamerasystemet på Kirkeristen",
    hegdeTitle: "Hegdehaugsveien 36, Oslo",
    hegdeKicker: en ? "Surveillance system replacement and expansion" : "Utskifting og utvidelse av kamerasystemet",
    hegdeParas: en
      ? [
          "Hegdehaugsveien 36 is a residential building with commercial premises at street level in central Oslo. Operiq replaced the existing surveillance system, extended its coverage and continues to maintain it.",
          "The new system covers the rear courtyards, other outdoor areas, the car park and indoor communal areas.",
        ]
      : [
          "Hegdehaugsveien 36 er et boligsameie med næringslokaler på gateplan i Oslo sentrum. Operiq erstattet det gamle kamerasystemet, utvidet dekningen og har i dag ansvar for løpende vedlikehold.",
          "Det nye systemet dekker bakgårder og andre utearealer, parkeringshuset og innvendige fellesarealer.",
        ],
    hegdeAlt: en
      ? "Evening photograph of Hegdehaugsveien 36, the yellow and grey building with lit shops on the ground floor."
      : "Kveldsfotografi av Hegdehaugsveien 36, det gule og grå bygget med opplyste butikker på gateplan.",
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
      ["Axis Communications partner", "axis-communications-partner", 1212, 1471],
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
      ? "Tell us about your site and how we can help."
      : "Fortell oss hvor prosjektet skal gjennomføres og hva dere trenger hjelp til.",

    propertyTitle: en
      ? "Technical operations and project coordination for commercial property – Operiq Property"
      : "Teknisk drift og prosjektoppfølging for næringseiendom – Operiq Drift",
    propertyDescription: en
      ? "Operiq helps commercial property owners assess building systems, review service agreements and keep track of outstanding work. We identify what needs attention first, help you set priorities and coordinate the work on your behalf."
      : "Operiq hjelper gårdeiere med å få oversikt over tekniske anlegg, driftsavtaler og arbeider som må følges opp. Vi kartlegger hva som haster, gir dere grunnlag for å prioritere og følger opp gjennomføringen på deres vegne.",
    propertyHeading: en
      ? ["Building operations", "and project coordination"]
      : ["Teknisk drift og", "prosjektoppfølging", "for næringseiendom"],
    propertyLead: en
      ? "When you take over a commercial property or face a maintenance backlog, Operiq can help you prioritise the work, coordinate contractors and oversee delivery."
      : "Når dere overtar en næringseiendom eller skal håndtere et vedlikeholdsetterslep, hjelper Operiq dere med å prioritere tiltak, koordinere leverandører og følge opp gjennomføringen.",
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
            "We review the building systems, documentation and service contracts to establish what needs attention and in what order.",
          ],
          [
            "Contractors and cost control",
            "We coordinate contractors, handle tenant enquiries and check invoices against agreed terms and completed work.",
          ],
          [
            "Project coordination and documentation",
            "On behalf of the property owner, we oversee technical upgrades and repairs, track progress and collect the documentation needed to operate and maintain the building.",
          ],
        ]
      : [
          [
            "Kartlegging og driftsplan",
            "En gjennomgang av tekniske anlegg, dokumentasjon og serviceavtaler danner grunnlaget for en prioritert driftsplan.",
          ],
          [
            "Leverandører og kostnadskontroll",
            "Vi koordinerer leverandører, følger opp henvendelser fra leietakere og kontrollerer fakturaer mot avtaler og utført arbeid.",
          ],
          [
            "Prosjektoppfølging og dokumentasjon",
            "På vegne av gårdeier følger vi opp tekniske tiltak og utbedringer, holder oversikt over fremdriften og sørger for at nødvendig dokumentasjon er tilgjengelig for videre drift.",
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
      ? [
          "Operiq is an independent Norwegian systems integrator. We design surveillance systems and digital infrastructure, and develop AI solutions for administrative and operational work. On every project, we look at how people will use the system, who will be responsible for it and what it will cost to run.",
          "Our approach draws on practical experience in construction, property and facilities management. On a surveillance project, we design the network, storage and access arrangements together. When automating a workflow, we establish where the information comes from, who may use it and which decisions belong with a member of staff.",
        ]
      : [
          "Operiq er en norsk, uavhengig systemintegrator. Vi prosjekterer kamerasystemer og digital infrastruktur og utvikler AI-løsninger for administrative og operative arbeidsprosesser. Felles for oppdragene er at vi tar utgangspunkt i hvordan løsningen skal brukes, hvem som skal ha ansvar for den, og hva den vil koste å drifte.",
          "Erfaring fra bygg, eiendom og teknisk drift preger måten vi arbeider på. I et kameraprosjekt planlegger vi nettverk, lagring og tilgang som deler av samme system. Når vi automatiserer en arbeidsprosess, avklarer vi hvor opplysningene kommer fra, hvem som kan bruke dem, og hvilke beslutninger en medarbeider skal ta.",
        ],
    aboutAiLink: en ? "AI and workflow automation" : "AI og automatisering av arbeidsprosesser",
    aboutPartnerH: en ? "Surveillance technology partnerships" : "Partnerskap innen kameraovervåking",
    aboutProject: en
      ? { href: "/en/secure/#kirkeristen", label: "See our work at Kirkeristen" }
      : { href: "/secure/#kirkeristen", label: "Se hva vi leverte på Kirkeristen" },
    aboutDriftLink: en ? "Operiq Property: building operations and project coordination" : "Operiq Drift: teknisk drift og prosjektoppfølging",
    aboutName: "Sebastian Godtfredsen",
    aboutRole: en ? "Managing Director" : "Daglig leder",
    aboutCert: "Milestone XProtect Certified Design Engineer (XCDE)",
    aboutClose: en
      ? "Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner."
      : "Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.",
    aiTitle: en ? "AI implementation and workflow automation | Operiq" : "AI og automatisering av arbeidsprosesser | Operiq",
    aiDescription: en
      ? "Operiq helps organisations assess workflows, build AI agents and integrate them with existing systems, from initial testing and staff training to ongoing support."
      : "Operiq kartlegger arbeidsprosesser, utvikler AI-agenter og kobler løsningen til systemene dere bruker. Vi bistår med testing, opplæring og videre drift.",
    aiLabel: "Operiq AI",
    aiH: en ? "AI and workflow automation" : "AI og automatisering av arbeidsprosesser",
    aiLead: en
      ? "Operiq helps organisations automate work that spans email, documents and business systems. We start with a task your team handles today, assess where automation could save time and agree which decisions need human judgement."
      : "Operiq hjelper virksomheter med å automatisere arbeidet mellom e-post, dokumenter og fagsystemer. Vi tar utgangspunkt i én konkret oppgave, vurderer hva dere kan spare av tid og arbeid, og avklarer hva ansatte fortsatt skal kontrollere.",
    aiCta: en ? "Discuss a workflow" : "Snakk med oss om en arbeidsprosess",
    aiExamplesLink: en ? "Explore examples" : "Se eksempler",
    aiExamplesId: en ? "examples" : "eksempler",
    aiCasesH: en ? "Where does routine work take up too much time?" : "Hvilken oppgave tar mer tid enn den burde?",
    aiCases: en
      ? [
          [
            "Checking invoices against contracts",
            "A workflow can retrieve the relevant contract, check an invoice against agreed rates and terms, and flag discrepancies. The person approving payment can see what differs and check it against the source.",
          ],
          [
            "Handling enquiries and tracking deadlines",
            "An AI agent can sort incoming emails, retrieve the relevant case details and draft a reply. Your team decides what needs approval before a message goes out and who is responsible for following up.",
          ],
          [
            "Finding answers in internal documents",
            "An internal assistant can find a procedure, contract or technical document and point staff to the source of an answer. Each person can consult only the material they are authorised to see.",
          ],
          [
            "Preparing project and operations reports",
            "When updates are spread across meeting notes, task lists and spreadsheets, a workflow can bring open issues, deadlines and exceptions into a draft report. The project lead decides what needs action.",
          ],
        ]
      : [
          [
            "Kontrollere fakturaer mot avtaler",
            "En løsning kan hente frem riktig avtale, sammenligne pris og vilkår med fakturaen og markere avvik. Den som godkjenner fakturaen, får se både avviket og grunnlaget for vurderingen.",
          ],
          [
            "Følge opp henvendelser og frister",
            "En AI-agent kan sortere innkommende e-post, hente opplysninger fra en sak og klargjøre et svar. Dere bestemmer hva som må godkjennes før noe sendes, og hvem som følger opp fristen.",
          ],
          [
            "Finne svar i egen dokumentasjon",
            "En intern kunnskapsassistent kan finne frem til riktig rutine, avtale eller teknisk dokument og vise hvilken kilde svaret bygger på. Tilgangen avgrenses til det den enkelte ansatte har rett til å se.",
          ],
          [
            "Sette sammen prosjekt- og driftsrapporter",
            "Når status ligger i møtereferater, oppgavelister og regneark, kan en løsning samle åpne saker, frister og avvik i et rapportutkast. Prosjektlederen vurderer hva som krever en beslutning.",
          ],
        ],
    aiMethodH: en ? "From an initial review to day-to-day use" : "Fra én arbeidsprosess til en løsning i drift",
    aiMethod: en
      ? [
          [
            "Review the workflow",
            "We work through a real task with the people who do it. We look at where information comes from, what needs checking and where work is delayed or repeated. You can then judge whether the best next step is AI, straightforward automation or a change in procedure.",
          ],
          [
            "Build and test a first version",
            "We agree the scope, identify the information and permissions the solution needs, and test it against representative examples. Together we review the quality of the output, how errors are handled and where staff need to intervene before you decide whether to roll it out.",
          ],
          [
            "Put the solution into operation",
            "We can integrate the solution with the systems in scope, train staff and document how to use it. Before rollout, we agree who is responsible for what and clarify licence fees and usage costs. Ongoing support, maintenance and further development can be agreed separately.",
          ],
        ]
      : [
          [
            "Kartlegging og kost/nytte",
            "Vi går gjennom en faktisk oppgave sammen med dem som utfører den. Hvor kommer informasjonen fra? Hva må kontrolleres? Hvor oppstår ventetid eller dobbeltarbeid? Dere får et grunnlag for å avgjøre om oppgaven egner seg for AI, enklere automatisering eller en endring i rutinen.",
          ],
          [
            "Utvikling og utprøving",
            "Vi avgrenser en første versjon, avklarer hvilke datakilder og tilganger den trenger, og prøver den på representative eksempler. Sammen vurderer vi kvalitet, feil og behov for manuell kontroll før dere tar stilling til videre innføring.",
          ],
          [
            "Innføring og videre drift",
            "Vi kan koble løsningen til avtalte systemer, lære opp brukerne og dokumentere hvordan den skal brukes. Før innføring avklarer vi lisenskostnader, forbruk og ansvar. Teknisk oppfølging, vedlikehold og videreutvikling kan avtales etter behov.",
          ],
        ],
    aiDevH: en
      ? "In development: eight AI agents for property operations"
      : "Under utvikling: åtte AI-agenter for eiendomsdrift",
    aiDevText: en
      ? "Operiq is developing a system of eight specialist AI agents for the operation and administration of a commercial property. The work starts with tasks that arise in day-to-day property operations. We are examining how to divide those tasks between agents and where staff need to check the evidence or approve the next step."
      : "Operiq utvikler en løsning med åtte spesialiserte AI-agenter for drift og administrasjon av en næringseiendom. Utviklingsarbeidet tar utgangspunkt i praktiske oppgaver i eiendomsdriften. Vi undersøker hvordan oppgavene kan fordeles mellom agentene, og hvor de ansvarlige medarbeiderne må kontrollere grunnlaget eller godkjenne neste steg.",
    aiContactH: en ? "Which workflow would you like to improve?" : "Hvilken arbeidsprosess vil dere forbedre?",
    aiContactLead: en
      ? "Tell us about one task, the systems involved and where the work slows down. That gives us a useful starting point for a conversation."
      : "Beskriv gjerne én oppgave, hvilke systemer dere bruker, og hvor arbeidet stopper opp. Det gir oss et konkret utgangspunkt for en første samtale.",
    aiSource: "Operiq AI",
    touch: en ? "Contact us" : "Ta kontakt",
    backToSecure: en ? "Surveillance system design and installation" : "Systemer for kameraovervåking",
    topics: {
      retail: {
        title: en ? "Surveillance systems for retail chains – Operiq" : "Kameraovervåking for butikkjeder – Operiq",
        description: en
          ? "A retail chain can use a common standard for surveillance even when the shops differ in size and layout. We plan the rollout in stages, with one project manager for the chain."
          : "En butikkjede kan ha en felles standard for kameraovervåking selv om butikkene har ulik størrelse og planløsning. Vi planlegger utrullingen i etapper, med én prosjektleder for kjeden.",
        heading: en ? "Surveillance systems for retail chains" : "Kameraovervåking for butikkjeder",
        lead: en
          ? "A common technical standard across your retail network, with camera placement tailored to each store. A dedicated project manager coordinates the rollout with your team, taking opening hours and local operating requirements into account."
          : "Én teknisk standard for hele kjeden, med kameraplassering tilpasset den enkelte butikk. En fast prosjektleder koordinerer utrullingen og planlegger arbeidet sammen med dere, med hensyn til åpningstider og lokal drift.",
        columns: en
          ? [
              ["Across the chain", "The standard specifies the equipment, network connections and documentation required for each installation."],
              ["At each store", "Each store\u2019s layout guides camera placement at entrances, on the sales floor and in the delivery area."],
            ]
          : [
              ["Felles for kjeden", "Standarden beskriver hvilket utstyr butikkene skal bruke, hvordan det kobles til nettverket og hvordan hver installasjon skal dokumenteres."],
              ["Tilpasses hver butikk", "Vi bruker butikkens planløsning til å bestemme hvor kameraene bør plasseres ved inngangene, på salgsflaten og i varemottaket."],
            ],
        cta: en ? "Discuss a retail rollout" : "Kontakt oss om prosjektet",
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
        cta: en ? "Discuss a project" : "Kontakt oss om prosjektet",
        afterLead: en
          ? "For multi-tenant properties, we also agree who needs access to recordings and when installation work can take place in each part of the building. The facilities team can then schedule the work and give affected tenants advance notice."
          : "I bygg med flere leietakere avtaler vi hvem som trenger tilgang til opptakene, og når montørene kan arbeide i hvert område. Da kan de driftsansvarlige planlegge arbeidet og varsle leietakerne i forkant.",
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
              ["Upgrade", "Systems where specific improvements would extend coverage or increase storage capacity."],
              ["Replace", "Equipment that no longer meets requirements or would cost more to retain than to replace."],
            ]
          : [
              ["Beholde", "Utstyr som dekker behovet og kan brukes videre med resten av anlegget."],
              ["Oppgradere", "Anlegg der målrettede tiltak kan gi bedre dekning eller økt lagringskapasitet."],
              ["Erstatte", "Utstyr som ikke lenger oppfyller kravene, eller som det koster mer å beholde enn å skifte ut."],
            ],
        cta: en ? "Discuss a project" : "Kontakt oss om prosjektet",
      },
      warehouse: {
        title: en ? "Surveillance systems for warehouses and logistics facilities – Operiq" : "Kameraovervåking for lager og logistikk – Operiq",
        description: en
          ? "At gates, loading bays and goods receiving areas, distance, light and the flow of goods decide which details the footage can show. We assess conditions in daylight and at night when we choose camera placement and optics."
          : "Ved porter, lasteramper og varemottak avgjør avstand, lysforhold og vareflyt hvilke detaljer opptakene kan vise. Vi vurderer forholdene både på dagtid og om natten når vi velger kameraplassering og optikk.",
        heading: en ? "Surveillance systems for warehouses and logistics facilities" : "Kameraovervåking for lager og logistikk",
        lead: en
          ? "At the gate, you may need to track vehicle movements. At the loading bay, the footage may need to show the details of a delivery. When choosing camera positions and lenses, we consider viewing distances, how goods move through the site and how lighting conditions change from day to night."
          : "Ved porten kan oversikt over trafikken være viktigst. Ved lasterampen kan det være detaljene i en levering som teller. Avstand, vareflyt og lysforhold gjennom døgnet avgjør hvor vi plasserer kameraene og hvilken optikk vi velger.",
        cta: en ? "Discuss a project" : "Kontakt oss om prosjektet",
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
          ? "What can you keep, and what should you replace? We assess image quality, coverage, recording capabilities and network infrastructure, alongside your existing contracts. Our recommendations explain which upgrades to prioritise and which investments can wait."
          : "Hva kan dere beholde, og hva bør skiftes ut? Vi vurderer bildekvalitet, dekning, opptak, nettverk og eksisterende avtaler. Dere får en begrunnet anbefaling om hvilke oppgraderinger som bør prioriteres, og hvilke investeringer som kan vente.",
        cta: en ? "Discuss a project" : "Kontakt oss om prosjektet",
        project: en
          ? { href: "/en/secure/#hegdehaugsveien", label: "See how we replaced and expanded the system at Hegdehaugsveien 36" }
          : { href: "/secure/#hegdehaugsveien", label: "Se hvordan vi skiftet ut og utvidet kamerasystemet i Hegdehaugsveien 36" },
      },
    },
  };
}
