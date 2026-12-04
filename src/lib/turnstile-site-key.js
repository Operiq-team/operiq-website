/** Public production widget. Preview builds read PUBLIC_TURNSTILE_SITE_KEY instead. */
export const PRODUCTION_TURNSTILE_SITE_KEY = "0x4AAAAAAGKqOVUuNIkKxLIa";

/**
 * Site key baked into the HTML at build time.
 * A Cloudflare Pages preview without PUBLIC_TURNSTILE_SITE_KEY gets no key,
 * so it cannot fall back to the production widget.
 */
export function resolveTurnstileSiteKey(env = process.env) {
  const configured = String(env.PUBLIC_TURNSTILE_SITE_KEY || "").trim();
  if (configured) return configured;
  const preview = env.CF_PAGES === "1" && env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== "main";
  if (preview) return "";
  return PRODUCTION_TURNSTILE_SITE_KEY;
}
