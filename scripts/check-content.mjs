import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { lastmodFor } from "../src/lib/sitemap-lastmod.mjs";

const dist = path.resolve("dist");
const forbidden = [
  /system\s*\.?\s*one/i,
  /fauna/i,
  /strandveien/i,
  /caspar/i,
  // Former registered name. The legal entity is Operiq AS.
  /godtbo/i,
  /powered by ai/i,
  /testimonial/i,
  /sertifisert/i,
  /års erfaring/i,
  /\d[\d\s]*\s*(kr|nok)\b/i,
  /\b(reolink|verkada|hikvision|dahua|uniview|rhombus|avigilon|mobotix)\b/i,
  /\baxis\b/i,
  /gratis befaring/i,
  /kostnadsfritt/i,
];

const requiredInSite = [
  "Operiq AS · org.nr 927 212 056",
  "post@operiq.no",
  "Operiq prosjekterer, installerer og drifter kamerasystemer for private og offentlige virksomheter.",
  "Kameraovervåking for virksomheter",
  'lang="nb"',
];

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

const files = await htmlFiles(dist);
if (files.length < 12) {
  console.error(`Expected at least 12 HTML files, found ${files.length}`);
  process.exit(1);
}

const titles = new Map();
let failures = 0;

function fail(message) {
  console.error(message);
  failures += 1;
}

