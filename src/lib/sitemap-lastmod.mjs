import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

/**
 * lastmod is the committer date (YYYY-MM-DD) of the newest commit that changed
 * that URL's own sources: its route, the view component, and the copy block in
 * the content module. Shared chrome (layout, CSS, header) is not included, so a
 * sitewide edit does not stamp every URL. Both locales share the view and the
 * copy block, so they usually move together.
 *
 * A shallow clone has no file history (every path would look like "today"), so
 * that case uses src/data/sitemap-lastmod.json recorded from a full clone.
 */

const pages = {
  home: {
    nb: ["src/pages/index.astro"],
    en: ["src/pages/en/index.astro"],
    shared: ["src/components/preview/Landing.astro"],
    ranges: [{ file: "src/i18n/preview.ts", start: "homeTitle:", end: "secureTitle:" }],
  },
  secureHome: {
    nb: ["src/pages/secure.astro"],
    en: ["src/pages/en/secure.astro"],
    shared: ["src/components/preview/SecurePage.astro"],
    ranges: [{ file: "src/i18n/preview.ts", start: "secureTitle:", end: "propertyTitle:" }],
  },
  property: {
    nb: ["src/pages/drift.astro"],
    en: ["src/pages/en/property.astro"],
    shared: ["src/components/preview/PropertyPage.astro"],
    ranges: [
      { file: "src/i18n/preview.ts", start: "propertyTitle:", end: "propertyCta:" },
      { file: "src/i18n/preview.ts", start: "propertyServices:", end: "privacy:" },
    ],
  },
  commercial: topic("src/pages/naeringsbygg.astro", "src/pages/en/commercial-buildings.astro", "centres: ", "portfolio: "),
  warehouse: topic("src/pages/lager-og-logistikk.astro", "src/pages/en/warehouse-logistics.astro", "warehouse: ", "existing: "),
  portfolio: topic("src/pages/eiendomsportefoljer.astro", "src/pages/en/portfolios.astro", "portfolio: ", "warehouse: "),
  existing: topic("src/pages/eksisterende-kameraanlegg.astro", "src/pages/en/existing-systems.astro", "existing: ", "^  };"),
  retail: topic("src/pages/butikk.astro", "src/pages/en/retail-chains.astro", "retail: ", "centres: "),
  about: {
    nb: ["src/pages/om-oss.astro"],
    en: ["src/pages/en/about.astro"],
    shared: ["src/components/preview/AboutPage.astro"],
    ranges: [{ file: "src/i18n/preview.ts", start: "aboutTitle:", end: "aboutClose:" }],
  },
  contact: {
    nb: ["src/pages/kontakt/index.astro"],
    en: ["src/pages/en/contact/index.astro", "src/pages/kontakt/index.astro"],
    shared: ["src/components/preview/SiteContact.astro"],
    ranges: [],
  },
  privacy: {
    nb: ["src/pages/personvern.astro"],
    en: ["src/pages/en/privacy.astro", "src/pages/personvern.astro"],
    shared: [],
    rangesFor(locale) {
      return [{ file: locale === "en" ? "src/i18n/en.ts" : "src/i18n/no.ts", start: "^  privacy: ", end: "^  notice: " }];
    },
  },
  notice: {
    nb: ["src/pages/kamera-info.astro", "src/data/camera-properties.ts"],
    en: ["src/pages/en/camera-notice.astro", "src/pages/kamera-info.astro", "src/data/camera-properties.ts"],
    shared: [],
    ranges: [],
  },
};

function topic(nbPage, enPage, start, end) {
  return {
    nb: [nbPage],
    en: [enPage, nbPage],
    shared: ["src/components/preview/TopicPage.astro"],
    ranges: [{ file: "src/i18n/preview.ts", start, end }],
  };
}

let fullHistory;

function git(args) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return "";
  }
}

function historyIsFull() {
  if (fullHistory !== undefined) return fullHistory;
  const flag = git(["rev-parse", "--is-shallow-repository"]).trim();
  fullHistory = flag === "false";
  return fullHistory;
}

function dateFrom(output) {
  const match = output.match(/\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : null;
}

function fileDate(files) {
  if (!historyIsFull() || files.length === 0) return null;
  return dateFrom(git(["log", "-1", "--format=%cs", "--", ...files]));
}

function rangeDate(file, start, end) {
  if (!historyIsFull()) return null;
  const date = dateFrom(git(["log", "-1", "--format=%cs", `-L/${start}/,/${end}/:${file}`]));
  if (!date) throw new Error(`No commit date for ${file} between /${start}/ and /${end}/`);
  return date;
}

function latest(dates) {
  return dates.filter(Boolean).sort().at(-1) ?? null;
}

let recorded;

function recordedMap() {
  if (recorded) return recorded;
  try {
    recorded = JSON.parse(readFileSync(new URL("../data/sitemap-lastmod.json", import.meta.url), "utf8"));
  } catch {
    recorded = {};
  }
  return recorded;
}

export function lastmodFor(id, locale) {
  const spec = pages[id];
  const key = `${id}:${locale}`;
  if (!spec) return recordedMap()[key] ?? "2026-10-29";
  const files = [...(spec[locale] ?? []), ...(spec.shared ?? [])];
  const ranges = spec.rangesFor?.(locale) ?? spec.ranges ?? [];
  const live = latest([fileDate(files), ...ranges.map((range) => rangeDate(range.file, range.start, range.end))]);
  return live ?? recordedMap()[key] ?? "2026-10-29";
}

export function allLastmods(ids, locales = ["nb", "en"]) {
  const out = {};
  for (const id of ids) {
    for (const locale of locales) out[`${id}:${locale}`] = lastmodFor(id, locale);
  }
  return out;
}
