/**
 * Server-side Cloudflare Turnstile check. The site key is public.
 * TURNSTILE_SECRET_KEY stays in the Pages environment and is never committed.
 */

export const TURNSTILE_ACTION = "contact";
export const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Official Cloudflare test secrets. They never send real mail. */
const DUMMY_TURNSTILE_SECRETS = new Set([
  "1x0000000000000000000000000000000AA",
  "2x0000000000000000000000000000000AA",
  "3x0000000000000000000000000000000AA",
]);

const PRODUCTION_HOSTS = new Set(["operiq.no", "www.operiq.no"]);
const PRODUCTION_MAILBOX = "post@operiq.no";

/** Subject prefix for mail that leaves a preview deployment. */
export const PREVIEW_TEST_SUBJECT_PREFIX = "[TEST \u2013 forh\u00e5ndsvisning] ";

export function normalizeHostname(hostname) {
  return String(hostname || "")
    .trim()
    .toLowerCase()
    .replace(/\.$/, "")
    .replace(/:\d+$/, "");
}

export function isProductionHost(hostname) {
  return PRODUCTION_HOSTS.has(normalizeHostname(hostname));
}

export function isPreviewHost(hostname) {
  const host = normalizeHostname(hostname);
  if (!host || host.includes("/") || host.includes(" ")) return false;
  return host === "operiq-website.pages.dev" || host.endsWith(".operiq-website.pages.dev");
}

/**
 * Production accepts only operiq.no and www.operiq.no.
 * A preview accepts only its own *.operiq-website.pages.dev host.
 * A token from one environment is rejected on the other.
 */
export function turnstileHostAccepted(verifiedHostname, requestHostname) {
  const verified = normalizeHostname(verifiedHostname);
  const request = normalizeHostname(requestHostname);
  if (!verified || !request || verified.includes("/") || verified.includes(" ")) return false;
  if (isProductionHost(request)) return isProductionHost(verified);
  if (isPreviewHost(request)) return verified === request;
  return false;
}

export function isDummyTurnstileSecret(secret) {
  return DUMMY_TURNSTILE_SECRETS.has(String(secret || "").trim());
}

export function requestHostname(request) {
  try {
    return normalizeHostname(new URL(request.url).hostname);
  } catch {
    return "";
  }
}

function usableTestRecipient(value) {
  const to = String(value || "").trim();
  if (!to || to.length > 254 || to.toLowerCase() === PRODUCTION_MAILBOX) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return "";
  return to;
}

/**
 * live: production host, real secret, normal recipient. CONTACT_TEST_RECIPIENT is ignored.
 * preview-test: preview host, real secret, CONTACT_TEST_RECIPIENT. Never post@operiq.no.
 * simulate: no mail. Preview without a test recipient, or a dummy secret off production.
 * refuse: a dummy secret on operiq.no or www.operiq.no.
 */
export function formDeliveryPlan({ secret, requestHost, env } = {}) {
  const host = normalizeHostname(requestHost);
  if (isProductionHost(host)) {
    return { mode: isDummyTurnstileSecret(secret) ? "refuse" : "live" };
  }
  if (!isPreviewHost(host) || isDummyTurnstileSecret(secret)) return { mode: "simulate" };
  const to = usableTestRecipient(env?.CONTACT_TEST_RECIPIENT);
  if (!to) return { mode: "simulate" };
  return { mode: "preview-test", to };
}

export async function verifyTurnstile({ token, secret, remoteip, expectedHostname, fetchImpl = globalThis.fetch } = {}) {
  const responseToken = String(token || "").trim();
  const key = String(secret || "").trim();
  if (!responseToken || !key || responseToken.length > 2048) return { ok: false };

  const params = new URLSearchParams({
    secret: key,
    response: responseToken,
  });
  const ip = String(remoteip || "").trim();
  if (ip && ip !== "unknown") params.set("remoteip", ip);

  try {
    const response = await fetchImpl(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: params,
      redirect: "manual",
    });
    if (!response || response.status < 200 || response.status >= 300) return { ok: false };
    const data = await response.json();
    if (data?.success !== true) return { ok: false };
    const action = typeof data.action === "string" ? data.action : "";
    const hostname = typeof data.hostname === "string" ? data.hostname : "";
    // Cloudflare's dummy secrets return success without the widget action,
    // and they report hostname example.com. They are only used to simulate mail.
    if (isDummyTurnstileSecret(key)) {
      if (action && action !== TURNSTILE_ACTION) return { ok: false };
      if (hostname !== "example.com" && !turnstileHostAccepted(hostname, expectedHostname)) return { ok: false };
      return { ok: true };
    }
    if (action !== TURNSTILE_ACTION) return { ok: false };
    if (!turnstileHostAccepted(hostname, expectedHostname)) return { ok: false };
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
