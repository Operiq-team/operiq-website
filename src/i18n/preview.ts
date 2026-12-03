import type { Locale } from "./routes";

/** Copy for the approved preview pages. Wording follows the approved text brief. */
export function preview(locale: Locale) {
  const en = locale === "en";
  return {
    homeTitle: en
      ? "Operiq – Video surveillance systems for commercial properties and retail chains"
      : "Operiq – Kameraanlegg for næringsbygg og butikkjeder",
    homeDescription: en
      ? "System design and installation for commercial properties and retail chains. Explore examples of our video surveillance work."
      : "Prosjektering og levering for næringsbygg, kjøpesentre og butikkjeder. Se et utvalg av våre kameraprosjekter.",
    fieldSecureHeading: en ? "Video surveillance systems" : "Kameraanlegg",
    fieldSecureHeadingNext: en ? "Kameraanlegg" : "Video surveillance systems",
    fieldSecureText: en
      ? "System design and installation for commercial properties and retail chains."
      : "Prosjektering og levering for næringsbygg, kjøpesentre og butikkjeder.",
    fieldProjectsHeading: en ? "Selected projects" : "Referanseprosjekter",
    fieldProjectsHeadingNext: en ? "Referanseprosjekter" : "Selected projects",
    fieldProjectsText: en
      ? "Explore examples of our video surveillance work."
      : "Se et utvalg av våre kameraprosjekter.",
    menuSecure: en ? "Video surveillance" : "Kameraanlegg",
    menuProjects: en ? "Projects" : "Referanser",
    contactWord: en ? "Contact" : "Kontakt",

    secureTitle: en
      ? "Video surveillance systems for commercial properties and retail chains – Operiq Secure"
      : "Kameraanlegg for næringsbygg og butikkjeder – Operiq Secure",
    secureDescription: en
      ? "Operiq designs and delivers complete video surveillance systems for commercial properties, shopping centres and retail chains. We also undertake projects with specific security and documentation requirements."
      : "Operiq prosjekterer og leverer komplette kameraanlegg for næringsbygg, kjøpesentre og butikkjeder. Vi tar også oppdrag med særskilte krav til sikkerhet og dokumentasjon.",
    secureHeading: en
      ? ["Video surveillance", "systems for", "commercial properties", "and retail chains"]
      : ["Kameraanlegg for", "næringsbygg og", "butikkjeder"],
    secureLead: en
      ? "Operiq designs and delivers video surveillance systems for commercial properties, shopping centres and retail chains, including projects with specific security and documentation requirements. We can select cameras and video management software from a range of suppliers. Our recommendations reflect what you need to see and record, which parts of your existing system you can reuse, and what the system will cost to own and operate. Operiq takes responsibility for design and delivery. After handover, we can also manage and maintain the system under a service agreement."
      : "Operiq prosjekterer og leverer kameraanlegg for næringsbygg, kjøpesentre og butikkjeder, også for prosjekter med særskilte krav til sikkerhet og dokumentasjon. Vi står fritt til å velge kameraer og videoplattform fra flere leverandører. Valget bygger på hva dere trenger å se og dokumentere, hvilket utstyr dere kan bruke videre, og hva anlegget vil koste å eie og drifte. Dere får én leverandør med ansvar for prosjektering og gjennomføring. Etter overlevering kan vi også ta ansvar for drift og vedlikehold etter avtale.",
    secureSeg: en
      ? "What do you need the footage to show when you investigate an incident? The answer guides camera placement, image quality, network design and recording capacity. We select equipment from different manufacturers and explain where your investment will make the greatest difference."
      : "Hva skal dere kunne se når en hendelse må undersøkes? Svaret avgjør hvor kameraene bør stå, hvilken bildekvalitet dere trenger, og hvordan nettverk og lagring skal dimensjoneres. Vi velger utstyr på tvers av produsenter og viser hvilke investeringer som gir størst nytte.",
    secureCta: en ? "Discuss a project" : "Diskuter et prosjekt",
    tender: en ? "Invite us to tender" : "Inviter oss til å gi tilbud",
    tenderHref: en
      ? "mailto:post@operiq.no?subject=Invitation%20to%20tender"
      : "mailto:post@operiq.no?subject=Tilbudsforesp%C3%B8rsel",
    services: en
      ? [
          [
            "Site surveys and system design",
            "What do you need the footage to show when you investigate an incident? During the site survey, we assess the property, the existing infrastructure and what the recordings need to capture. This guides camera placement, image quality, network design and storage capacity. You receive a camera layout and the reasoning behind our recommendations. We assess equipment from different manufacturers and identify where the investment will make the greatest difference.",
          ],
          [
            "Installation and handover",
            "A dedicated project manager is your point of contact from the initial site survey through to handover. We coordinate the installation, test that the cameras, network, recording equipment and video management software work together, and provide the documentation your team needs to operate the system.",
          ],
          [
            "Upgrades and expansion",
            "We assess which cameras, cabling and systems you can retain and where an upgrade will make the greatest difference. If you operate several stores or properties, we can develop a common standard for your surveillance systems, adapt each installation to the site and cover all sites under one service agreement.",
          ],
          [
            "Service and maintenance",
            "With a service agreement, your team knows who to contact if something goes wrong and when the system is due to be checked. Together, we agree on which parts of the system we will check, how often and how we will handle faults.",
          ],
        ]
      : [
          [
            "Befaring og prosjektering",
            "Hva skal dere kunne se når en hendelse må undersøkes? På befaringen kartlegger vi eiendommen, eksisterende infrastruktur og hva opptakene skal dokumentere. Det avgjør hvor kameraene bør stå, hvilken bildekvalitet dere trenger, og hvordan nettverk og lagring bør dimensjoneres. Dere får en kameraplan med begrunnede anbefalinger. Vi vurderer utstyr fra flere produsenter og viser hvor investeringen gir størst nytte.",
          ],
          [
            "Installasjon og overlevering",
            "Dere har én prosjektleder å forholde dere til fra befaring til overlevering. Vi koordinerer installasjonen, tester at kameraer, nettverk, opptak og videohåndtering fungerer sammen, og leverer dokumentasjonen dere trenger for å drifte anlegget.",
          ],
          [
            "Oppgradering og utvidelse",
            "Vi vurderer hvilke kameraer, kabler og systemer dere kan bruke videre, og hvor en oppgradering gir størst effekt. Har dere flere butikker eller eiendommer, kan vi utarbeide en felles standard for kameraanleggene, tilpasse hvert anlegg til det enkelte stedet og samle service og vedlikehold i én avtale.",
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
    kirk: en
      ? [
          "Operiq is responsible for the design, installation and ongoing operation of the video surveillance system at Kirkeristen in central Oslo.",
          "The long cable runs across the property made fibre a natural choice. We designed the fibre network so the property owner can also use it for access control and new tenant network services in the future. Camera traffic can be kept separate from other network traffic using virtual LANs (VLANs).",
        ]
      : [
          "Operiq har ansvar for prosjektering, installasjon og løpende drift av kameraanlegget på Kirkeristen i Oslo sentrum.",
          "De lange kabelstrekkene på eiendommen gjorde fiber til et naturlig valg. Vi har planlagt fibernettet slik at gårdeieren senere kan bruke det til adgangskontroll og nye nettverkstjenester for leietakerne. Kameratrafikken kan holdes adskilt fra øvrig nettverkstrafikk ved hjelp av virtuelle lokalnett (VLAN).",
        ],
    hegde: en
      ? "Operiq delivered the video surveillance system for the commercial property at Hegdehaugsveien 36 in Oslo."
      : "Operiq leverte kameraanlegg til næringseiendommen i Hegdehaugsveien 36 i Oslo.",
    cred: en
      ? "Operiq AS is an Axis Communications partner and a Hanwha Vision STEP Partner. Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE)."
      : "Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision. Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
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
    formDrift: en ? "Property operations" : "Eiendomsdrift",
    formSecure: en ? "Video surveillance" : "Kameraanlegg",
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
      ? "Operiq designs and delivers video surveillance systems for businesses and organisations. Our experience operating commercial properties informs how we design each system."
      : "Operiq prosjekterer og leverer kameraanlegg for profesjonelle kunder. Erfaring fra teknisk drift av næringseiendom preger måten vi prosjekterer på.",
    aboutH: en ? "About Operiq" : "Om Operiq",
    aboutIntro: en
      ? "Operiq designs and delivers video surveillance systems for businesses and organisations. Our experience operating commercial properties informs how we design each system. We consider how the building is used, what the footage needs to show and what the operations team will need after handover."
      : "Operiq prosjekterer og leverer kameraanlegg for profesjonelle kunder. Erfaring fra teknisk drift av næringseiendom preger måten vi prosjekterer på. Vi tar hensyn til hvordan eiendommen brukes, hva opptakene skal dokumentere, og hva de som skal drifte anlegget trenger etter overlevering.",
    aboutSecure: en
      ? "Through Operiq Secure, we take responsibility for the complete video surveillance system. We select cameras, network equipment and video management software based on what the customer needs to see, record and investigate."
      : "Gjennom Operiq Secure tar vi ansvar for den samlede kameraleveransen. Vi velger kameraer, nettverk og system for videohåndtering ut fra hva kunden trenger å se, dokumentere og følge opp.",
    aboutProperty: en
      ? "Operiq Property supports commercial property owners with technical operations, contractor coordination and project delivery."
      : "Operiq Drift bistår eiere av næringseiendom med teknisk drift, leverandøroppfølging og gjennomføring av prosjekter.",
    aboutClose: en
      ? "Operiq AS is an Axis Communications partner and a Hanwha Vision STEP Partner. Managing Director Sebastian Godtfredsen holds the Milestone XProtect Certified Design Engineer (XCDE) certification."
      : "Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision. Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).",
    touch: en ? "Contact us" : "Ta kontakt",
  };
}
