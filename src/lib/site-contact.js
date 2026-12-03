/** Public enquiry address. Server delivery uses the production name CONTACT_TO. */
export const ENQUIRY_EMAIL = "post@operiq.no";

/** A visitor address Resend can use as Reply-To. Empty means send with no reply-to. */
export function replyToAddress(email) {
  const value = String(email || "").trim();
  if (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "";
  return value;
}

export function enquiryRecipient(env) {
  const configured = String(env?.CONTACT_TO || env?.SITE_CONTACT_TO || "").trim();
  return configured || ENQUIRY_EMAIL;
}

export function enquiryDirectionLabel(direction, locale) {
  const en = locale === "en";
  if (direction === "secure") return en ? "Video surveillance" : "Kameraanlegg";
  return en ? "Property operations" : "Eiendomsdrift";
}

export function buildEnquiryMailto(fields, recipient = ENQUIRY_EMAIL) {
  const en = fields.locale === "en";
  const direction = enquiryDirectionLabel(fields.direction, fields.locale);
  const subject = en ? "Contact Operiq" : "Kontakt Operiq";
  const body = [
    `${en ? "Name" : "Navn"}: ${fields.name || ""}`,
    `${en ? "Company" : "Firma"}: ${fields.company || ""}`,
    `${en ? "Email" : "E-post"}: ${fields.email || ""}`,
    `${en ? "Direction" : "Retning"}: ${direction}`,
    "",
    fields.message || "",
  ].join("\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function readEnquiry(payload) {
  const text = (key) => (typeof payload?.[key] === "string" ? payload[key].trim() : "");
  const locale = payload?.locale === "en" ? "en" : "nb";
  const value = {
    locale,
    name: text("name"),
    company: text("company"),
    email: text("email"),
    message: text("message"),
    direction: text("direction"),
    website: text("website"),
  };
  if (value.website) return { ok: true, spam: true, value };
  if (!value.name || !value.company || !value.email || !value.message) {
    return { ok: false, error: locale === "en" ? "Fill in name, company, email and message." : "Fyll inn navn, firma, e-post og melding." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) {
    return { ok: false, error: locale === "en" ? "Enter a valid email address." : "Skriv inn en gyldig e-postadresse." };
  }
  if (value.direction !== "drift" && value.direction !== "secure") {
    return { ok: false, error: locale === "en" ? "Choose Video surveillance or Property operations." : "Velg Kameraanlegg eller Eiendomsdrift." };
  }
  return { ok: true, spam: false, value };
}
