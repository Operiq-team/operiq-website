import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import recordedJson from "../data/sitemap-lastmod.json" with { type: "json" };

/**
 * lastmod is the committer date of the last substantive content edit for that
 * URL: the copy block, or a page file whose latest non-whitespace commit changed
 * the published text. Template refactors, layout, CSS and shared chrome are not
 * included. Both locales share the same copy, so they share a date.
 *
 * Returns null when that date cannot be read. The sitemap then omits lastmod.
 * A shallow clone has no file history, so it uses src/data/sitemap-lastmod.json
 * recorded from a full clone. A missing snapshot entry is omitted, not invented.
 */

const pages = {
  home: {
    files: ["src/components/preview/Landing.astro"],
    ranges: [{ file: "src/i18n/preview.ts", start: "homeTitle:", end: "secureTitle:" }],
  },
  secureHome: {
    files: [],
    ranges: [{ file: "src/i18n/preview.ts", start: "secureTitle:", end: "propertyTitle:" }],
  },
  property: {
    files: [],
    ranges: [
      { file: "src/i18n/preview.ts", start: "propertyTitle:", end: "propertyCta:" },
      { file: "src/i18n/preview.ts", start: "propertyServices:", end: "privacy:" },
    ],
  },
  commercial: topic("centres: ", "portfolio: "),
  warehouse: topic("warehouse: ", "existing: "),
  portfolio: topic("portfolio: ", "warehouse: "),
  existing: topic("existing: ", "^  };"),
  retail: topic("retail: ", "centres: "),
  about: {
    files: [],
    ranges: [{ file: "src/i18n/preview.ts", start: "aboutTitle:", end: "aboutClose:" }],
  },
  ai: {
    files: ["src/components/preview/AiPage.astro"],
    ranges: [{ file: "src/i18n/preview.ts", start: "aiTitle:", end: "touch:" }],
  },
  contact: {
    files: ["src/pages/kontakt/index.astro"],
    ranges: [],
  },
  privacy: {
    files: [],
    rangesFor(locale) {
      const file = locale === "en" ? "src/i18n/en.ts" : "src/i18n/no.ts";
      return [{ file, start: "^  privacy: ", end: "^  notice: " }];
    },
  },
  notice: {
    files: ["src/pages/kamera-info.astro", "src/data/camera-properties.ts"],
    ranges: [],
  },
};

function topic(start, end) {
  return {
    files: [],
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
  fullHistory = git(["rev-parse", "--is-shallow-repository"]).trim() === "false";
  return fullHistory;
}

function dateFrom(output) {
  const match = output.match(/\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : null;
}

function substantiveFileDate(files) {
  if (!historyIsFull() || !files?.length) return null;
  const log = git(["log", "-20", "--format=%H%x09%cs", "--", ...files]).trim();
  if (!log) return null;
  for (const line of log.split("\n")) {
    const [hash, date] = line.split("\t");
    if (!hash || !date) continue;
    const diff = git(["diff", "-w", "--ignore-blank-lines", `${hash}^`, hash, "--", ...files]);
    if (diff.trim()) return date;
  }
  return null;
}

function rangeDate(file, start, end) {
  if (!historyIsFull()) return null;
  const date = dateFrom(git(["log", "-1", "--format=%cs", `-L/${start}/,/${end}/:${file}`]));
  return date;
}

function latest(dates) {
  return dates.filter(Boolean).sort().at(-1) ?? null;
}

let recorded;

function recordedMap() {
  if (recorded) return recorded;
  if (recordedJson && typeof recordedJson === "object") return (recorded = recordedJson);
  try {
    recorded = JSON.parse(readFileSync(new URL("../data/sitemap-lastmod.json", import.meta.url), "utf8"));
  } catch {
    try {
      recorded = JSON.parse(readFileSync(new URL("../../src/data/sitemap-lastmod.json", import.meta.url), "utf8"));
    } catch {
      recorded = {};
    }
  }
  return recorded;
}

export function lastmodFor(id, locale) {
  const spec = pages[id];
  const key = `${id}:${locale}`;
  if (!spec) return null;
  if (!historyIsFull()) {
    const saved = recordedMap()[key];
    return typeof saved === "string" && /^\d{4}-\d{2}-\d{2}$/.test(saved) ? saved : null;
  }
  const ranges = spec.rangesFor?.(locale) ?? spec.ranges ?? [];
  return latest([substantiveFileDate(spec.files), ...ranges.map((range) => rangeDate(range.file, range.start, range.end))]);
}

export function allLastmods(ids, locales = ["nb", "en"]) {
  const out = {};
  for (const id of ids) {
    for (const locale of locales) {
      const date = lastmodFor(id, locale);
      if (date) out[`${id}:${locale}`] = date;
    }
  }
  return out;
}
