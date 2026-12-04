/**
 * One entry per property whose camera sign points at /kamera-info/.
 * With a single entry the page shows that property and no property chooser.
 * Privacy fields stay null until the controller approves the wording.
 * Do not invent a purpose, legal basis, retention period or recipient list.
 */
export type CameraProperty = {
  slug: string;
  name: string;
  location: string;
  controller: string;
  contactEmail: string;
  privacy: {
    /** TODO(data controller): purpose of the surveillance. Unpublished while null. */
    purpose: string | null;
    /** TODO(data controller): legal basis. Unpublished while null. */
    legalBasis: string | null;
    /** TODO(data controller): retention period or deletion criteria. No default period. Unpublished while null. */
    retention: string | null;
    /** TODO(data controller): recipients, including whether Operiq as processor or anyone else gets access. Unpublished while null. */
    recipients: string | null;
    /** TODO(data controller): wording for the right to complain to Datatilsynet. Unpublished while null. */
    complaint: string | null;
  };
};

export const cameraProperties: CameraProperty[] = [
  {
    slug: "kirkeristen",
    name: "Kirkeristen",
    location: "Oslo",
    controller: "Fauna Kirkeristen AS",
    contactEmail: "kirkeristen@operiq.no",
    privacy: {
      purpose: null,
      legalBasis: null,
      retention: null,
      recipients: null,
      complaint: null,
    },
  },
];
