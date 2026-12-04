/**
 * Server-side Cloudflare Turnstile check. The site key is public.
 * TURNSTILE_SECRET_KEY stays in the Pages environment and is never committed.
 */

export const TURNSTILE_ACTION = "contact";
export const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const ALLOWED_HOSTS = new Set([
  "operiq.no",
  "www.operiq.no",
  "localhost",
  "127.0.0.1",
  "operiq-website.pages.dev",
]);

/** Official Cloudflare test secrets. They never send real mail. */
const DUMMY_TURNSTILE_SECRETS = new Set([
  "1x0000000000000000000000000000000AA",
  "2x0000000000000000000000000000000AA",
  "3x0000000000000000000000000000000AA",
]);

const PRODUCTION_HOSTS = new Set(["operiq.no", "www.operiq.no"]);

export function normalizeHostname(hostname) {
  return String(hostname || "")
    .trim()
    .toLowerCase()
    .replace(/\.$/, "")
    .replace(/:\d+$/, "");
}

export function turnstileHostnameAllowed(hostname) {
  const host = normalizeHostname(hostname);
  if (!host || host.includes("/") || host.includes(" ")) return false;
  if (ALLOWED_HOSTS.has(host)) return true;
  return host.endsWith(".operiq-website.pages.dev");
}

export function isDummyTurnstileSecret(secret) {
  return DUMMY_TURNSTILE_SECRETS.has(String(secret || "").trim());
}

/** Apex and www are the same site. Every other host must match exactly. */
export function turnstileHostsMatch(verifiedHostname, expectedHostname) {
  const verified = normalizeHostname(verifiedHostname);
  const expected = normalizeHostname(expectedHostname);
  if (!verified || !expected) return false;
  if (verified === expected) return true;
  return PRODUCTION_HOSTS.has(verified) && PRODUCTION_HOSTS.has(expected);
}

export function requestHostname(request) {
  try {
    return normalizeHostname(new URL(request.url).hostname);
  } catch {
    return "";
  }
}

/**
 * live: the production secret, mail after a passed check.
 * simulate: a Cloudflare test secret off production. No mail.
 * refuse: a test secret on operiq.no or www.operiq.no. No mail.
 */
export function turnstileMailMode(secret, hostname) {
  if (!isDummyTurnstileSecret(secret)) return "live";
  return PRODUCTION_HOSTS.has(normalizeHostname(hostname)) ? "refuse" : "simulate";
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
      const dummyHost = hostname === "example.com" || turnstileHostnameAllowed(hostname);
      if (!dummyHost) return { ok: false };
      if (expectedHostname && hostname !== "example.com" && !turnstileHostsMatch(hostname, expectedHostname)) {
        return { ok: false };
      }
      return { ok: true };
    }
    if (action !== TURNSTILE_ACTION) return { ok: false };
    if (!turnstileHostnameAllowed(hostname)) return { ok: false };
    if (expectedHostname && !turnstileHostsMatch(hostname, expectedHostname)) return { ok: false };
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
