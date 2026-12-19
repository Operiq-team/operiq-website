import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const base = await readFile(new URL("../src/layouts/Base.astro", import.meta.url), "utf8");
const css = await readFile(new URL("../src/styles/global.css", import.meta.url), "utf8");
const previewCss = await readFile(new URL("../src/styles/preview.css", import.meta.url), "utf8");
const menu = await readFile(new URL("../src/components/preview/SiteMenu.astro", import.meta.url), "utf8");

test("homepage header is the sticky variant and inner pages keep the sub header", () => {
  assert.match(base, /"site-header-home": pageIdFromPath\(path\) === "home"/);
  assert.match(base, /"site-header-sub": pageIdFromPath\(path\) !== "home"/);
  assert.match(css, /\.site-header-home \{\s*position: fixed;/);
  assert.match(css, /\.site-header-sub \{\s*position: fixed;\s*padding-bottom: 0\.45rem;/);
});

test("homepage scrolled state reuses the inner-page darker background", () => {
  assert.match(css, /\.site-header-sub\.is-scrolled,\s*\.site-header-home\.is-scrolled \{/);
  assert.match(css, /background: rgba\(11, 17, 23, 0\.88\);/);
  assert.match(css, /backdrop-filter: blur\(16px\);/);
  assert.match(menu, /document\.querySelector\("\.site-header"\)/);
  assert.match(menu, /window\.scrollY > 12/);
  assert.doesNotMatch(menu, /querySelector\("\.site-header-sub"\)/);
});

test("homepage menu stays a single-logo landing bar and keeps the 960px compact breakpoint", () => {
  assert.match(menu, /!landing &&/);
  assert.match(menu, /class:list=\{\["menu-bar", \{ "menu-landing": landing \}\]\}/);
  assert.match(previewCss, /@media \(max-width: 959px\)/);
  assert.match(menu, /event\.key !== "Escape"/);
  assert.match(menu, /closeMenu\(true\)/);
});