for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  // Email-signature HTML is not a site page. It lives under public/brand/email.
  if (rel.startsWith(`brand${path.sep}`)) continue;
  const outsideEmail = html.replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, "");
  if (outsideEmail.includes("post@operiq.no") || /mailto:/i.test(outsideEmail)) {
    fail(`${rel} has an email address outside <!--email_off-->`);
  }
  if (html.includes("email-protection") || html.includes("__cf_email__") || html.includes("[email protected]")) {
    fail(`${rel} contains an obfuscated email`);
  }
  if (/kameraovervaking|camera-surveillance/.test(html)) {
    fail(`${rel} still links to an old camera page`);
  }

  let scanned = html;
  for (const sentence of [
    "Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.",
    "Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner.",
    'alt="Axis Communications partner"',
    'alt="Hanwha Vision STEP partner"',
    "/brand/partners/axis-communications-partner.png",
    "/brand/partners/hanwha-vision-step-partner.png",
  ]) {
    scanned = scanned.replaceAll(sentence, "");
  }
  scanned = scanned.replace(/\/brand\/partners\/[^\s"'<>)]+/g, "");
  if (rel === path.join("om-oss", "index.html")) {
    scanned = scanned.replaceAll(
      "Han er sertifisert som Milestone XProtect Certified Design Engineer (XCDE).",
      "",
    );
  }
  if (
    rel === path.join("kamera-info", "index.html") ||
    rel === path.join("en", "camera-notice", "index.html") ||
    rel === path.join("secure", "index.html") ||
    rel === path.join("en", "secure", "index.html") ||
    rel === path.join("index.html") ||
    rel === path.join("en", "index.html")
  ) {
    scanned = scanned.replaceAll("Fauna Kirkeristen AS", "").replaceAll("Fauna Eiendom", "");
  }
  const emails = html.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) ?? [];
  const signPage = rel === path.join("kamera-info", "index.html") || rel === path.join("en", "camera-notice", "index.html");
  for (const email of emails) {
    const allowed = email === "post@operiq.no" || (signPage && email === "kirkeristen@operiq.no");
    if (!allowed) fail(`${rel} has an unexpected email ${email}`);
  }
  for (const pattern of forbidden) {
    if (pattern.test(scanned)) fail(`${rel} matches ${pattern}`);
  }

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  if (!title) fail(`${rel} is missing a title`);
  if (titles.has(title)) fail(`Duplicate title "${title}" in ${rel} and ${titles.get(title)}`);
  titles.set(title, rel);

  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  if (description.length < 40) fail(`${rel} has a short or missing meta description`);

  const noindex = /<meta\b[^>]*\bname="robots"[^>]*\bcontent="[^"]*\bnoindex\b/i.test(html);
  if (!noindex && !html.includes('<link rel="canonical" href="https://operiq.no')) {
    fail(`${rel} is missing a canonical URL`);
  }
  const shareImage = "https://operiq.no/og/operiq-share-2026-12b.png";
  if (!html.includes('property="og:title"') || !html.includes(`property="og:image" content="${shareImage}"`)) {
    fail(`${rel} is missing the Operiq share image`);
  }
  if (!html.includes(`name="twitter:image" content="${shareImage}"`)) {
    fail(`${rel} is missing the Twitter share image`);
  }
  if (!html.includes('property="og:image:width" content="1200"') || !html.includes('property="og:image:height" content="630"')) {
    fail(`${rel} share image size is wrong`);
  }
  if (!html.includes('property="og:image:type" content="image/png"')) {
    fail(`${rel} is missing the share image type`);
  }
  if (!html.includes('name="twitter:card" content="summary_large_image"')) {
    fail(`${rel} is missing the large Twitter card`);
  }
  if (!html.includes('property="og:image:alt" content="Operiq"')) {
    fail(`${rel} share image alt is wrong`);
  }
  if (html.includes("/og.jpg")) fail(`${rel} still points at the old share image`);
  const english = rel === path.join("en", "index.html") || rel.startsWith(`en${path.sep}`);
  if (english) {
    if (!html.includes('lang="en"')) fail(`${rel} is missing lang="en"`);
    if (/gratis befaring|free site survey|our own installers|round-the-clock|24\/7/i.test(html)) {
      fail(`${rel} has a forbidden English claim`);
    }
  } else if (!html.includes('lang="nb-NO"')) fail(`${rel} is missing lang="nb-NO"`);
  if (!html.includes('hreflang="nb-NO"') || !html.includes('hreflang="en"') || !html.includes('hreflang="x-default"')) {
    fail(`${rel} is missing hreflang alternates`);
  }
  const legal = english
    ? "Operiq AS · Org. no. 927 212 056"
    : "Operiq AS · org.nr 927 212 056";
  if (!html.includes(legal)) fail(`${rel} is missing the legal footer line`);
  if (!html.includes('"legalName":"Operiq AS"')) fail(`${rel} is missing legalName Operiq AS in JSON-LD`);
  if (english) {
    if (html.includes("org.nr")) fail(`${rel} still says org.nr`);
    const leaked = html.match(/(?:alt|aria-label|title)="[^"]*[æøåÆØÅ][^"]*"/g);
    if (leaked) fail(`${rel} has Norwegian alt, aria or title text: ${leaked.join(" | ")}`);
    if (html.includes("Illustrasjon av en næringseiendom")) {
      fail(`${rel} still has the Norwegian coverage-map label`);
    }
  }
  if (!html.includes("Organization") || !html.includes("Service") || !html.includes("LocalBusiness")) {
    fail(`${rel} is missing Organization, LocalBusiness or Service JSON-LD`);
  }
  if (html.includes("AggregateRating") || html.includes('"@type":"Review"') || html.includes('"@type": "Review"')) {
    fail(`${rel} has ratings or reviews in structured data`);
  }
  const businessLd =
    '"address":{"@type":"PostalAddress","streetAddress":"Karl Johans gate 11","postalCode":"0154","addressLocality":"Oslo","addressCountry":"NO"}';
  if (!html.includes(businessLd)) fail(`${rel} is missing the business PostalAddress on Organization`);
  if ((html.match(/"streetAddress"/g) || []).length !== 1) {
    fail(`${rel} should have exactly one street address in structured data`);
  }
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
  if (ld) {
    let data = null;
    try {
      data = JSON.parse(ld);
    } catch {
      fail(`${rel} JSON-LD does not parse`);
    }
    if (data) {
      const allowed = new Set(["LocalBusiness", "Organization", "Service", "PostalAddress", "Country", "PropertyValue", "OpeningHoursSpecification"]);
      const bannedKeys = new Set(["aggregateRating", "review", "priceRange", "offers"]);
      const typeList = (value) => (Array.isArray(value) ? value : value ? [value] : []);
      const walk = (node) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(walk);
          return;
        }
        for (const type of typeList(node["@type"])) {
          if (!allowed.has(type)) fail(`${rel} JSON-LD type ${type} is not a schema.org type used on the site`);
        }
        for (const [key, value] of Object.entries(node)) {
          if (bannedKeys.has(key)) fail(`${rel} JSON-LD includes ${key}`);
          walk(value);
        }
      };
      if (data["@context"] !== "https://schema.org") fail(`${rel} JSON-LD context is not schema.org`);
      walk(data);
      const graph = Array.isArray(data["@graph"]) ? data["@graph"] : [];
      const businesses = graph.filter((node) => typeList(node["@type"]).some((type) => type === "Organization" || type === "LocalBusiness"));
      if (businesses.length !== 1) fail(`${rel} should have exactly one Organization/LocalBusiness entity`);
      const business = businesses[0];
      if (business) {
        const types = typeList(business["@type"]);
        if (!types.includes("LocalBusiness") || !types.includes("Organization")) {
          fail(`${rel} business entity should be both LocalBusiness and Organization`);
        }
        if (business.name !== "Operiq AS" || business.legalName !== "Operiq AS") {
          fail(`${rel} JSON-LD name or legalName is not Operiq AS`);
        }
        if (business.telephone !== "+47 919 94 544") fail(`${rel} JSON-LD telephone is missing`);
        if (business.url !== "https://operiq.no/") fail(`${rel} JSON-LD url is wrong`);
        if (business.identifier?.value !== "927 212 056") fail(`${rel} JSON-LD organisation number changed`);
        const address = business.address;
        if (address?.["@type"] !== "PostalAddress" || address.streetAddress !== "Karl Johans gate 11" || address.postalCode !== "0154" || address.addressLocality !== "Oslo" || address.addressCountry !== "NO") {
          fail(`${rel} JSON-LD address is wrong`);
        }
        const hours = Array.isArray(business.openingHoursSpecification) ? business.openingHoursSpecification : [];
        const spec = hours[0];
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
        if (hours.length !== 1 || spec?.["@type"] !== "OpeningHoursSpecification" || spec.opens !== "09:00" || spec.closes !== "16:00" || days.some((day, index) => spec.dayOfWeek?.[index] !== day) || spec.dayOfWeek?.length !== days.length) {
          fail(`${rel} JSON-LD opening hours should be Monday–Friday 09:00–16:00`);
        }
      }
      const service = graph.find((node) => node["@type"] === "Service");
      if (service && (typeof service.name !== "string" || typeof service.description !== "string" || !service.provider)) {
        fail(`${rel} Service is missing name, description or provider`);
      }
    }
  }
  if (/Langelandveien|Lierskogen|3420/.test(ld)) fail(`${rel} puts the postal address in JSON-LD`);
  if (/karl\s*johan(?!s gate 11\b)/i.test(html)) fail(`${rel} mentions Karl Johan outside the business address`);
  const businessVisible = "Karl Johans gate 11, 0154 Oslo";
  const coverage = english ? "Delivering throughout Norway" : "Leverer i hele landet";
  if (!html.includes(businessVisible)) fail(`${rel} is missing the business address`);
  if (!html.includes(coverage)) fail(`${rel} is missing the coverage sentence`);
  const privacyPage = rel === path.join("personvern", "index.html") || rel === path.join("en", "privacy", "index.html");
  if (/Langelandveien|Lierskogen/.test(html)) {
    if (!privacyPage) fail(`${rel} shows the postal address outside the privacy page`);
  } else if (privacyPage) {
    fail(`${rel} is missing the postal address`);
  }
  if (html.includes("Basert i Oslo, leverer i hele landet") || html.includes("Based in Oslo, delivering throughout Norway")) {
    fail(`${rel} still uses the old location line`);
  }
  if (/godtbo/i.test(html)) fail(`${rel} mentions Godtbo`);
  const visible = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  if (visible.includes("+47 919 94 544")) fail(`${rel} shows the phone number`);
  if (html.includes("tel:+4791994544")) fail(`${rel} contains a tel link`);
  if (/Milestone XProtect partner|partner for Milestone/i.test(html)) fail(`${rel} claims a Milestone partnership`);
  if (/hanwha/i.test(html)) {
    let rest = html;
    for (const sentence of [
      "Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.",
      "Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner.",
      'alt="Hanwha Vision STEP partner"',
      "/brand/partners/hanwha-vision-step-partner.png",
    ]) {
      rest = rest.replaceAll(sentence, "");
    }
    rest = rest.replace(/\/brand\/partners\/[^\s"'<>)]+/g, "");
    if (/hanwha/i.test(rest)) fail(`${rel} mentions Hanwha outside the approved partner sentence`);
    const onHanwha =
      rel === path.join("secure", "index.html") ||
      rel === path.join("en", "secure", "index.html") ||
      rel === path.join("om-oss", "index.html") ||
      rel === path.join("en", "about", "index.html");
    if (!onHanwha) fail(`${rel} mentions Hanwha`);
  }
}

const home = await readFile(path.join(dist, "index.html"), "utf8");
for (const snippet of requiredInSite) {
  if (!home.includes(snippet)) fail(`Home is missing ${snippet}`);
}
if (home.includes('href="/drift/"')) fail("Home still links to Drift");
if (!home.includes('href="/secure/"')) fail("Home is missing the camera choice");
if (!home.includes('href="/secure/#referanser"')) fail("Home menu is missing the references section");
if (!home.includes('href="/ai/"')) fail("Home menu is missing the AI page");
if (!home.includes('href="/secure/#kirkeristen"') || !home.includes(">Se prosjektet på Kirkeristen<")) {
  fail("Home is missing the Kirkeristen button");
}
if (!home.includes("<title>Operiq – Kameraovervåking for virksomheter</title>")) {
  fail("Home title is wrong");
}
const homeH1 = home.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
if (homeH1 !== "Effektiv kameraovervåking begynner på tegnebrettet.") {
  fail("Home is missing the slogan");
}
if (!home.includes("<p class=\"pv-lead\">Operiq prosjekterer kamerasystemer ut fra hva dere trenger å se i opptakene. Vi velger fritt mellom produsenter og balanserer bildekvalitet, funksjonalitet og livsløpskostnader. Én leverandør fra prosjektering og installasjon til drift og vedlikehold.</p>")) {
  fail("Home is missing the lead");
}
if (!home.includes('property="og:title" content="Operiq – Kameraovervåking for virksomheter"')) {
  fail("Home Open Graph title is wrong");
}
if (!home.includes('name="twitter:title" content="Operiq – Kameraovervåking for virksomheter"')) {
  fail("Home Twitter title is wrong");
}
if (!home.includes(">Kameraovervåking<") || !home.includes(">AI og automatisering<") || !home.includes(">Referanser<") || !home.includes(">Se prosjektet på Kirkeristen<")) {
  fail("Home is missing the menu or the Kirkeristen button");
}
if (!home.includes('href="/ai/"') || !home.includes(">Se hvordan Operiq arbeider med AI<")) {
  fail("Home is missing the AI section link");
}
if (!home.includes("<h2 id=\"pv-home-ai-title\">AI og automatisering</h2>") || !home.includes("Når ansatte må hente opplysninger fra flere systemer for å løse én oppgave, går mye tid til leting og dobbeltarbeid. Operiq hjelper dere å finne hvilke steg som kan automatiseres, og hvor en fagperson bør ta beslutningen.")) {
  fail("Home is missing the AI section copy");
}
{
  const kirk = home.indexOf("pv-home-project");
  const ai = home.indexOf("pv-home-ai");
  const foot = home.indexOf('class="pv-land-meta"');
  if (kirk < 0 || ai < kirk || foot < ai) fail("Home AI section is not between Kirkeristen and the footer");
}
const homeProjects = home.indexOf(">Se prosjektet på Kirkeristen<");
const homeContact = home.indexOf(">Kontakt oss<");
if (homeProjects < 0 || homeContact < 0 || homeContact > homeProjects) fail("Home actions are in the wrong order");
if (!home.includes('class="lang-switch"')) fail("Home is missing the language switch");
if (!home.includes('data-track="email_click"')) fail("Home is missing the email link");
if (!home.includes("post@operiq.no")) fail("Home is missing the enquiry address");
if (home.includes('name="direction"') || home.includes('class="pv-form"')) fail("Home should not include the contact form");
if (!home.includes('class="menu-links"')) fail("Home is missing the page menu");
if (home.includes('class="menu-logo"')) fail("Home shows a second logo beside the centre mark");
if (!home.includes('<header class="site-header site-header-home">')) fail("Home is missing the sticky homepage header");
if (home.includes("site-header-sub")) fail("Home uses the inner-page header variant");
if (!home.includes("Operiq AS · org.nr 927 212 056")) fail("Home is missing the org line under the choices");
if (home.includes(">operiq.no<")) fail("Home still shows the operiq.no text link");
const homeHero = home.match(/<section class="pv-land">[\s\S]*?<\/section>/)?.[0] ?? "";
if (!homeHero.includes(">Kontakt oss<") || homeHero.includes("pv-land-meta") || homeHero.includes("927 212 056")) {
  fail("Home hero should keep the buttons and leave the company lines to the footer");
}
if (!home.includes('<footer class="pv-land-meta" id="kontakt">')) fail("Home company lines are not in the footer");
if (!home.includes(">Personvern<")) fail("Home is missing the privacy line");
if (/Bestill befaring/i.test(home)) fail("Home still has a survey button");
if (/Nkom/i.test(home)) fail("Home must not mention Nkom");
if (/\b(ferdig|i bruk|planlagt)\b/i.test(home)) fail("Home uses a status word");
if (/\d+\s*kamera/i.test(home)) fail("Home states a camera count");
if (/\/img\/preview\/sebastian/.test(home)) fail("Home still shows the portrait");

const butikk = await readFile(path.join(dist, "butikk/index.html"), "utf8");
const about = await readFile(path.join(dist, "om-oss/index.html"), "utf8");
if (!about.includes('class="pv-form"') || about.includes('name="direction"')) fail("About page form should keep the shared fields and drop the service choice");
if (/kirkeristen|hegdehaug/i.test(butikk)) fail("Butikk names a reference outside the approved pages");
if (/hegdehaug/i.test(about)) fail("About page names Hegdehaugsveien");
if (/kirkeristen@/i.test(butikk) || /kirkeristen@/i.test(about)) {
  fail("Kirkeristen mailbox appears outside the camera sign");
}

if (!about.includes("Sebastian Godtfredsen")) fail("About page is missing the founder");
if (!home.includes("Karl Johans gate 11, 0154 Oslo") || !home.includes("Leverer i hele landet") || !/Norway/.test(home)) {
  fail("Home must state the business address, nationwide delivery and Norway in structured data");
}
if (!home.includes("Karl Johans gate 11, Oslo. Leverer i hele landet.")) {
  fail("Home meta or JSON-LD description is missing the business address sentence");
}
if (/Langelandveien|Lierskogen/.test(home)) fail("Home shows the postal address");

const contact = await readFile(path.join(dist, "kontakt/index.html"), "utf8");
if (!contact.includes("<h1>Kontakt Operiq</h1>")) fail("Contact page is missing the inquiry heading");
if (!contact.includes("Fortell oss kort om prosjektet og hva dere ønsker å oppnå. Bruk skjemaet eller send en e-post til ")) {
  fail("Contact page is missing the approved subtitle");
}
if (contact.includes("Det kan gjelde et nytt kamerasystem, en oppgradering eller drift av et eksisterende system.")) {
  fail("Contact page still has the old second sentence");
}
if (!contact.includes('>post@operiq.no</a><!--/email_off-->.')) fail("Contact page period is not outside the email link");
if (/konkurranse|anbud/i.test(contact)) fail("Contact page still mentions a tender");
if ((contact.match(/class="pv-form"/g) || []).length !== 1) fail("Contact page must show the shared form once");
if (!contact.includes("<title>Kontakt Operiq</title>")) fail("Contact page title is wrong");
if ((contact.match(/<title>Kontakt Operiq<\/title>/g) || []).length !== 1) fail("Contact page title repeats Kontakt Operiq");
if (contact.includes("Kontakt Operiq –")) fail("Contact page title still adds a suffix");
if (!contact.includes('property="og:title" content="Kontakt Operiq"')) fail("Contact page og:title is wrong");
if (!contact.includes('name="twitter:title" content="Kontakt Operiq"')) fail("Contact page twitter:title is wrong");
if (contact.includes("Dette gjelder") || contact.includes('name="direction"')) fail("Contact page still asks which service the enquiry concerns");
if (!contact.includes('href="mailto:post@operiq.no"')) fail("Contact page is missing the enquiry mailto");
if (!contact.includes("Karl Johans gate 11, 0154 Oslo")) fail("Contact page is missing the business address");
if (contact.includes('class="pv-mail"') || contact.includes('class="pv-address"')) fail("Contact page still repeats email and address under the form");
if (!contact.includes("927 212 056")) fail("Contact page is missing the organisation number");
const contactVisible = contact.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
if (contactVisible.includes("+47 919 94 544") || contact.includes("tel:+4791994544")) {
  fail("Contact page still shows the phone number");
}
if (!contact.includes('class="cf-turnstile"') || !contact.includes("data-theme=\"dark\"")) {
  fail("Contact page is missing the Turnstile widget");
}
const building = await readFile(path.join(dist, "naeringsbygg/index.html"), "utf8");
if (!building.includes('href="/secure/#kirkeristen"') || !building.includes("Se prosjektet på Kirkeristen")) {
  fail("Næringsbygg does not link to the Kirkeristen project");
}
if (!building.includes('class="pv-mail"') || !building.includes('href="mailto:post@operiq.no"')) {
  fail("Næringsbygg is missing the mailto under the form");
}
if (building.includes('class="pv-address"')) fail("Næringsbygg still repeats the street address under the form");
if ((building.match(/Karl Johans gate 11, 0154 Oslo/g) || []).length !== 1) {
  fail("Næringsbygg should keep the street address once, in the footer");
}
if (!building.includes(">Kontakt oss om prosjektet<")) fail("Næringsbygg is missing the project button");
if (building.includes("Diskuter et prosjekt")) fail("Næringsbygg still uses the old project button");
const existing = await readFile(path.join(dist, "eksisterende-kameraanlegg/index.html"), "utf8");
if (!existing.includes('href="/secure/#hegdehaugsveien"') || !existing.includes("Se hvordan vi skiftet ut og utvidet kamerasystemet i Hegdehaugsveien 36")) {
  fail("Existing-systems page does not link to Hegdehaugsveien 36");
}
if (building.includes("Riktig dekning starter med hele eiendommen.")) {
  fail("Coverage map heading must stay on the homepage");
}
if (!building.includes("Kameraovervåking for kjøpesentre og næringsbygg")) {
  fail("Næringsbygg is missing the new heading");
}

const privacy = await readFile(path.join(dist, "personvern/index.html"), "utf8");
if (!privacy.includes("behandlingsansvarlig")) fail("Privacy page is missing controller language");
if (!privacy.includes("Forretningsadresse: Karl Johans gate 11, 0154 Oslo. Postadresse: Langelandveien 9, 3420 Lierskogen.")) {
  fail("Privacy page is missing the business and postal addresses");
}
if (!privacy.includes("Cloudflare Turnstile") || !privacy.includes("IP-adresse") || !privacy.includes("en sikkerhetssjekk")) {
  fail("Privacy page is missing the Turnstile sentence");
}
if (privacy.includes("usynlig")) fail("Privacy page still calls Turnstile invisible");
if (!privacy.includes("E-posten sendes med Resend.")) fail("Privacy page is missing the Resend sentence");
if (privacy.includes("Kameraanlegg eller Eiendomsdrift") || privacy.includes("Dette gjelder")) fail("Privacy page still mentions the service choice");
if (!privacy.includes("Skjemaet sender navn, firma, e-post og melding til post@operiq.no.")) fail("Privacy page is missing the shortened form sentence");
if (!privacy.includes("Sist oppdatert 3. desember 2026.")) fail("Privacy page date was not updated");
if ((privacy.match(/class="pv-form"/g) || []).length !== 0) fail("Privacy page still has the sales form");
if (!privacy.includes('href="/kontakt/"')) fail("Privacy menu does not link to the contact page");
if (!privacy.includes("Nettstedet bruker Cloudflare Web Analytics, som ikke bruker informasjonskapsler og ikke lagrer personopplysninger om besøkende.")) {
  fail("Privacy page is missing the Cloudflare Web Analytics sentence");
}
if (privacy.includes("ingen analyseverktøy")) fail("Privacy page still says the site has no analytics");

const sign = await readFile(path.join(dist, "kamera-info/index.html"), "utf8");
if (!sign.includes("<title>Informasjon om kameraovervåking</title>")) fail("Sign page title changed");
if (!sign.includes("<h1>Kameraovervåking på Kirkeristen</h1>")) fail("Sign page is missing the heading");
if (!sign.includes('class="pv-notice-place">Oslo</p>')) fail("Sign page location line is not Oslo");
if (!sign.includes("Behandlingsansvarlig for kameraovervåkingen er Fauna Kirkeristen AS. Henvendelser til adressen under går til den behandlingsansvarlige.")) {
  fail("Sign page is missing the controller sentence");
}
if (!sign.includes(">Personvernkontakt<")) fail("Sign page is missing the privacy-contact heading");
if (!sign.includes('href="mailto:kirkeristen@operiq.no"') || !sign.includes(">kirkeristen@operiq.no<")) {
  fail("Sign page is missing the plain Kirkeristen mailbox");
}
if (!sign.includes("<h2>Dine rettigheter</h2>") || !sign.includes("Du har rett til innsyn i personopplysninger om deg selv. Du kan også be om sletting og protestere mot behandlingen.")) {
  fail("Sign page is missing the access sentence");
}
if (!sign.includes("Kameraovervåkingen skal sikre bygningene og fellesarealene og bidra til å forebygge og oppklare hærverk, innbrudd og andre straffbare forhold.")) {
  fail("Sign page is missing the purpose");
}
if (!sign.includes("Fauna Kirkeristen AS har en berettiget interesse i å sikre eiendommen. Behandlingen bygger på denne interessen, jf. personvernforordningen artikkel 6 nr. 1 bokstav f.")) {
  fail("Sign page is missing the legal basis");
}
if (!sign.includes("Opptak slettes automatisk etter 7 dager. Opptak av en hendelse kan tas vare på i inntil 30 dager hvis det er sannsynlig at det skal utleveres til politiet.")) {
  fail("Sign page is missing the retention text");
}
if (!sign.includes("Opptak utleveres bare til politiet i forbindelse med anmeldelse eller etterforskning.")) {
  fail("Sign page is missing the recipients text");
}
if (!sign.includes('href="https://www.datatilsynet.no/"')) fail("Sign page is missing the Datatilsynet link");
const signOrder = ["Formål", "Behandlingsgrunnlag", "Lagring og sletting", "Mottakere", "Dine rettigheter", "Klage"];
if (signOrder.some((heading, index) => sign.indexOf(`>${heading}<`) === -1 || (index > 0 && sign.indexOf(`>${heading}<`) < sign.indexOf(`>${signOrder[index - 1]}<`)))) {
  fail("Sign page privacy sections are out of order");
}
if (sign.includes("Velg eiendom") || sign.includes("<select")) fail("Sign page still offers a property chooser");
if (sign.includes("Se etter navn og kontaktinformasjon på kameraskiltet") || sign.includes("Ønsker du innsyn i opptak der du selv er med")) {
  fail("Sign page still tells visitors to use the sign or to give a time");
}
if (!sign.includes('href="mailto:post@operiq.no"')) fail("Sign page footer is missing post@operiq.no");
if ((sign.match(/class="pv-form"/g) || []).length !== 0) fail("Sign page still has the sales form");
if (!sign.includes('href="/kontakt/"')) fail("Sign menu does not link to the contact page");
const englishSign = await readFile(path.join(dist, "en", "camera-notice", "index.html"), "utf8");
if (!englishSign.includes("<title>Information about camera surveillance</title>")) fail("English camera notice title changed");
if (!englishSign.includes("<h1>Camera surveillance at Kirkeristen</h1>")) fail("English camera notice is missing the heading");
if (!englishSign.includes('class="pv-notice-place">Oslo</p>')) fail("English camera notice location line is not Oslo");
if (!englishSign.includes("The controller for the camera surveillance is Fauna Kirkeristen AS. Enquiries to the address below go to the controller.")) {
  fail("English camera notice is missing the controller sentence");
}
if (!englishSign.includes(">Privacy contact<")) fail("English camera notice is missing the privacy-contact heading");
if (!englishSign.includes('href="mailto:kirkeristen@operiq.no"') || !englishSign.includes(">kirkeristen@operiq.no<")) {
  fail("English camera notice is missing the plain Kirkeristen mailbox");
}
if (!englishSign.includes("<h2>Your rights</h2>") || !englishSign.includes("You have the right to access your personal data. You can also ask for erasure and object to the processing.")) {
  fail("English camera notice is missing the access sentence");
}
if (!englishSign.includes("The purpose of surveillance is to protect the buildings and shared areas and to help prevent and investigate vandalism, break-ins and other offences.")) {
  fail("English camera notice is missing the purpose");
}
if (!englishSign.includes("The processing is based on Fauna Kirkeristen AS&#39;s legitimate interest in protecting the property, under Article 6(1)(f) of the General Data Protection Regulation.")) {
  fail("English camera notice is missing the legal basis");
}
if (!englishSign.includes("Recordings are deleted automatically after 7 days. Recordings of an incident may be kept for up to 30 days if they are likely to be handed over to the police.")) {
  fail("English camera notice is missing the retention text");
}
if (!englishSign.includes("Recordings are only handed over to the police in connection with a report or investigation.")) {
  fail("English camera notice is missing the recipients text");
}
if (!englishSign.includes('href="https://www.datatilsynet.no/en/"')) fail("English camera notice is missing the Datatilsynet link");
const englishOrder = ["Purpose", "Legal basis", "Storage and deletion", "Recipients", "Your rights", "Complaints"];
if (englishOrder.some((heading, index) => englishSign.indexOf(`>${heading}<`) === -1 || (index > 0 && englishSign.indexOf(`>${heading}<`) < englishSign.indexOf(`>${englishOrder[index - 1]}<`)))) {
  fail("English camera notice privacy sections are out of order");
}
if (englishSign.includes("Do you want access to footage that includes you") || englishSign.includes("Check the surveillance sign")) {
  fail("English camera notice still has the old access or sign text");
}

const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://operiq.no/sitemap.xml")) fail("robots.txt is missing the sitemap");

const headers = await readFile(path.join(dist, "_headers"), "utf8");
for (const rule of ["https://:project.pages.dev/*", "https://:version.:project.pages.dev/*"]) {
  if (!headers.includes(rule)) fail(`dist/_headers is missing ${rule}`);
}
if (!headers.includes("X-Robots-Tag: noindex, nofollow")) {
  fail("dist/_headers is missing X-Robots-Tag: noindex, nofollow");
}
const catchAllAt = headers.indexOf("/*\n");
const catchAllRest = catchAllAt < 0 ? "" : headers.slice(catchAllAt + 3);
const catchAllEnd = catchAllRest.search(/\n(?:\/|https:)/);
const catchAll = catchAllEnd < 0 ? catchAllRest : catchAllRest.slice(0, catchAllEnd);
if (/X-Robots-Tag:\s*noindex/i.test(catchAll)) {
  fail("The /* header block must not send noindex");
}

const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
for (const route of ["https://operiq.no/", "https://operiq.no/secure/", "https://operiq.no/ai/", "https://operiq.no/en/ai/", "https://operiq.no/en/secure/", "https://operiq.no/naeringsbygg/", "https://operiq.no/lager-og-logistikk/", "https://operiq.no/eiendomsportefoljer/", "https://operiq.no/eksisterende-kameraanlegg/", "https://operiq.no/butikk/", "https://operiq.no/om-oss/", "https://operiq.no/kontakt/", "https://operiq.no/personvern/", "https://operiq.no/kamera-info/", "https://operiq.no/en/", "https://operiq.no/en/camera-notice/", "https://operiq.no/en/contact/", "https://operiq.no/en/privacy/"]) {
  if (!sitemap.includes(route)) fail(`Sitemap is missing ${route}`);
}
if (sitemap.includes("kameraovervaking") || sitemap.includes("camera-surveillance")) {
  fail("Sitemap still lists an old camera page");
}
const secureUrl = sitemap.split("<url>").find((part) => part.includes("<loc>https://operiq.no/secure/</loc>"));
if (!secureUrl || !secureUrl.includes('hreflang="en" href="https://operiq.no/en/secure/"') || !secureUrl.includes('hreflang="nb-NO" href="https://operiq.no/secure/"')) {
  fail("Sitemap does not pair /secure/ with /en/secure/");
}
const aiUrl = sitemap.split("<url>").find((part) => part.includes("<loc>https://operiq.no/ai/</loc>"));
if (!aiUrl || !aiUrl.includes('hreflang="en" href="https://operiq.no/en/ai/"') || !aiUrl.includes('hreflang="nb-NO" href="https://operiq.no/ai/"')) {
  fail("Sitemap does not pair /ai/ with /en/ai/");
}
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map((match) => match[1]);
if (lastmods.length < 20) fail(`Sitemap has ${lastmods.length} lastmod values`);
if (lastmods.some((value) => !/^\d{4}-\d{2}-\d{2}$/.test(value))) fail("Sitemap lastmod is not a YYYY-MM-DD date");
if (lastmods.every((value) => value === "2026-10-29")) fail("Sitemap lastmod is still the old constant date");
const urlBlocks = sitemap.split("<url>").slice(1);
function lastmodForLoc(loc) {
  const block = urlBlocks.find((part) => part.includes(`<loc>${loc}</loc>`));
  return block?.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1] ?? "";
}
const sitemapUrls = [
  ["https://operiq.no/", "home", "nb"],
  ["https://operiq.no/en/", "home", "en"],
  ["https://operiq.no/secure/", "secureHome", "nb"],
  ["https://operiq.no/en/secure/", "secureHome", "en"],
  ["https://operiq.no/ai/", "ai", "nb"],
  ["https://operiq.no/en/ai/", "ai", "en"],
  ["https://operiq.no/drift/", "property", "nb"],
  ["https://operiq.no/en/property/", "property", "en"],
  ["https://operiq.no/naeringsbygg/", "commercial", "nb"],
  ["https://operiq.no/en/commercial-buildings/", "commercial", "en"],
  ["https://operiq.no/lager-og-logistikk/", "warehouse", "nb"],
  ["https://operiq.no/en/warehouse-logistics/", "warehouse", "en"],
  ["https://operiq.no/eiendomsportefoljer/", "portfolio", "nb"],
  ["https://operiq.no/en/portfolios/", "portfolio", "en"],
  ["https://operiq.no/eksisterende-kameraanlegg/", "existing", "nb"],
  ["https://operiq.no/en/existing-systems/", "existing", "en"],
  ["https://operiq.no/butikk/", "retail", "nb"],
  ["https://operiq.no/en/retail-chains/", "retail", "en"],
  ["https://operiq.no/om-oss/", "about", "nb"],
  ["https://operiq.no/en/about/", "about", "en"],
  ["https://operiq.no/kontakt/", "contact", "nb"],
  ["https://operiq.no/en/contact/", "contact", "en"],
  ["https://operiq.no/personvern/", "privacy", "nb"],
  ["https://operiq.no/en/privacy/", "privacy", "en"],
  ["https://operiq.no/kamera-info/", "notice", "nb"],
  ["https://operiq.no/en/camera-notice/", "notice", "en"],
];
if (urlBlocks.length !== sitemapUrls.length) fail(`Sitemap has ${urlBlocks.length} URLs, expected ${sitemapUrls.length}`);
for (const [loc, id, locale] of sitemapUrls) {
  const expected = lastmodFor(id, locale) ?? "";
  const actual = lastmodForLoc(loc);
  if (actual !== expected) fail(`Sitemap lastmod for ${loc} is ${actual || "omitted"}, expected ${expected || "omitted"}`);
}
if ((sitemap.match(/<url>/g) || []).length !== (sitemap.match(/<\/url>/g) || []).length) {
  fail("Sitemap url tags are not balanced");
}
const redirects = await readFile(path.join(dist, "_redirects"), "utf8");
for (const rule of [
  "/kameraovervaking /secure/ 301",
  "/kameraovervaking/ /secure/ 301",
  "/kameraovervaking/index.html /secure/ 301",
  "/en/camera-surveillance /en/secure/ 301",
  "/en/camera-surveillance/ /en/secure/ 301",
  "/en/camera-surveillance/index.html /en/secure/ 301",
  "/kamera-info /kamera-info/ 301",
  "/en/camera-notice /en/camera-notice/ 301",
]) {
  if (!redirects.includes(rule)) fail(`Redirect is missing ${rule}`);
}
if (await fileExists(path.join(dist, "kameraovervaking", "index.html"))) {
  fail("The old Norwegian camera page was still built");
}
if (await fileExists(path.join(dist, "en", "camera-surveillance", "index.html"))) {
  fail("The old English camera page was still built");
}
if (sitemap.includes("https://operiq.no/en<")) {
  fail("Sitemap still lists a slashless page URL");
}
if (sitemap.includes("eiendomsdrift")) fail("Sitemap still lists eiendomsdrift");
if (sitemap.includes("404")) fail("Sitemap includes the 404 page");
if (sitemap.includes("/kontakt/takk/") || sitemap.includes("/en/contact/thanks/")) {
  fail("Sitemap includes a thank-you page");
}

