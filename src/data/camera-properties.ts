/**
 * One entry per property whose camera sign points at /kamera-info/.
 * With a single entry the page shows that property and no property chooser.
 * Privacy wording is the text approved by the controller. Do not paraphrase it.
 */
export type Localized = { nb: string; en: string };

export type CameraPrivacySection = {
  id: "purpose" | "legalBasis" | "retention" | "recipients" | "rights" | "complaint";
  heading: Localized;
  body: Localized;
  /** A phrase inside `body` that is rendered as a link. */
  link?: { label: string; href: Localized };
};

export type CameraProperty = {
  slug: string;
  name: string;
  location: string;
  controller: string;
  contactEmail: string;
  privacy: CameraPrivacySection[];
};

export const cameraProperties: CameraProperty[] = [
  {
    slug: "kirkeristen",
    name: "Kirkeristen",
    location: "Oslo",
    controller: "Fauna Kirkeristen AS",
    contactEmail: "kirkeristen@operiq.no",
    privacy: [
      {
        id: "purpose",
        heading: { nb: "Formål", en: "Purpose" },
        body: {
          nb: "Kameraovervåkingen skal sikre bygningene og fellesarealene og bidra til å forebygge og oppklare hærverk, innbrudd og andre straffbare forhold.",
          en: "The purpose of surveillance is to protect the buildings and shared areas and to help prevent and investigate vandalism, break-ins and other offences.",
        },
      },
      {
        id: "legalBasis",
        heading: { nb: "Behandlingsgrunnlag", en: "Legal basis" },
        body: {
          nb: "Fauna Kirkeristen AS har en berettiget interesse i å sikre eiendommen. Behandlingen bygger på denne interessen, jf. personvernforordningen artikkel 6 nr. 1 bokstav f.",
          en: "The processing is based on Fauna Kirkeristen AS's legitimate interest in protecting the property, under Article 6(1)(f) of the General Data Protection Regulation.",
        },
      },
      {
        id: "retention",
        heading: { nb: "Lagring og sletting", en: "Storage and deletion" },
        body: {
          nb: "Opptak slettes automatisk etter 7 dager. Opptak av en hendelse kan tas vare på i inntil 30 dager hvis det er sannsynlig at det skal utleveres til politiet.",
          en: "Recordings are deleted automatically after 7 days. Recordings of an incident may be kept for up to 30 days if they are likely to be handed over to the police.",
        },
      },
      {
        id: "recipients",
        heading: { nb: "Mottakere", en: "Recipients" },
        body: {
          nb: "Opptak utleveres bare til politiet i forbindelse med anmeldelse eller etterforskning.",
          en: "Recordings are only handed over to the police in connection with a report or investigation.",
        },
      },
      {
        id: "rights",
        heading: { nb: "Dine rettigheter", en: "Your rights" },
        body: {
          nb: "Du har rett til innsyn i personopplysninger om deg selv. Du kan også be om sletting og protestere mot behandlingen.",
          en: "You have the right to access your personal data. You can also ask for erasure and object to the processing.",
        },
      },
      {
        id: "complaint",
        heading: { nb: "Klage", en: "Complaints" },
        body: {
          nb: "Mener du at behandlingen er i strid med personvernreglene, kan du klage til Datatilsynet.",
          en: "If you believe the processing breaches data protection rules, you can complain to the Norwegian Data Protection Authority (Datatilsynet).",
        },
        link: {
          label: "Datatilsynet",
          href: { nb: "https://www.datatilsynet.no/", en: "https://www.datatilsynet.no/en/" },
        },
      },
    ],
  },
];
