/**
 * Simple page contact form.
 *
 * Sends with Resend only when RESEND_API_KEY, CONTACT_FROM and CONTACT_TO
 * are set in Cloudflare, the same names as the previous contact function.
 * SITE_CONTACT_TO is accepted only when CONTACT_TO is empty. Those values
 * stay in the dashboard, not in git. Without them the response includes a
 * mailto link and nothing is sent from the server.
 */

import { buildEnquiryMailto, enquiryDirectionLabel, enquiryRecipient, readEnquiry } from "../../src/lib/site-contact.js";
import { parseAddress } from "../../src/lib/mailer.js";

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, delivered: false, error: "Uleselig forespørsel." }, 400);
  }

  const parsed = readEnquiry(payload);
  if (!parsed.ok) return json({ ok: false, delivered: false, error: parsed.error }, 400);
  if (parsed.spam) return json({ ok: true, delivered: true }, 200);

  const recipient = enquiryRecipient(env);
  const mailto = buildEnquiryMailto(parsed.value);
  const apiKey = String(env?.RESEND_API_KEY || "").trim();
  const from = parseAddress(env?.CONTACT_FROM);
  const recipientConfigured = String(env?.CONTACT_TO || env?.SITE_CONTACT_TO || "").trim();
  if (!apiKey || !from || !recipientConfigured) {
    return json({ ok: false, delivered: false, mailto }, 503);
  }

  const en = parsed.value.locale === "en";
  const direction = enquiryDirectionLabel(parsed.value.direction, parsed.value.locale);
  const text = [
    `${en ? "Name" : "Navn"}: ${parsed.value.name}`,
    `${en ? "Company" : "Firma"}: ${parsed.value.company}`,
    `${en ? "Email" : "E-post"}: ${parsed.value.email}`,
    `${en ? "Direction" : "Retning"}: ${direction}`,
    "",
    parsed.value.message,
  ].join("\n");

  try {
    const response = await (context.fetchImpl || globalThis.fetch)("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: parsed.value.email,
        subject: en ? "Contact Operiq" : "Kontakt Operiq",
        text,
      }),
    });
    if (response.status < 200 || response.status >= 300) {
      return json({ ok: false, delivered: false, mailto }, 502);
    }
    return json({ ok: true, delivered: true }, 200);
  } catch {
    return json({ ok: false, delivered: false, mailto }, 502);
  }
}