const notFound = files.find((file) => file.endsWith(`${path.sep}404.html`));
if (!notFound) fail("404.html was not built");
else {
  const html = await readFile(notFound, "utf8");
  if (!/<meta\b[^>]*\bname="robots"[^>]*\bcontent="[^"]*\bnoindex\b/i.test(html)) {
    fail("404 is missing noindex");
  }
}

const englishHome = await readFile(path.join(dist, "en", "index.html"), "utf8");
const englishSecure = await readFile(path.join(dist, "en", "secure", "index.html"), "utf8");
const englishProperty = await readFile(path.join(dist, "en", "property", "index.html"), "utf8");
const norwegianSecure = await readFile(path.join(dist, "secure", "index.html"), "utf8");
const norwegianProperty = await readFile(path.join(dist, "drift", "index.html"), "utf8");
if (englishHome.includes('href="/en/property/"')) fail("English home still links to Property");
if (!englishHome.includes('href="/en/secure/"')) fail("English home is missing the camera choice");
if (!englishHome.includes('href="/en/secure/#projects"')) fail("English home menu is missing the projects section");
if (!englishHome.includes('href="/en/ai/"')) fail("English home menu is missing the AI page");
if (!englishHome.includes('href="/en/secure/#kirkeristen"') || !englishHome.includes(">View the Kirkeristen project<")) {
  fail("English home is missing the Kirkeristen button");
}
if (!englishHome.includes("<title>Operiq – Surveillance systems for organisations</title>")) {
  fail("English home title is wrong");
}
if (!englishHome.includes('property="og:title" content="Operiq – Surveillance systems for organisations"')) {
  fail("English home Open Graph title changed");
}
if (!englishHome.includes('name="twitter:title" content="Operiq – Surveillance systems for organisations"')) {
  fail("English home Twitter title is wrong");
}
if (!englishHome.includes('class="lang-switch"')) fail("English home is missing the language switch");
if (!englishHome.includes("<h1>Effective surveillance starts at the drawing board.</h1>")) {
  fail("English home is missing the heading");
}
if (!englishHome.includes("<p class=\"pv-lead\">Operiq designs surveillance systems around the details you need to capture. As an independent provider, we select equipment and software to balance image quality, functionality and total cost of ownership. One provider for design, installation, ongoing system management and maintenance.</p>")) {
  fail("English home is missing the lead");
}
if (englishHome.includes(">operiq.no<")) fail("English home still shows the operiq.no text link");
const englishHero = englishHome.match(/<section class="pv-land">[\s\S]*?<\/section>/)?.[0] ?? "";
if (!englishHero.includes(">Contact us<") || englishHero.includes("pv-land-meta") || englishHero.includes("927 212 056")) {
  fail("English home hero should keep the buttons and leave the company lines to the footer");
}
if (!englishHome.includes('<footer class="pv-land-meta" id="kontakt">')) fail("English home company lines are not in the footer");
if (!englishHome.includes(">Surveillance systems<") || !englishHome.includes(">AI and automation<") || !englishHome.includes(">Projects<") || !englishHome.includes(">View the Kirkeristen project<")) {
  fail("English home is missing the menu or the Kirkeristen button");
}
if (!englishHome.includes('href="/en/ai/"') || !englishHome.includes(">Explore our AI services<")) {
  fail("English home is missing the AI section link");
}
if (!englishHome.includes("<h2 id=\"pv-home-ai-title\">AI and workflow automation</h2>") || !englishHome.includes("When a task spans several systems, people spend time finding information and entering it again. Operiq helps you identify which steps to automate and which decisions should stay with your team.")) {
  fail("English home is missing the AI section copy");
}
{
  const kirk = englishHome.indexOf("pv-home-project");
  const ai = englishHome.indexOf("pv-home-ai");
  const foot = englishHome.indexOf('class="pv-land-meta"');
  if (kirk < 0 || ai < kirk || foot < ai) fail("English home AI section is not between Kirkeristen and the footer");
}
const englishProjects = englishHome.indexOf(">View the Kirkeristen project<");
const englishContactCta = englishHome.indexOf(">Contact us<");
if (englishProjects < 0 || englishContactCta < 0 || englishContactCta > englishProjects) {
  fail("English home actions are in the wrong order");
}
if (/brand-swap-current">(?:Drift|DRIFT)</.test(englishHome)) fail("English home shows Drift as the current label");
if (!englishHome.includes('hreflang="en" href="https://operiq.no/en/"')) fail("English home hreflang is wrong");
if (!englishHome.includes("Org. no. 927 212 056")) fail("English home is missing Org. no.");
if (!englishHome.includes("Karl Johans gate 11, 0154 Oslo")) fail("English home is missing the business address");
if (!englishHome.includes("Delivering throughout Norway")) fail("English home is missing nationwide delivery");
if (!englishHome.includes("Karl Johans gate 11, Oslo. Delivering throughout Norway.")) {
  fail("English home JSON-LD description is missing the business address sentence");
}
if (/Langelandveien|Lierskogen|Forretningsadresse|Postadresse/.test(englishHome)) {
  fail("English home shows the postal address or Norwegian address labels");
}
if (/Nkom/i.test(englishHome)) fail("English home must not mention Nkom");
if (/\/img\/preview\/sebastian/.test(englishHome)) fail("English home still shows the portrait");
if (englishHome.includes('name="direction"') || englishHome.includes('class="pv-form"')) fail("English home should not include the contact form");
if (!englishHome.includes("Operiq AS · Org. no. 927 212 056")) fail("English home is missing the org line under the choices");
if (!englishHome.includes(">Privacy<")) fail("English home is missing the privacy line");
if (!englishHome.includes('class="menu-links"')) fail("English home is missing the page menu");
if (englishHome.includes('class="menu-logo"')) fail("English home shows a second logo beside the centre mark");
if (!englishHome.includes('<header class="site-header site-header-home">')) fail("English home is missing the sticky homepage header");
if (englishHome.includes("site-header-sub")) fail("English home uses the inner-page header variant");
if (!englishHome.includes('class="lang-switch"')) fail("English home is missing the language switch");
for (const [name, html] of [
  ["Drift", norwegianProperty],
  ["Secure", norwegianSecure],
  ["Property", englishProperty],
  ["English secure", englishSecure],
]) {
  if (!html.includes('class="pv-form"') || html.includes('name="direction"')) fail(`${name} form should drop the service choice`);
}
if (!englishSecure.includes("<title>Surveillance system design and delivery – Operiq</title>")) {
  fail("English secure page title changed");
}
if (!englishSecure.includes('property="og:title" content="Surveillance system design and delivery – Operiq"')) {
  fail("English secure page Open Graph title changed");
}
if (!englishSecure.includes("<h1>Surveillance system design and installation</h1>")) {
  fail("English secure page is missing the hero line");
}
if (!englishSecure.includes("During the site survey, we clarify which areas need coverage and what detail the footage must capture. You receive a camera layout and our recommendations for network infrastructure and storage.")) {
  fail("English secure page is missing the survey paragraph");
}
if (!englishSecure.includes(">Contact us<")) fail("English secure page is missing the contact button");
if (!englishSecure.includes('href="/en/contact/"')) {
  fail("English secure page tender link is wrong");
}
if (!englishSecure.includes('href="#projects"')) fail("English secure page project link does not go to the references");
const englishKirk = [
  "<p>Operiq designed and installed the surveillance system and laid the fibre network at Kirkeristen. We remain responsible for the technical operation of the camera system and for developing the site’s digital infrastructure.</p>",
  "<p>Kirkeristen is a listed property in central Oslo. The owners plan to restore it in stages, with space for restaurants, shops and other tenants.</p>",
  "<p>The long cable runs and the need for a scalable network made fibre the natural choice. The same infrastructure can support additional services, including access control and Wi-Fi, with separate VLANs for tenants and building systems. As the property develops, the owner can expand the network and introduce new services while building on the original investment.</p>",
];
let englishKirkAt = -1;
for (const paragraph of englishKirk) {
  const at = englishSecure.indexOf(paragraph);
  if (at < 0 || at < englishKirkAt) fail("English Kirkeristen paragraphs are missing or out of order");
  englishKirkAt = at;
}
if (englishSecure.includes("Fauna Eiendom") || englishSecure.includes("Andenæs")) {
  fail("English secure page still names the former Kirkeristen developers");
}
if (englishSecure.includes("additional services as tenants move in")) {
  fail("English secure page still says the fibre network can support additional services");
}
if (/installed (a |the )?(wi-fi|wifi|wireless)|wireless network/i.test(englishSecure)) {
  fail("English secure page states Wi-Fi as delivered");
}
if (englishSecure.includes("Digitally edited")) fail("English secure page still says the photograph was digitally edited");
if (englishSecure.includes("Cropped and colour tones adjusted.")) fail("English secure page still says the Hegdehaugsveien photograph was cropped or colour-adjusted");
if (/Jan-Tore|Wikimedia|commons\.wikimedia|CC BY-SA/i.test(englishSecure)) fail("English secure page still credits a third-party Hegdehaugsveien photograph");
if (!englishSecure.includes("Evening photograph of Hegdehaugsveien 36, the yellow and grey building with lit shops on the ground floor.")) {
  fail("English secure page is missing the Hegdehaugsveien photograph description");
}
{
  const marks = (html) => (html.match(/© Operiq AS|&#169; Operiq AS|&copy; Operiq AS/g) || []).length;
  const kirk = englishSecure.match(/<article[^>]*id="kirkeristen"[\s\S]*?<\/article>/)?.[0] ?? "";
  const hegde = englishSecure.match(/<article[^>]*id="hegdehaugsveien"[\s\S]*?<\/article>/)?.[0] ?? "";
  if (marks(kirk) !== 2) fail("English secure page should mark both Kirkeristen photographs");
  if (marks(hegde) !== 1) fail("English secure page should mark the Hegdehaugsveien photograph once");
  if (hegde.includes("<figcaption")) fail("English Hegdehaugsveien photograph still has a caption");
}
if (/© Operiq AS|&#169; Operiq AS|&copy; Operiq AS/.test(englishProperty)) fail("English property page stamps a photograph that is not Operiq's");
if (!englishSecure.includes("Hegdehaugsveien 36 is a residential building with commercial premises at street level in central Oslo.")) {
  fail("English secure page is missing the Hegdehaugsveien opening");
}
if (!englishSecure.includes("The new system covers the rear courtyards, other outdoor areas, the car park and indoor communal areas.")) {
  fail("English secure page is missing the Hegdehaugsveien outdoor coverage");
}
if (englishSecure.includes("housing cooperative")) fail("English secure page still calls Hegdehaugsveien a housing cooperative");
if (!englishSecure.includes('id="hegdehaugsveien"')) fail("English secure page is missing the Hegdehaugsveien anchor");
if (!englishSecure.includes("Operiq can manage and maintain your system after handover. The agreement sets out which components we check, how often we check them and how we respond to faults.")) {
  fail("English secure page is missing the service paragraph");
}
if (/24\/7|round-the-clock|response time/i.test(englishSecure)) {
  fail("English secure page promises a response time or round-the-clock cover");
}
if (!englishSecure.includes("Operiq designs, installs and upgrades surveillance systems for businesses and public sector organisations. Whether the project covers a single building or an entire property portfolio, we are free to select equipment and software from different manufacturers to meet your requirements. We can also manage and maintain the system after handover.")) {
  fail("English secure page is missing the new introduction");
}
if (!englishSecure.includes("Operiq replaced the existing surveillance system, extended its coverage and continues to maintain it.")) {
  fail("English secure page is missing the Hegdehaugsveien sentence");
}
if (!englishSecure.includes("continues to maintain it.")) {
  fail("English secure page is missing the Hegdehaugsveien maintenance sentence");
}
if (!englishSecure.includes("One project manager oversees the work from the initial survey to handover.")) {
  fail("English secure page is missing the installation paragraph");
}
if (!englishSecure.includes("For organisations with multiple sites, we can develop a common standard and phase the rollout.")) {
  fail("English secure page is missing the multi-site upgrade sentence");
}
const englishUpgradeLink = englishSecure.match(/<a class="pv-textlink" href="\/en\/existing-systems\/"[^>]*>See what you can keep and where an upgrade makes sense<\/a>/g) || [];
if (englishUpgradeLink.length !== 1) fail("English secure page should have one upgrade text link");
{
  const paragraph = englishSecure.indexOf("For organisations with multiple sites, we can develop a common standard and phase the rollout.");
  const link = englishSecure.indexOf("See what you can keep and where an upgrade makes sense");
  const next = englishSecure.indexOf(">Operation and maintenance<");
  if (paragraph < 0 || link < paragraph || next < link) fail("English upgrade link is not directly after the upgrade paragraph");
}
if (englishSecure.includes("For organisations with multiple sites, one agreement can cover all locations.")) {
  fail("English secure page still has the multi-site sentence on the service card");
}
if (!englishSecure.includes("Operation and maintenance")) fail("English secure page is missing the service card");
if (englishSecure.includes('name="direction"') || englishSecure.includes("This concerns")) fail("English secure form still asks for a service");
if (englishSecure.includes("Camera network. Illustration.")) fail("English secure page still shows the illustration strip");
if (norwegianSecure.includes("Kameranett. Illustrasjon.")) fail("Secure page still shows the illustration strip");
const secureOrder = ["pv-hero", "pv-svc", "pv-refs", "pv-cred", "pv-sectors", "pv-contact"];
let secureAt = -1;
for (const marker of secureOrder) {
  const at = norwegianSecure.indexOf(marker);
  if (at < 0 || at < secureAt) fail("Secure page sections are out of order");
  secureAt = at;
}
if (!norwegianSecure.includes(">Kontakt oss<")) fail("Secure page is missing the contact button");
if (!norwegianSecure.includes('href="/kontakt/"')) {
  fail("Secure page tender link is wrong");
}
const norwegianKirk = [
  "<p>Operiq prosjekterte og installerte kamerasystemet og etablerte fibernettet på Kirkeristen. Vi har ansvar for den tekniske driften av kamerasystemet og for å videreutvikle eiendommens digitale infrastruktur.</p>",
  "<p>Kirkeristen er et fredet anlegg i Oslo sentrum. Gårdeierne planlegger en trinnvis rehabilitering med restauranter, utsalgssteder og lokaler for andre leietakere.</p>",
  "<p>De lange kabelstrekkene og gårdeierens behov for en skalerbar digital infrastruktur gjorde fiber til et naturlig valg. Fibernettet kan også benyttes til blant annet adgangskontroll og trådløst nett, med separate VLAN for leietakere og tekniske systemer. Gårdeieren kan dermed utvide infrastrukturen i takt med eiendommens utvikling og bygge videre på investeringen som allerede er gjort.</p>",
];
let norwegianKirkAt = -1;
for (const paragraph of norwegianKirk) {
  const at = norwegianSecure.indexOf(paragraph);
  if (at < 0 || at < norwegianKirkAt) fail("Kirkeristen paragraphs are missing or out of order");
  norwegianKirkAt = at;
}
if (norwegianSecure.includes("Fauna Eiendom") || norwegianSecure.includes("Andenæs")) {
  fail("Secure page still names the former Kirkeristen developers");
}
if (norwegianSecure.includes("nye tjenester")) {
  fail("Secure page still says the fibre network can be used for new services");
}
if (/installerte[^.]{0,120}trådløs|etablerte[^.]{0,80}trådløs/i.test(norwegianSecure)) {
  fail("Secure page states a wireless network as delivered");
}
for (const [name, html] of [
  ["Secure", norwegianSecure],
  ["English secure", englishSecure],
]) {
  const article = html.match(/<article[^>]*id="kirkeristen"[\s\S]*?<\/article>/)?.[0] ?? "";
  const text = article.replace(/<[^>]+>/g, " ");
  if (/\b\d[\d\s.,]*\s*(m|meter|metre|meters|metres)\b/i.test(text)) fail(`${name} states a fibre length at Kirkeristen`);
}
if (norwegianSecure.includes("Digitalt bearbeidet")) fail("Secure page still says the photograph was digitally edited");
if (norwegianSecure.includes("Beskåret og fargetoner justert.")) fail("Secure page still says the Hegdehaugsveien photograph was cropped or colour-adjusted");
if (/Jan-Tore|Wikimedia|commons\.wikimedia|CC BY-SA/i.test(norwegianSecure)) fail("Secure page still credits a third-party Hegdehaugsveien photograph");
if (!norwegianSecure.includes("Kveldsfotografi av Hegdehaugsveien 36, det gule og grå bygget med opplyste butikker på gateplan.")) {
  fail("Secure page is missing the Hegdehaugsveien photograph description");
}
{
  const marks = (html) => (html.match(/© Operiq AS|&#169; Operiq AS|&copy; Operiq AS/g) || []).length;
  const kirk = norwegianSecure.match(/<article[^>]*id="kirkeristen"[\s\S]*?<\/article>/)?.[0] ?? "";
  const hegde = norwegianSecure.match(/<article[^>]*id="hegdehaugsveien"[\s\S]*?<\/article>/)?.[0] ?? "";
  if (marks(kirk) !== 2) fail("Secure page should mark both Kirkeristen photographs");
  if (marks(hegde) !== 1) fail("Secure page should mark the Hegdehaugsveien photograph once");
  if (hegde.includes("<figcaption")) fail("Hegdehaugsveien photograph still has a caption");
}
if (/© Operiq AS|&#169; Operiq AS|&copy; Operiq AS/.test(norwegianProperty)) fail("Property page stamps a photograph that is not Operiq's");
if (/© Operiq AS|&#169; Operiq AS|&copy; Operiq AS/.test(about)) fail("About page stamps the portrait");
if (!norwegianSecure.includes("Hegdehaugsveien 36 er et boligsameie med næringslokaler på gateplan i Oslo sentrum.")) {
  fail("Secure page is missing the Hegdehaugsveien opening");
}
if (!norwegianSecure.includes("Det nye systemet dekker bakgårder og andre utearealer, parkeringshuset og innvendige fellesarealer.")) {
  fail("Secure page is missing the Hegdehaugsveien outdoor coverage");
}
if (norwegianSecure.includes("borettslag")) fail("Secure page still calls Hegdehaugsveien a borettslag");
if (!norwegianSecure.includes('id="hegdehaugsveien"')) fail("Secure page is missing the Hegdehaugsveien anchor");
if (!norwegianSecure.includes("Etter overlevering kan Operiq ta ansvar for teknisk drift og vedlikehold. Avtalen beskriver hvilke deler av systemet som kontrolleres, hvor ofte og hvordan feil følges opp.")) {
  fail("Secure page is missing the service paragraph");
}
if (/24\/7|døgnet rundt|responstid/i.test(norwegianSecure)) {
  fail("Secure page promises a response time or round-the-clock cover");
}
if (!norwegianSecure.includes("Operiq prosjekterer, installerer og oppgraderer kamerasystemer for private og offentlige virksomheter. Enten prosjektet omfatter ett bygg eller en hel eiendomsportefølje, står vi fritt til å velge utstyr og programvare fra ulike produsenter ut fra prosjektets krav. Vi kan også ta ansvar for teknisk drift og vedlikehold.")) {
  fail("Secure page is missing the new introduction");
}
if (!norwegianSecure.includes("Dere får en kameraplan som viser hvor kameraene bør stå, og våre anbefalinger for nettverk og lagring.")) {
  fail("Secure page is missing the camera-plan sentence");
}
if (!norwegianSecure.includes("Operiq erstattet det gamle kamerasystemet, utvidet dekningen og har i dag ansvar for løpende vedlikehold.")) {
  fail("Secure page is missing the Hegdehaugsveien sentence");
}
if (!norwegianSecure.includes("har i dag ansvar for løpende vedlikehold.")) {
  fail("Secure page is missing the Hegdehaugsveien maintenance sentence");
}
if (!norwegianSecure.includes("Dere har én prosjektleder med ansvar for gjennomføringen fra befaring til overlevering.")) {
  fail("Secure page is missing the installation paragraph");
}
if (!norwegianSecure.includes("For virksomheter med flere lokasjoner kan vi utarbeide en felles standard og planlegge gjennomføringen i etapper.")) {
  fail("Secure page is missing the multi-site upgrade sentence");
}
const norwegianUpgradeLink = norwegianSecure.match(/<a class="pv-textlink" href="\/eksisterende-kameraanlegg\/"[^>]*>Se hva dere kan beholde, og hva som bør oppgraderes<\/a>/g) || [];
if (norwegianUpgradeLink.length !== 1) fail("Secure page should have one upgrade text link");
{
  const paragraph = norwegianSecure.indexOf("For virksomheter med flere lokasjoner kan vi utarbeide en felles standard og planlegge gjennomføringen i etapper.");
  const link = norwegianSecure.indexOf("Se hva dere kan beholde, og hva som bør oppgraderes");
  const next = norwegianSecure.indexOf(">Drift og vedlikehold<");
  if (paragraph < 0 || link < paragraph || next < link) fail("Norwegian upgrade link is not directly after the upgrade paragraph");
}
if (norwegianSecure.includes("For virksomheter med flere lokasjoner kan oppfølgingen samles i én avtale.")) {
  fail("Secure page still has the multi-site sentence on the service card");
}
if (!norwegianSecure.includes("Drift og vedlikehold")) fail("Secure page is missing the service card");
if (norwegianSecure.includes('name="direction"') || norwegianSecure.includes("Dette gjelder")) fail("Secure form still asks for a service");
if (norwegianProperty.includes('name="direction"') || norwegianProperty.includes("Dette gjelder")) fail("Drift form still asks for a service");
if (!norwegianProperty.includes("Teknisk drift og prosjektoppfølging for næringseiendom")) fail("Drift page is missing the heading");
if (norwegianProperty.includes("Referanse – tekst kommer etter godkjenning") || norwegianProperty.includes('class="pv-refs"')) {
  fail("Drift page still shows the empty reference section");
}
if (!englishProperty.includes("Operiq Property")) fail("English property page is missing the name");
if (!englishProperty.includes("<title>Technical operations and project coordination for commercial property – Operiq Property</title>")) {
  fail("English property page title changed");
}
if (!englishProperty.includes('property="og:title" content="Technical operations and project coordination for commercial property – Operiq Property"')) {
  fail("English property page Open Graph title changed");
}
const propertyH1 = englishProperty.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? "";
if (!propertyH1.includes("Building operations") || !propertyH1.includes("and project coordination")) {
  fail("English property page is missing the heading");
}
if (englishProperty.includes("Reference – text follows approval") || englishProperty.includes('class="pv-refs"')) {
  fail("English property page still shows the empty reference section");
}
function menuOrder(html, items, contactHref = "#kontakt") {
  const menu = html.match(/<nav class="menu-links"[\s\S]*?<\/nav>/)?.[0] ?? "";
  let at = -1;
  for (const item of items) {
    const next = menu.indexOf(`>${item}<`);
    if (next < 0 || next < at) return false;
    at = next;
  }
  return menu.includes(`href="${contactHref}"`);
}
if (!menuOrder(norwegianSecure, ["Kameraovervåking", "AI og automatisering", "Referanser", "Om oss", "Kontakt"])) fail("Secure menu order is wrong");
if (!menuOrder(norwegianProperty, ["Kameraovervåking", "AI og automatisering", "Referanser", "Om oss", "Kontakt"])) fail("Drift menu order is wrong");
if (!menuOrder(englishSecure, ["Surveillance systems", "AI and automation", "Projects", "About", "Contact"])) fail("English secure menu order is wrong");
if (!menuOrder(englishProperty, ["Surveillance systems", "AI and automation", "Projects", "About", "Contact"])) fail("English property menu order is wrong");
if (!menuOrder(home, ["Kameraovervåking", "AI og automatisering", "Referanser", "Om oss", "Kontakt"], "/kontakt/")) fail("Home menu order is wrong");
if (!menuOrder(englishHome, ["Surveillance systems", "AI and automation", "Projects", "About", "Contact"], "/en/contact/")) fail("English home menu order is wrong");
if (!norwegianSecure.includes('href="/secure/#referanser"') || !norwegianSecure.includes('id="referanser"') || !norwegianSecure.includes('id="projects"')) {
  fail("Secure page is missing the reference anchors");
}
if (!englishSecure.includes('href="/en/secure/#projects"') || !englishSecure.includes(">Selected projects<")) {
  fail("English secure page is missing the projects target");
}
if (!norwegianSecure.includes(">Referanseprosjekter<")) fail("Secure page is missing the reference heading");
if (!norwegianSecure.includes(">Send forespørsel<") || !englishSecure.includes(">Send enquiry<")) {
  fail("The contact button text is wrong");
}
if (!norwegianSecure.includes("Takk for henvendelsen. Vi har mottatt meldingen din.")) {
  fail("Secure page is missing the Norwegian confirmation");
}
if (!englishSecure.includes("Thank you for your enquiry. We have received your message.")) {
  fail("English secure page is missing the confirmation");
}
if (/brand-swap-current">(?:Drift|DRIFT)</.test(englishProperty) || /brand-swap-current">(?:Drift|DRIFT)</.test(englishSecure)) {
  fail("An English preview page shows Drift as the current label");
}
for (const [name, html] of [
  ["Home", home],
  ["Secure", norwegianSecure],
  ["Drift", norwegianProperty],
  ["English home", englishHome],
  ["English secure", englishSecure],
  ["English property", englishProperty],
]) {
  if (/Nkom/i.test(html)) fail(`${name} mentions Nkom`);
  // "tas i bruk" is the approved wording for services that may be taken into use later.
  if (/\b(ferdig|i bruk|planlagt)\b/i.test(html.replaceAll("tas i bruk", ""))) fail(`${name} uses a status word`);
  if (/\d+\s*kamera/i.test(html)) fail(`${name} states a camera count`);
  if (/\/img\/preview\/sebastian/.test(html)) fail(`${name} still shows the portrait`);
  if (name !== "Home" && name !== "English home" && !html.includes('href="/om-oss/"') && !html.includes('href="/en/about/"')) {
    fail(`${name} is missing the about link`);
  }
  if ((name === "Home" || name === "English home") && html.includes('href="#kontakt"')) {
    fail(`${name} still has a Kontakt menu item`);
  }
  if (!html.includes('class="lang-switch"')) fail(`${name} is missing the language switch`);
}
const englishAbout = await readFile(path.join(dist, "en", "about", "index.html"), "utf8");
if (!about.includes("Om Operiq")) fail("About page is missing the heading");
if (!about.includes("Operiq er en norsk, uavhengig systemintegrator. Vi prosjekterer kamerasystemer og digital infrastruktur og utvikler AI-løsninger for administrative og operative arbeidsprosesser. Felles for oppdragene er at vi tar utgangspunkt i hvordan løsningen skal brukes, hvem som skal ha ansvar for den, og hva den vil koste å drifte.")) {
  fail("About page is missing the opening paragraph");
}
if (!about.includes("Erfaring fra bygg, eiendom og teknisk drift preger måten vi arbeider på. I et kameraprosjekt planlegger vi nettverk, lagring og tilgang som deler av samme system. Når vi automatiserer en arbeidsprosess, avklarer vi hvor opplysningene kommer fra, hvem som kan bruke dem, og hvilke beslutninger en medarbeider skal ta.")) {
  fail("About page is missing the second paragraph");
}
if (!about.includes('href="/ai/"') || !about.includes(">AI og automatisering av arbeidsprosesser<")) {
  fail("About page is missing the AI link");
}
if (!about.includes(">Partnerskap innen kameraovervåking<")) fail("About page is missing the partnership heading");
const aboutForm = about.match(/<form class="pv-form"[\s\S]*?<\/form>/)?.[0] ?? "";
if (aboutForm.includes("Dette gjelder") || aboutForm.includes('name="direction"')) fail("About form still asks which service the enquiry concerns");
if (!aboutForm.includes('name="name"') || !aboutForm.includes('name="company"') || !aboutForm.includes('name="email"') || !aboutForm.includes('name="message"')) {
  fail("About form is missing one of the four fields");
}
if (!about.includes(">Sebastian Godtfredsen<")) fail("About page is missing the name");
if (!about.includes(">Daglig leder<")) fail("About page is missing the role");
if (!about.includes(">Milestone XProtect Certified Design Engineer (XCDE)<")) {
  fail("About page is missing the XCDE line");
}
if (about.includes("Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).")) {
  fail("About page still repeats the name in the certification sentence");
}
if (/Selskapet ledes av|Kunden eier anlegget|personlig sertifisering/.test(about)) fail("About page still has the old body lines");
if (/gründer|Founder/i.test(about)) fail("About page still says gründer or Founder");
if ((about.match(/\/img\/sebastian\.jpg/g) || []).length !== 1) fail("About page must show the small portrait once");
if (/srcset="[^"]*sebastian[^"]*\d+w/.test(about) || /\/img\/preview\/sebastian/.test(about)) {
  fail("About page must not offer a larger portrait");
}
if (!about.includes('alt="Sebastian Godtfredsen"')) fail("About portrait alt text is missing");
if (!about.includes('draggable="false"')) fail("About portrait can be dragged");
if (!about.includes("Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.")) {
  fail("About page is missing the partner line");
}
if (/partner for Milestone|Milestone XProtect partner/i.test(about)) fail("About page claims a Milestone partnership");
if (/drifts - og/.test(about)) fail("About page has a spaced hyphen in drifts- og");
if (about.includes("Bestill befaring")) fail("About page still has a survey button");
if (!englishAbout.includes("About Operiq")) fail("English about page is missing the heading");
if (!englishAbout.includes("Operiq is an independent Norwegian systems integrator. We design surveillance systems and digital infrastructure, and develop AI solutions for administrative and operational work. On every project, we look at how people will use the system, who will be responsible for it and what it will cost to run.")) {
  fail("English about page is missing the opening paragraph");
}
if (!englishAbout.includes("Our approach draws on practical experience in construction, property and facilities management. On a surveillance project, we design the network, storage and access arrangements together. When automating a workflow, we establish where the information comes from, who may use it and which decisions belong with a member of staff.")) {
  fail("English about page is missing the second paragraph");
}
if (!englishAbout.includes('href="/en/ai/"') || !englishAbout.includes(">AI and workflow automation<")) {
  fail("English about page is missing the AI link");
}
if (!englishAbout.includes(">Surveillance technology partnerships<")) fail("English about page is missing the partnership heading");
if (!englishAbout.includes(">Operiq Property: building operations and project coordination<")) {
  fail("English about page property link text changed");
}
const englishAboutForm = englishAbout.match(/<form class="pv-form"[\s\S]*?<\/form>/)?.[0] ?? "";
if (englishAboutForm.includes("This concerns") || englishAboutForm.includes('name="direction"')) fail("English about form still asks which service the enquiry concerns");
if (!englishAboutForm.includes('name="name"') || !englishAboutForm.includes('name="company"') || !englishAboutForm.includes('name="email"') || !englishAboutForm.includes('name="message"')) {
  fail("English about form is missing one of the four fields");
}
if (!englishAbout.includes(">Sebastian Godtfredsen<")) fail("English about page is missing the name");
if (!englishAbout.includes(">Managing Director<")) fail("English about page is missing the role");
if (!englishAbout.includes(">Milestone XProtect Certified Design Engineer (XCDE)<")) {
  fail("English about page is missing the XCDE line");
}
if (englishAbout.includes("Managing Director Sebastian Godtfredsen is a Milestone XProtect Certified Design Engineer (XCDE).")) {
  fail("English about page still repeats the name in the certification sentence");
}
if (/\bCEO\b/.test(englishAbout)) fail("English about page says CEO");
if (/The company is led by|The customer owns the system|a personal certification/.test(englishAbout)) {
  fail("English about page still has the old body lines");
}
if (/gründer|Founder/i.test(englishAbout)) fail("English about page still says gründer or Founder");
if ((englishAbout.match(/\/img\/sebastian\.jpg/g) || []).length !== 1) fail("English about page must show the small portrait once");
if (/© Operiq AS|&#169; Operiq AS|&copy; Operiq AS/.test(englishAbout)) fail("English about page stamps the portrait");
if (/\/img\/sebastian/.test(home) || /\/img\/sebastian/.test(englishHome) || /\/img\/sebastian/.test(norwegianSecure) || /\/img\/sebastian/.test(englishProperty)) {
  fail("The portrait appears outside Om oss");
}
if (!englishAbout.includes('class="pv-form"') || englishAbout.includes('name="direction"')) fail("English about page form should drop the service choice");
if (!englishAbout.includes("Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner.")) {
  fail("English about page is missing the partner line");
}
if (/Milestone XProtect partner/i.test(englishAbout)) fail("English about page claims a Milestone partnership");
if (norwegianSecure.includes("Vi leverer også IT-infrastruktur for bedrifter:")) {
  fail("Secure page still has the IT paragraph");
}
if (englishSecure.includes("We also deliver IT infrastructure for businesses:")) {
  fail("English secure page still has the IT paragraph");
}
if (!norwegianSecure.includes("Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.")) {
  fail("Secure page is missing the partner line");
}
if (!englishSecure.includes("Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner.")) {
  fail("English secure page is missing the partner line");
}
if (!norwegianSecure.includes(">Se referanseprosjekter<")) fail("Secure page is missing the project button");
if (!norwegianSecure.includes("<h2>Kontakt Operiq</h2>")) {
  fail("Secure page is missing the contact heading");
}
if (!norwegianSecure.includes("Fortell oss hvor prosjektet skal gjennomføres og hva dere trenger hjelp til.")) {
  fail("Secure page contact helper text changed");
}
if (!norwegianSecure.includes("Kameraovervåking og digital infrastruktur") || !norwegianSecure.includes("Oppdragsgiver: Fauna Kirkeristen AS")) {
  fail("Kirkeristen is missing the subtitle or the client line");
}
if (norwegianSecure.indexOf('id="kirkeristen"') > norwegianSecure.indexOf('id="hegdehaugsveien"')) {
  fail("Kirkeristen should be the first reference");
}
if (!norwegianSecure.includes('href="mailto:post@operiq.no"')) fail("Secure page is missing the enquiry mailto");
if (norwegianSecure.includes('class="pv-mail"') || norwegianSecure.includes('class="pv-address"')) {
  fail("Secure page still repeats contact details under the form");
}
if ((norwegianSecure.match(/Karl Johans gate 11, 0154 Oslo/g) || []).length !== 1) {
  fail("Secure page should keep the street address once, in the footer");
}
if (/Bestill befaring/i.test(norwegianSecure)) fail("Secure page still has a survey button");
if (!englishSecure.includes(">View selected projects<")) fail("English secure page is missing the project button");
const englishCentres = await readFile(path.join(dist, "en", "commercial-buildings", "index.html"), "utf8");
if (!englishCentres.includes('href="/en/secure/#kirkeristen"') || !englishCentres.includes("View the Kirkeristen project")) {
  fail("English commercial page does not link to the Kirkeristen project");
}
if (!englishCentres.includes(">Discuss a project<")) fail("English commercial page is missing the project button");
if (!englishCentres.includes("For multi-tenant properties, we also agree who needs access to recordings and when installation work can take place in each part of the building.")) {
  fail("English commercial page is missing the tenant paragraph");
}
const englishExisting = await readFile(path.join(dist, "en", "existing-systems", "index.html"), "utf8");
if (!englishExisting.includes('href="/en/secure/#hegdehaugsveien"') || !englishExisting.includes("See how we replaced and expanded the system at Hegdehaugsveien 36")) {
  fail("English existing-systems page does not link to Hegdehaugsveien 36");
}
if (englishExisting.includes("See how we upgraded the system at Hegdehaugsveien 36")) {
  fail("English existing-systems page still says the system was upgraded");
}
if ((englishExisting.match(/<a class="pv-textlink" href="\/en\/secure\/#hegdehaugsveien">/g) || []).length !== 1) {
  fail("English Hegdehaugsveien link is not one continuous anchor");
}
if (!englishSecure.includes("<h2>Contact Operiq</h2>")) {
  fail("English secure page is missing the contact heading");
}
if (!englishSecure.includes("Tell us about your site and how we can help.")) {
  fail("English secure page contact helper text changed");
}
if (englishSecure.includes('class="pv-mail"') || englishSecure.includes('class="pv-address"')) {
  fail("English secure page still repeats contact details under the form");
}
if ((englishSecure.match(/Karl Johans gate 11, 0154 Oslo/g) || []).length !== 1) {
  fail("English secure page should keep the street address once, in the footer");
}
if (!englishSecure.includes("Surveillance and digital infrastructure") || !englishSecure.includes("Client: Fauna Kirkeristen AS")) {
  fail("English Kirkeristen is missing the subtitle or the client line");
}
if (englishSecure.includes("Surveillance systems and digital infrastructure")) {
  fail("English Kirkeristen still uses the old subtitle");
}
if (/\/img\/preview\/sebastian/.test(englishProperty)) fail("English property page still shows the portrait");
if (englishProperty.includes("day-to-day")) fail("English property page can still break day-to-day");

const nbSecureMeta =
  "Kameraovervåking for private og offentlige virksomheter. Operiq prosjekterer nye systemer, oppgraderer eksisterende og tilbyr drift og vedlikehold.";
const enSecureMeta =
  "Surveillance systems for businesses and public sector organisations. Operiq designs new systems, upgrades existing ones and offers ongoing maintenance.";
function metaDescription(html) {
  return html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
}
if (metaDescription(norwegianSecure) !== nbSecureMeta) {
  fail(`Norwegian secure meta description is ${metaDescription(norwegianSecure).length} characters`);
}
if (metaDescription(englishSecure) !== enSecureMeta) {
  fail(`English secure meta description is ${metaDescription(englishSecure).length} characters`);
}
if (nbSecureMeta.length !== 147) fail(`Norwegian secure meta length is ${nbSecureMeta.length}`);
if (enSecureMeta.length !== 151) fail(`English secure meta length is ${enSecureMeta.length}`);

function expectSecureHero(name, html) {
  if (!html.includes('class="pv-hero-media"') || !html.includes('fetchpriority="high"') || !html.includes('loading="eager"') || !html.includes('decoding="async"')) {
    fail(`${name} hero image is missing priority attributes`);
  }
  if (!html.includes('width="2400"') || !html.includes('height="1350"')) fail(`${name} hero image is missing dimensions`);
  if (!html.includes('sizes="100vw"') || !html.includes("/img/preview/fasade-secure-480.webp 480w") || !html.includes("/img/preview/fasade-secure-2400.webp 2400w")) {
    fail(`${name} hero image is missing the mobile srcset`);
  }
  if (!html.includes("imagesrcset=") || !html.includes('imagesizes="100vw"')) fail(`${name} hero preload does not match the srcset`);
  if (html.includes('href="/img/preview/fasade-secure.webp"')) fail(`${name} still preloads the unsized hero file`);
}
expectSecureHero("Secure", norwegianSecure);
expectSecureHero("English secure", englishSecure);

function serviceNode(html) {
  try {
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
    const data = JSON.parse(ld);
    return data["@graph"]?.find((node) => node["@type"] === "Service");
  } catch {
    return undefined;
  }
}
const warehousePage = await readFile(path.join(dist, "lager-og-logistikk", "index.html"), "utf8");
const portfolioPage = await readFile(path.join(dist, "eiendomsportefoljer", "index.html"), "utf8");
const englishRetail = await readFile(path.join(dist, "en", "retail-chains", "index.html"), "utf8");
const englishWarehouse = await readFile(path.join(dist, "en", "warehouse-logistics", "index.html"), "utf8");
const englishPortfolio = await readFile(path.join(dist, "en", "portfolios", "index.html"), "utf8");
if (!englishRetail.includes("A common technical standard across your retail network, with camera placement tailored to each store. A dedicated project manager coordinates the rollout with your team, taking opening hours and local operating requirements into account.")) {
  fail("English retail page is missing the rollout sentence");
}
if (englishRetail.includes("Installation can be phased to suit the chain.")) {
  fail("English retail page still has the old phasing sentence");
}
if (!butikk.includes("Én teknisk standard for hele kjeden, med kameraplassering tilpasset den enkelte butikk. En fast prosjektleder koordinerer utrullingen og planlegger arbeidet sammen med dere, med hensyn til åpningstider og lokal drift.")) {
  fail("Retail page is missing the rollout sentence");
}
if (butikk.includes("Arbeidet kan deles inn i etapper.")) {
  fail("Retail page still has the old phasing sentence");
}
if (!englishWarehouse.includes("At the gate, you may need to track vehicle movements. At the loading bay, the footage may need to show the details of a delivery. When choosing camera positions and lenses")) {
  fail("English warehouse page is missing the revised opening");
}
if (!englishPortfolio.includes(">Upgrade<") || !englishPortfolio.includes("Systems where specific improvements would extend coverage or increase storage capacity.")) {
  fail("English portfolio page is missing the upgrade line");
}
if (!englishExisting.includes("What can you keep, and what should you replace?") || !englishExisting.includes("Our recommendations explain which upgrades to prioritise and which investments can wait.")) {
  fail("English existing-systems page is missing the revised recommendation");
}
for (const [html, name] of [
  [home, "Kameraovervåking for virksomheter"],
  [norwegianSecure, "Kameraovervåking for virksomheter"],
  [building, "Kameraovervåking for kjøpesentre og næringsbygg"],
  [butikk, "Kameraovervåking for butikkjeder"],
  [existing, "Oppgradering av eksisterende kamerasystemer"],
  [warehousePage, "Kameraovervåking for lager og logistikk"],
  [portfolioPage, "Kameraovervåking på tvers av eiendommer"],
  [norwegianProperty, "Teknisk drift og prosjektoppfølging for næringseiendom"],
  [englishHome, "Surveillance systems"],
  [englishSecure, "Surveillance system design and installation"],
  [englishCentres, "Surveillance systems for shopping centres and commercial properties"],
  [englishRetail, "Surveillance systems for retail chains"],
  [englishExisting, "Upgrading an existing surveillance system"],
  [englishWarehouse, "Surveillance systems for warehouses and logistics facilities"],
  [englishPortfolio, "Surveillance across your property portfolio"],
  [englishProperty, "Building operations and project coordination"],
]) {
  const node = serviceNode(html);
  if (node?.name !== name) fail(`Service name is "${node?.name ?? ""}", expected "${name}"`);
}

const norwegianAi = await readFile(path.join(dist, "ai", "index.html"), "utf8");
const englishAi = await readFile(path.join(dist, "en", "ai", "index.html"), "utf8");
if (!norwegianAi.includes("<title>AI og automatisering av arbeidsprosesser | Operiq</title>")) fail("AI page title is wrong");
if (!norwegianAi.includes('content="Operiq kartlegger arbeidsprosesser, utvikler AI-agenter og kobler løsningen til systemene dere bruker. Vi bistår med testing, opplæring og videre drift."')) {
  fail("AI page meta description is wrong");
}
if (!norwegianAi.includes(">Operiq AI<") || !norwegianAi.includes("<h1>AI og automatisering av arbeidsprosesser</h1>")) {
  fail("AI page is missing the service label or heading");
}
if (!norwegianAi.includes("Operiq hjelper virksomheter med å automatisere arbeidet mellom e-post, dokumenter og fagsystemer. Vi tar utgangspunkt i én konkret oppgave, vurderer hva dere kan spare av tid og arbeid, og avklarer hva ansatte fortsatt skal kontrollere.")) {
  fail("AI page is missing the introduction");
}
if (!norwegianAi.includes('href="#kontakt"') || !norwegianAi.includes(">Snakk med oss om en arbeidsprosess<")) fail("AI page is missing the contact button");
if (!norwegianAi.includes('href="#eksempler"') || !norwegianAi.includes(">Se eksempler<") || !norwegianAi.includes('id="eksempler"')) {
  fail("AI page is missing the examples link");
}
for (const snippet of [
  "Hvilken oppgave tar mer tid enn den burde?",
  "Kontrollere fakturaer mot avtaler",
  "En løsning kan hente frem riktig avtale, sammenligne pris og vilkår med fakturaen og markere avvik. Den som godkjenner fakturaen, får se både avviket og grunnlaget for vurderingen.",
  "Følge opp henvendelser og frister",
  "En AI-agent kan sortere innkommende e-post, hente opplysninger fra en sak og klargjøre et svar. Dere bestemmer hva som må godkjennes før noe sendes, og hvem som følger opp fristen.",
  "Finne svar i egen dokumentasjon",
  "En intern kunnskapsassistent kan finne frem til riktig rutine, avtale eller teknisk dokument og vise hvilken kilde svaret bygger på. Tilgangen avgrenses til det den enkelte ansatte har rett til å se.",
  "Sette sammen prosjekt- og driftsrapporter",
  "Når status ligger i møtereferater, oppgavelister og regneark, kan en løsning samle åpne saker, frister og avvik i et rapportutkast. Prosjektlederen vurderer hva som krever en beslutning.",
  "Fra én arbeidsprosess til en løsning i drift",
  "Kartlegging og kost/nytte",
  "Utvikling og utprøving",
  "Innføring og videre drift",
  "Under utvikling: åtte AI-agenter for eiendomsdrift",
  "Operiq utvikler en løsning med åtte spesialiserte AI-agenter for drift og administrasjon av en næringseiendom. Utviklingsarbeidet tar utgangspunkt i praktiske oppgaver i eiendomsdriften. Vi undersøker hvordan oppgavene kan fordeles mellom agentene, og hvor de ansvarlige medarbeiderne må kontrollere grunnlaget eller godkjenne neste steg.",
  "Hvilken arbeidsprosess vil dere forbedre?",
  "Beskriv gjerne én oppgave, hvilke systemer dere bruker, og hvor arbeidet stopper opp. Det gir oss et konkret utgangspunkt for en første samtale.",
  ">Send forespørsel<",
]) {
  if (!norwegianAi.includes(snippet)) fail(`AI page is missing: ${snippet}`);
}
if (!norwegianAi.includes('name="source"') || !norwegianAi.includes('value="Operiq AI"')) fail("AI form is missing the Operiq AI source");
if (!norwegianAi.includes('href="/en/ai/"')) fail("AI page language switch does not reach /en/ai/");
if (!norwegianAi.includes('hreflang="en" href="https://operiq.no/en/ai/"') || !norwegianAi.includes('hreflang="nb-NO" href="https://operiq.no/ai/"')) {
  fail("AI page hreflang pair is wrong");
}
if (!norwegianAi.includes('rel="canonical" href="https://operiq.no/ai/"') && !/<meta\b[^>]*\bname="robots"[^>]*\bnoindex\b/i.test(norwegianAi)) {
  fail("AI page is missing a production canonical");
}
if (/kirkeristen|hegdehaug|fauna|oslo sentrum/i.test(norwegianAi)) fail("AI page names a camera reference or location");
if (norwegianAi.includes("/brand/partners/")) fail("AI page shows partner badges");
if (!menuOrder(norwegianAi, ["Kameraovervåking", "AI og automatisering", "Referanser", "Om oss", "Kontakt"])) fail("AI menu order is wrong");
if ((norwegianAi.match(/class="pv-form"/g) || []).length !== 1) fail("AI page must show the shared form once");

if (!englishAi.includes("<title>AI implementation and workflow automation | Operiq</title>")) fail("English AI page title is wrong");
if (!englishAi.includes('content="Operiq helps organisations assess workflows, build AI agents and integrate them with existing systems, from initial testing and staff training to ongoing support."')) {
  fail("English AI page meta description is wrong");
}
if (!englishAi.includes(">Operiq AI<") || !englishAi.includes("<h1>AI and workflow automation</h1>")) {
  fail("English AI page is missing the service label or heading");
}
if (!englishAi.includes("Operiq helps organisations automate work that spans email, documents and business systems. We start with a task your team handles today, assess where automation could save time and agree which decisions need human judgement.")) {
  fail("English AI page is missing the introduction");
}
if (!englishAi.includes('href="#kontakt"') || !englishAi.includes(">Discuss a workflow<")) fail("English AI page is missing the contact button");
if (!englishAi.includes('href="#examples"') || !englishAi.includes(">Explore examples<") || !englishAi.includes('id="examples"')) {
  fail("English AI page is missing the examples link");
}
for (const snippet of [
  "Where does routine work take up too much time?",
  "Checking invoices against contracts",
  "Handling enquiries and tracking deadlines",
  "Finding answers in internal documents",
  "Preparing project and operations reports",
  "From an initial review to day-to-day use",
  "Review the workflow",
  "Build and test a first version",
  "Put the solution into operation",
  "In development: eight AI agents for property operations",
  "Operiq is developing a system of eight specialist AI agents for the operation and administration of a commercial property. The work starts with tasks that arise in day-to-day property operations. We are examining how to divide those tasks between agents and where staff need to check the evidence or approve the next step.",
  "Which workflow would you like to improve?",
  "Tell us about one task, the systems involved and where the work slows down. That gives us a useful starting point for a conversation.",
  ">Send enquiry<",
]) {
  if (!englishAi.includes(snippet)) fail(`English AI page is missing: ${snippet}`);
}
if (!englishAi.includes('name="source"') || !englishAi.includes('value="Operiq AI"')) fail("English AI form is missing the Operiq AI source");
if (!englishAi.includes('href="/ai/"')) fail("English AI page language switch does not reach /ai/");
if (/kirkeristen|hegdehaug|fauna|central oslo/i.test(englishAi)) fail("English AI page names a camera reference or location");
if (englishAi.includes("/brand/partners/")) fail("English AI page shows partner badges");
if (!menuOrder(englishAi, ["Surveillance systems", "AI and automation", "Projects", "About", "Contact"])) fail("English AI menu order is wrong");
if ((englishAi.match(/class="pv-form"/g) || []).length !== 1) fail("English AI page must show the shared form once");
if (serviceNode(norwegianAi)?.name !== "AI og automatisering av arbeidsprosesser") fail("AI Service name does not match the heading");
if (serviceNode(englishAi)?.name !== "AI and workflow automation") fail("English AI Service name does not match the heading");
if (serviceNode(norwegianAi)?.description !== "Operiq hjelper virksomheter med å automatisere arbeidet mellom e-post, dokumenter og fagsystemer. Vi tar utgangspunkt i én konkret oppgave, vurderer hva dere kan spare av tid og arbeid, og avklarer hva ansatte fortsatt skal kontrollere.") {
  fail("AI Service description does not match the introduction");
}

for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  if (rel.startsWith(`brand${path.sep}`)) continue;
  const aiPage = rel === path.join("ai", "index.html") || rel === path.join("en", "ai", "index.html");
  if (!aiPage && (/åtte AI-agenter|åtte spesialiserte AI-agenter|eight AI agents|eight specialist AI agents/i.test(html))) {
    fail(`${rel} mentions the AI development project outside the AI pages`);
  }
}

if (serviceNode(norwegianProperty)?.serviceType !== "Teknisk drift") fail("Drift Service is still typed as camera surveillance");
if (serviceNode(englishProperty)?.serviceType !== "Technical operations") fail("Property Service is still typed as surveillance");
if (!serviceNode(norwegianSecure)?.description?.startsWith("Operiq prosjekterer, installerer og oppgraderer kamerasystemer")) {
  fail("Secure Service description does not match the page");
}
if (serviceNode(building)?.description?.includes("Karl Johans gate 11")) {
  fail("Commercial Service description is still the generic site description");
}
function plainText(fragment) {
  return fragment.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
for (const [label, html] of [
  ["secure", norwegianSecure],
  ["naeringsbygg", building],
  ["butikk", butikk],
  ["eksisterende-kameraanlegg", existing],
]) {
  const node = serviceNode(html);
  const h1 = plainText(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "");
  const body = plainText(html.replace(/<script[\s\S]*?<\/script>/gi, ""));
  if (node?.name !== h1) fail(`${label} Service name does not match the visible H1`);
  if (!node?.description || !body.includes(node.description)) fail(`${label} Service description is not on the page`);
}
const englishPrivacy = await readFile(path.join(dist, "en", "privacy", "index.html"), "utf8");
if (!englishPrivacy.includes("Business address: Karl Johans gate 11, 0154 Oslo. Postal address: Langelandveien 9, 3420 Lierskogen.")) {
  fail("English privacy page is missing the business and postal addresses");
}
if (!englishPrivacy.includes("https://www.datatilsynet.no/en/")) {
  fail("English privacy page should link to the English Datatilsynet page");
}
if (!englishPrivacy.includes("Cloudflare Turnstile") || !englishPrivacy.includes("IP address") || !englishPrivacy.includes("a security check")) {
  fail("English privacy page is missing the Turnstile sentence");
}
if (englishPrivacy.includes("invisible")) fail("English privacy page still calls Turnstile invisible");
if (!englishPrivacy.includes("The email is sent with Resend.")) fail("English privacy page is missing the Resend sentence");
if (englishPrivacy.includes("Video surveillance or Property operations") || englishPrivacy.includes("This concerns")) fail("English privacy page still mentions the service choice");
if (!englishPrivacy.includes("The form sends your name, organisation, email address and message to post@operiq.no.")) fail("English privacy page is missing the shortened form sentence");
if (!englishPrivacy.includes("Last updated 3 December 2026.")) fail("English privacy page date was not updated");
if ((englishPrivacy.match(/class="pv-form"/g) || []).length !== 0) fail("English privacy page still has the sales form");
if (!englishPrivacy.includes('href="/en/contact/"')) fail("English privacy menu does not link to the contact page");
if (!englishPrivacy.includes("The site uses Cloudflare Web Analytics, which does not use cookies or store personal data about visitors.")) {
  fail("English privacy page is missing the Cloudflare Web Analytics sentence");
}
if (englishPrivacy.includes("no analytics tool")) fail("English privacy page still says the site has no analytics");
const englishContact = await readFile(path.join(dist, "en", "contact", "index.html"), "utf8");
if (!englishContact.includes("<h1>Contact Operiq</h1>")) fail("English contact headline is missing");
if (!englishContact.includes("Tell us about your project and what you would like to achieve. Use the form below or email ")) {
  fail("English contact page is missing the approved subtitle");
}
if (englishContact.includes("We can help you plan a new surveillance system, upgrade an existing one or manage its day-to-day operation.")) {
  fail("English contact page still has the old second sentence");
}
if (!englishContact.includes('>post@operiq.no</a><!--/email_off-->.')) fail("English contact page period is not outside the email link");
if (/tender|procurement documents/i.test(englishContact)) fail("English contact page still mentions a tender");
if ((englishContact.match(/class="pv-form"/g) || []).length !== 1) fail("English contact page must show the shared form once");
if (!englishContact.includes("<title>Contact Operiq</title>")) fail("English contact page title is wrong");
if ((englishContact.match(/<title>Contact Operiq<\/title>/g) || []).length !== 1) fail("English contact page title repeats Contact Operiq");
if (englishContact.includes("Contact Operiq –")) fail("English contact page title still adds a suffix");
if (!englishContact.includes('property="og:title" content="Contact Operiq"')) fail("English contact page og:title is wrong");
if (!englishContact.includes('name="twitter:title" content="Contact Operiq"')) fail("English contact page twitter:title is wrong");
if (englishContact.includes("This concerns") || englishContact.includes('name="direction"')) fail("English contact page still asks which service the enquiry concerns");
if (!englishContact.includes('href="mailto:post@operiq.no"')) fail("English contact page is missing the enquiry mailto");
if (!englishContact.includes("Karl Johans gate 11, 0154 Oslo")) fail("English contact page is missing the business address");
if (englishContact.includes('class="pv-mail"') || englishContact.includes('class="pv-address"')) fail("English contact page still repeats email and address under the form");
const englishContactVisible = englishContact.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
if (englishContactVisible.includes("+47 919 94 544") || englishContact.includes("tel:+4791994544")) {
  fail("English contact page still shows the phone number");
}
if (!englishContact.includes('class="cf-turnstile"') || !englishContact.includes('data-language="en"')) {
  fail("English contact page is missing the Turnstile widget");
}
if (!englishSign.includes('href="/en/contact/"')) fail("English camera notice menu does not link to the contact page");
if ((englishSign.match(/class="pv-form"/g) || []).length !== 0) fail("English camera notice still has the sales form");
for (const route of ["secure", "ai", "commercial-buildings", "warehouse-logistics", "portfolios", "existing-systems", "retail-chains", "about", "contact", "privacy", "camera-notice"]) {
  try {
    await readFile(path.join(dist, "en", route, "index.html"), "utf8");
  } catch {
    fail(`English page /en/${route} was not built`);
  }
}

async function fileExists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

function pageCandidates(pathname) {
  const decoded = decodeURIComponent(pathname);
  if (decoded === "/404" || decoded === "/404.html") return [path.join(dist, "404.html")];
  const trimmed = decoded === "/" ? "/" : decoded.replace(/\/+$/, "");
  if (trimmed === "/") return [path.join(dist, "index.html")];
  const rel = trimmed.replace(/^\//, "");
  return [path.join(dist, rel, "index.html"), path.join(dist, `${rel}.html`), path.join(dist, rel)];
}

for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  if (!html.includes('class="pv-form"')) continue;
  const forms = html.match(/class="pv-form"/g)?.length ?? 0;
  const widgets = html.match(/class="cf-turnstile"/g)?.length ?? 0;
  if (forms !== 1 || widgets !== 1) fail(`${rel} should have one form and one Turnstile widget`);
  if (!html.includes('data-theme="dark"') || !html.includes('data-action="contact"') || !html.includes('data-appearance="interaction-only"')) {
    fail(`${rel} Turnstile widget is missing the dark theme, contact action, or interaction-only appearance`);
  }
  if (!/data-sitekey="[^"]+"/.test(html)) fail(`${rel} Turnstile widget is missing its site key`);
  const language = rel.split(path.sep).includes("en") ? "en" : "nb";
  if (!html.includes(`data-language="${language}"`)) fail(`${rel} Turnstile language should be ${language}`);
}

const beaconToken = '{"token": "e675b8c5b70d4733818cde323125ff9a"}';
function hasBeacon(html) {
  const tag = html.match(/<script\b[^>]*\bsrc="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js"[^>]*>/i)?.[0];
  if (!tag || !/\bdefer\b/.test(tag) || !/\btype="module"/.test(tag)) return false;
  const raw = tag.match(/\bdata-cf-beacon="([^"]*)"/)?.[1] ?? "";
  const decoded = raw.replaceAll("&quot;", '"').replaceAll("&#34;", '"');
  return decoded === beaconToken;
}
const oldNkom = [
  "Installasjon etter Nkom-regelverket, utført av registrert installatør",
  "utført av registrert installatør",
  "registrert installatør",
  "carried out by a registered installer",
  "registered installer",
  "Installation in line with Nkom",
];
for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  if (rel.startsWith(`brand${path.sep}`)) continue;
  if (html.includes("borettslag") || html.includes("housing cooperative")) {
    fail(`${rel} still describes Hegdehaugsveien 36 as a housing cooperative`);
  }
  if (!hasBeacon(html)) fail(`${rel} is missing the Cloudflare Web Analytics beacon`);
  for (const phrase of oldNkom) {
    if (html.includes(phrase)) fail(`${rel} still contains the old Nkom wording: ${phrase}`);
  }
}
const thanksNb = await readFile(path.join(dist, "kontakt", "takk", "index.html"), "utf8");
const thanksEn = await readFile(path.join(dist, "en", "contact", "thanks", "index.html"), "utf8");
if (!thanksNb.includes('name="robots" content="noindex, nofollow"')) fail("Norwegian thank-you page must be noindex");
if (!thanksEn.includes('name="robots" content="noindex, nofollow"')) fail("English thank-you page must be noindex");
if (!thanksNb.includes("Takk for henvendelsen")) fail("Norwegian thank-you page is missing its heading");
if (!thanksEn.includes("Thank you for your enquiry")) fail("English thank-you page is missing its heading");

const ignoredPaths = new Set(["/api/contact"]);
for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (/^(?:mailto:|tel:|#|data:)/.test(href)) continue;
    let url;
    try {
      url = new URL(href, "https://operiq.no");
    } catch {
      fail(`${rel} has an unreadable link ${href}`);
      continue;
    }
    if (url.origin !== "https://operiq.no") continue;
    if (ignoredPaths.has(url.pathname)) continue;
    const candidates = pageCandidates(url.pathname);
    const found = await Promise.all(candidates.map((candidate) => fileExists(candidate)));
    if (!found.some(Boolean)) fail(`${rel} links to missing ${url.pathname}`);
  }
}

for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  if (rel.startsWith(`brand${path.sep}`)) continue;
  if (html.includes("sebastian@")) fail(`${rel} still shows sebastian@`);
}

if (!privacy.includes("<h2>Hvor lenge lagrer vi opplysningene?</h2>")) fail("Privacy page is missing the retention heading");
if (!privacy.includes(">Informasjon om kameraovervåking på Kirkeristen</a>")) fail("Privacy page camera link text is wrong");
if (privacy.includes("Operiq AS · org.nr 927 212 056.")) fail("Privacy page still repeats the organisation line");
if (!privacy.includes("Operiq AS · org.nr 927 212 056")) fail("Privacy footer is missing the organisation line");
if (!privacy.includes("Behandlingsansvarlig for personopplysninger du sender til dette nettstedet, er Operiq AS. Organisasjonsnummer 927 212 056.")) {
  fail("Privacy page is missing the controller sentence");
}
if (!englishPrivacy.includes("This notice explains how Operiq handles your personal data when you contact us through the website or by email. It does not cover camera recordings on a customer’s property.")) {
  fail("English privacy page lead changed");
}
if (!englishPrivacy.includes("<h2>Who is responsible for your data?</h2>")) fail("English privacy page is missing the controller heading");
if (!englishPrivacy.includes("<h2>How we use your data and our legal basis</h2>")) fail("English privacy page is missing the legal-basis heading");
if (!englishPrivacy.includes("<h2>What happens when you submit the form</h2>")) fail("English privacy page is missing the form heading");
if (!englishPrivacy.includes("<h2>Who receives your information</h2>")) fail("English privacy page is missing the recipients heading");
if (!englishPrivacy.includes("If an enquiry does not lead to a project, we delete it once we have responded and no longer need it for follow-up. If the enquiry leads to a contract, we retain the relevant information for as long as needed to fulfil the contract and meet our accounting obligations.")) {
  fail("English privacy page retention text changed");
}
if (!englishPrivacy.includes("For enquiries about access to recordings, contact the data controller for the property.")) {
  fail("English privacy page camera sentence changed");
}
if (!englishPrivacy.includes("<h2>How long we keep your information</h2>")) fail("English privacy page is missing the retention heading");
if (!englishPrivacy.includes("<h2>Surveillance at customer sites</h2>")) fail("English privacy page is missing the customer-surveillance heading");
if (englishPrivacy.includes("Camera surveillance at customers")) fail("English privacy page still uses the old customer heading");
if (!englishPrivacy.includes(">Camera surveillance at Kirkeristen</a>")) fail("English privacy page camera link text is wrong");
if (englishPrivacy.includes("Operiq AS · Org. no. 927 212 056.")) fail("English privacy page still repeats the organisation line");
if (!englishPrivacy.includes("Operiq AS · Org. no. 927 212 056")) fail("English privacy footer is missing the organisation line");
const aboutCopy = about.match(/<div class="pv-about-copy">[\s\S]*?<\/div>/)?.[0] ?? "";
const aboutExperience = aboutCopy.indexOf("Erfaring fra bygg, eiendom og teknisk drift preger måten vi arbeider på.");
const aboutAi = aboutCopy.indexOf('href="/ai/"');
const aboutKirk = aboutCopy.indexOf('href="/secure/#kirkeristen"');
const aboutKirkLabel = aboutCopy.indexOf("Se hva vi leverte på Kirkeristen");
const aboutPartnerH = aboutCopy.indexOf("Partnerskap innen kameraovervåking");
const aboutPartner = aboutCopy.indexOf("Operiq AS er partner med Milestone Systems og Axis Communications, og er Hanwha Vision STEP-partner.");
if (aboutExperience < 0 || aboutAi < aboutExperience || aboutKirk < aboutAi || aboutKirkLabel < aboutAi || aboutPartnerH < aboutKirkLabel || aboutPartner < aboutPartnerH) {
  fail("About page AI link, Kirkeristen link and partnership heading are out of order");
}
if (!englishAbout.includes('href="/en/secure/#kirkeristen"') || !englishAbout.includes("See our work at Kirkeristen")) {
  fail("English about page is missing the Kirkeristen link");
}
const englishAboutCopy = englishAbout.match(/<div class="pv-about-copy">[\s\S]*?<\/div>/)?.[0] ?? "";
const englishExperience = englishAboutCopy.indexOf("Our approach draws on practical experience in construction, property and facilities management.");
const englishAiLink = englishAboutCopy.indexOf('href="/en/ai/"');
const englishKirkLink = englishAboutCopy.indexOf('href="/en/secure/#kirkeristen"');
const englishKirkLabel = englishAboutCopy.indexOf("See our work at Kirkeristen");
const englishPartnerH = englishAboutCopy.indexOf("Surveillance technology partnerships");
const englishPartner = englishAboutCopy.indexOf("Operiq AS is a partner of Milestone Systems and Axis Communications, and a Hanwha Vision STEP partner.");
if (englishExperience < 0 || englishAiLink < englishExperience || englishKirkLink < englishAiLink || englishKirkLabel < englishAiLink || englishPartnerH < englishKirkLabel || englishPartner < englishPartnerH) {
  fail("English about page AI link, Kirkeristen link and partnership heading are out of order");
}
if (/hegdehaug/i.test(englishAbout)) fail("English about page names Hegdehaugsveien");
if (!norwegianProperty.includes("Når dere overtar en næringseiendom eller skal håndtere et vedlikeholdsetterslep, hjelper Operiq dere med å prioritere tiltak, koordinere leverandører og følge opp gjennomføringen.")) {
  fail("Drift page is missing the revised opening sentence");
}
if (!privacy.includes("<h2>Hvorfor behandler vi opplysningene, og hva er grunnlaget?</h2>")) {
  fail("Privacy page is missing the revised purpose heading");
}
if (!privacy.includes("<h2>Kameraovervåking hos kunder</h2>")) {
  fail("Privacy page is missing the customer-surveillance heading");
}
if (!privacy.includes("Operiq leverer kamerasystemet. Gårdeieren eller den som er utpekt som behandlingsansvarlig, har ansvar for behandlingen av opptakene. Spørsmål om innsyn rettes til den behandlingsansvarlige for eiendommen.")) {
  fail("Privacy page is missing the customer-surveillance paragraph");
}
const privacyArticle = privacy.match(/<article class="prose">[\s\S]*?<\/article>/)?.[0] ?? "";
if (/kameraovervåkning/i.test(privacyArticle)) fail("Privacy page visible text still uses kameraovervåkning");
for (const [name, html] of [
  ["Lager", warehousePage],
  ["Portefølje", portfolioPage],
  ["Butikk", butikk],
  ["Eksisterende", existing],
]) {
  if (!html.includes(">Kontakt oss om prosjektet<")) fail(`${name} is missing the project button`);
  if (html.includes("Diskuter et prosjekt")) fail(`${name} still uses the old project button`);
}
if (!norwegianProperty.includes("kontrollerer fakturaer mot avtaler og utført arbeid")) {
  fail("Drift page is missing the invoice check sentence");
}
if (!englishProperty.includes("check invoices against agreed terms and completed work")) {
  fail("English property page is missing the invoice check sentence");
}
if (!norwegianProperty.includes("En gjennomgang av tekniske anlegg, dokumentasjon og serviceavtaler danner grunnlaget for en prioritert driftsplan.")) {
  fail("Drift page is missing the review paragraph");
}
const singleH1 = [
  ["index.html", home],
  ["secure/index.html", norwegianSecure],
  ["butikk/index.html", butikk],
  ["naeringsbygg/index.html", building],
  ["lager-og-logistikk/index.html", warehousePage],
  ["eiendomsportefoljer/index.html", portfolioPage],
  ["eksisterende-kameraanlegg/index.html", existing],
  ["om-oss/index.html", about],
  ["drift/index.html", norwegianProperty],
  ["kontakt/index.html", contact],
  ["personvern/index.html", privacy],
  ["kamera-info/index.html", sign],
  ["en/index.html", englishHome],
  ["en/secure/index.html", englishSecure],
  ["en/retail-chains/index.html", englishRetail],
  ["en/commercial-buildings/index.html", englishCentres],
  ["en/warehouse-logistics/index.html", englishWarehouse],
  ["en/portfolios/index.html", englishPortfolio],
  ["en/existing-systems/index.html", englishExisting],
  ["en/about/index.html", englishAbout],
  ["en/property/index.html", englishProperty],
  ["en/contact/index.html", englishContact],
  ["en/privacy/index.html", englishPrivacy],
  ["en/camera-notice/index.html", englishSign],
  ["ai/index.html", norwegianAi],
  ["en/ai/index.html", englishAi],
];
for (const [rel, html] of singleH1) {
  const count = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (count !== 1) fail(`${rel} has ${count} H1 elements`);
}

{
  const astroDir = path.join(dist, "_astro");
  const assets = await readdir(astroDir);
  const cssName = assets.find((name) => name.endsWith(".css"));
  const menuJs = assets.find((name) => name.startsWith("SiteMenu.astro") && name.endsWith(".js"));
  if (!cssName) fail("Built CSS is missing");
  if (!menuJs) fail("Built menu script is missing");
  const css = cssName ? await readFile(path.join(astroDir, cssName), "utf8") : "";
  const menuScript = menuJs ? await readFile(path.join(astroDir, menuJs), "utf8") : "";
  if (!css.includes(".site-header-home{position:fixed}")) fail("Homepage header is not fixed");
  if (!css.includes(".site-header-sub{position:fixed;padding-bottom:.45rem}")) fail("Inner-page header lost its fixed padding");
  if (!css.includes(".site-header-home.is-scrolled") || !css.includes(".site-header-sub.is-scrolled")) {
    fail("Scrolled header background is not shared by homepage and inner pages");
  }
  if (!css.includes("max-width:959px")) fail("Compact menu breakpoint is no longer 960px");
  if (!menuScript.includes('querySelector(".site-header")') || !menuScript.includes("is-scrolled") || !menuScript.includes("scrollY>12")) {
    fail("Menu script does not keep the homepage header in the scrolled state");
  }
  if (menuScript.includes('querySelector(".site-header-sub")')) {
    fail("Menu script still limits the scrolled header state to inner pages");
  }
}

for (const [rel, html] of [
  ["secure/index.html", norwegianSecure],
  ["ai/index.html", norwegianAi],
  ["om-oss/index.html", about],
  ["en/secure/index.html", englishSecure],
  ["en/ai/index.html", englishAi],
  ["en/about/index.html", englishAbout],
]) {
  if (!html.includes('<header class="site-header site-header-sub">')) fail(`${rel} lost the inner-page header`);
  if (html.includes("site-header-home")) fail(`${rel} uses the homepage header variant`);
  if (!html.includes('class="menu-logo"')) fail(`${rel} is missing the inner-page logo`);
}

if (failures) {
  console.error(`${failures} content check(s) failed`);
  process.exit(1);
}

console.log(`Content check passed (${files.length} HTML files).`);
