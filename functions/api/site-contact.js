/**
 * Simple page contact form.
 *
 * Sends with Resend only when RESEND_API_KEY, CONTACT_FROM and CONTACT_TO
 * are set in Cloudflare, the same names as the previous contact function.
 * SITE_CONTACT_TO is accepted only when CONTACT_TO is empty. Those values
 * stay in the dashboard, not in git. Without them the response includes a
 * mailto link and nothing is sent from the server.
 */

import { submissionIsTooFast } from "../../src/lib/form-stamp.js";
import { buildEnquiryMailto, enquiryRecipient, readEnquiry, replyToAddress } from "../../src/lib/site-contact.js";
import { parseAddress } from "../../src/lib/mailer.js";
import { formDeliveryPlan, PREVIEW_TEST_SUBJECT_PREFIX, requestHostname, verifyTurnstile } from "../../src/lib/turnstile.js";

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function safeNext(value) {
  if (typeof value !== "string") return "/";
  const path = value.trim().split("?")[0].split("#")[0];
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || path.includes("://")) return "/";
  return path;
}

function turnstileMessage(en) {
  return en
    ? "The security check was not confirmed. Your message is still in the form. Try again, or write to post@operiq.no."
    : "Sikkerhetssjekken ble ikke bekreftet. Teksten står fortsatt i skjemaet. Prøv igjen, eller skriv til post@operiq.no.";
}

function deliveryMessage(en) {
  return en
    ? "The message was not sent. Your message is still in the form. Try again, or write to post@operiq.no."
    : "Meldingen ble ikke sendt. Teksten står fortsatt i skjemaet. Prøv igjen, eller skriv til post@operiq.no.";
}

function redirect(path, sent) {
  return new Response(null, {
    status: 303,
    headers: {
      location: `${safeNext(path)}?sent=${sent}#kontakt`,
      "cache-control": "no-store",
    },
  });
}

async function readPayload(request) {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) {
    try {
      return { kind: "json", payload: await request.json() };
    } catch {
      return { kind: "json", payload: null };
    }
  }
  try {
    const form = await request.formData();
    const payload = {};
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") payload[key] = value;
    }
    return { kind: "form", payload };
  } catch {
    return { kind: "form", payload: null };
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const incoming = await readPayload(request);
  const formPost = incoming.kind === "form";
  const payload = incoming.payload;
  if (!payload) {
    return formPost ? redirect("/", "0") : json({ ok: false, delivered: false, error: "Uleselig forespørsel." }, 400);
  }

  const parsed = readEnquiry(payload);
  if (!parsed.ok) {
    return formPost
      ? redirect(payload.next, "0")
      : json({ ok: false, delivered: false, error: parsed.error }, 400);
  }
  if (parsed.spam) {
    return formPost ? redirect(payload.next, "1") : json({ ok: true, delivered: true }, 200);
  }

  const en = parsed.value.locale === "en";
  const host = requestHostname(request);
  const secret = String(env?.TURNSTILE_SECRET_KEY || "").trim();
  const plan = formDeliveryPlan({ secret, requestHost: host, env });
  if (plan.mode === "refuse") {
    return formPost
      ? redirect(payload.next, "0")
      : json({ ok: false, delivered: false, error: turnstileMessage(en) }, 403);
  }

  const tooFast = await submissionIsTooFast({
    renderedAt: typeof payload.renderedAt === "string" ? payload.renderedAt : "",
    stamp: typeof payload.formStamp === "string" ? payload.formStamp : "",
    secret,
    now: context.now,
  });
  if (tooFast) {
    return formPost ? redirect(payload.next, "1") : json({ ok: true, delivered: true }, 200);
  }

  const token = typeof payload["cf-turnstile-response"] === "string" ? payload["cf-turnstile-response"] : "";
  const remoteip = request.headers.get("cf-connecting-ip")?.trim() || "";
  const verdict = context.verifyTurnstile
    ? await context.verifyTurnstile({ token, remoteip })
    : await verifyTurnstile({
        token,
        secret,
        remoteip,
        expectedHostname: host,
        fetchImpl: context.turnstileFetch || globalThis.fetch,
      });
  if (!verdict?.ok) {
    return formPost
      ? redirect(payload.next, "0")
      : json({ ok: false, delivered: false, error: turnstileMessage(en) }, 403);
  }

  if (plan.mode === "simulate") {
    return formPost ? redirect(payload.next, "1") : json({ ok: true, delivered: true, simulated: true }, 200);
  }

  const preview = plan.mode === "preview-test";
  const recipient = preview ? plan.to : enquiryRecipient(env);
  const mailto = buildEnquiryMailto(parsed.value);
  const apiKey = String(env?.RESEND_API_KEY || "").trim();
  const from = parseAddress(env?.CONTACT_FROM);
  const recipientConfigured = preview || String(env?.CONTACT_TO || env?.SITE_CONTACT_TO || "").trim();
  if (!apiKey || !from || !recipientConfigured || !recipient) {
    return formPost
      ? redirect(payload.next, "0")
      : json({ ok: false, delivered: false, error: deliveryMessage(en), mailto }, 503);
  }

  const text = [
    `${en ? "Name" : "Navn"}: ${parsed.value.name}`,
    `${en ? "Company" : "Firma"}: ${parsed.value.company}`,
    `${en ? "Email" : "E-post"}: ${parsed.value.email}`,
    ...(parsed.value.source ? [`${en ? "Source" : "Kilde"}: ${parsed.value.source}`] : []),
    "",
    parsed.value.message,
  ].join("\n");

  const replyTo = replyToAddress(parsed.value.email);
  const message = {
    from,
    to: [recipient],
    subject: `${preview ? PREVIEW_TEST_SUBJECT_PREFIX : ""}${en ? "Contact Operiq" : "Kontakt Operiq"}`,
    text,
  };
  if (replyTo) {
    message.reply_to = [replyTo];
    message.headers = { "Reply-To": replyTo };
  }

  try {
    const response = await (context.fetchImpl || globalThis.fetch)("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(message),
    });
    if (response.status < 200 || response.status >= 300) {
      return formPost
        ? redirect(payload.next, "0")
        : json({ ok: false, delivered: false, error: deliveryMessage(en), mailto }, 502);
    }
    return formPost ? redirect(payload.next, "1") : json({ ok: true, delivered: true }, 200);
  } catch {
    return formPost
      ? redirect(payload.next, "0")
      : json({ ok: false, delivered: false, error: deliveryMessage(en), mailto }, 502);
  }
}
