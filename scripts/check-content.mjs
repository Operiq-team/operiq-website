import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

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

const referenceFacts = [
  "Referanse",
  "Kirkeristen, Oslo sentrum",
  "Illustrasjonsfoto",
  "Hegdehaugsveien 36",
  "Prosjekterfaring",
  "26 kameraer, ny fiberinfrastruktur og eget nettverk",
  "Under installasjon, planlagt ferdig desember 2026",
  "Teknisk prosjekterfaring fra et pågående prosjekt",
];

const requiredInSite = [
  "Operiq AS · org.nr 927 212 056",
  "post@operiq.no",
  "Prosjektering og levering for næringsbygg, kjøpesentre og butikkjeder.",
  "Se et utvalg av våre kameraprosjekter.",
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

  let scanned = html;
  for (const sentence of [
    "Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision.",
    "Operiq AS is an Axis Communications partner and a Hanwha Vision STEP Partner.",
  ]) {
    scanned = scanned.replaceAll(sentence, "");
  }
  if (rel === path.join("om-oss", "index.html")) {
    scanned = scanned.replaceAll(
      "Han er sertifisert som Milestone XProtect Certified Design Engineer (XCDE).",
      "",
    );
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
  if (!html.includes("Organization") || !html.includes("Service")) {
    fail(`${rel} is missing Organization or Service JSON-LD`);
  }
  if (html.includes("LocalBusiness") || html.includes("AggregateRating") || html.includes('"@type":"Review"') || html.includes('"@type": "Review"')) {
    fail(`${rel} has ratings or a local-business type in structured data`);
  }
  const businessLd =
    '"address":{"@type":"PostalAddress","streetAddress":"Karl Johans gate 11","postalCode":"0154","addressLocality":"Oslo","addressCountry":"NO"}';
  if (!html.includes(businessLd)) fail(`${rel} is missing the business PostalAddress on Organization`);
  if ((html.match(/"streetAddress"/g) || []).length !== 1) {
    fail(`${rel} should have exactly one street address in structured data`);
  }
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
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
  if (html.includes("+47 919 94 544") || html.includes("tel:+4791994544")) fail(`${rel} still shows the phone number`);
  if (/Milestone XProtect partner|partner for Milestone/i.test(html)) fail(`${rel} claims a Milestone partnership`);
  if (/hanwha/i.test(html)) {
    let rest = html;
    for (const sentence of [
      "Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision.",
      "Operiq AS is an Axis Communications partner and a Hanwha Vision STEP Partner.",
    ]) {
      rest = rest.replaceAll(sentence, "");
    }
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
if (!home.includes('href="/secure/#referanser"')) fail("Home is missing the reference choice");
if (!home.includes("<title>Operiq – Overvåkingssystemer</title>")) {
  fail("Home title is wrong");
}
if (!home.includes('property="og:title" content="Operiq – Kameraanlegg for næringsbygg og butikkjeder"')) {
  fail("Home Open Graph title is wrong");
}
if (!home.includes('name="twitter:title" content="Operiq – Kameraanlegg for næringsbygg og butikkjeder"')) {
  fail("Home Twitter title is wrong");
}
if (!home.includes(">Kameraanlegg<") || !home.includes(">Referanseprosjekter<")) {
  fail("Home is missing the field headings");
}
if (!home.includes('class="lang-switch"')) fail("Home is missing the language switch");
if (!home.includes('data-track="email_click"')) fail("Home is missing the email link");
if (!home.includes("post@operiq.no")) fail("Home is missing the enquiry address");
if (home.includes('name="direction"') || home.includes('class="pv-form"')) fail("Home should not include the contact form");
if (home.includes('class="menu-links"')) fail("Home should not show the page menu");
if (home.indexOf('class="ch ch-secure"') > home.indexOf('class="ch ch-drift"')) {
  fail("Home lists Drift before Secure");
}
if (!home.includes("Operiq AS · org.nr 927 212 056")) fail("Home is missing the org line under the choices");
if (!home.includes(">operiq.no<")) fail("Home is missing the operiq.no line");
if (!home.includes(">Personvern<")) fail("Home is missing the privacy line");
if (/Bestill befaring/i.test(home)) fail("Home still has a survey button");
if (/Nkom/i.test(home)) fail("Home must not mention Nkom");
if (/\b(ferdig|i bruk|planlagt)\b/i.test(home)) fail("Home uses a status word");
if (/\d+\s*kamera/i.test(home)) fail("Home states a camera count");
if (/\/img\/preview\/sebastian/.test(home)) fail("Home still shows the portrait");

const secure = await readFile(path.join(dist, "kameraovervaking/index.html"), "utf8");
if (secure.includes("AI-videoanalyse") || secure.includes("ingen prisliste")) {
  fail("Kamera page still has defensive copy that should be gone");
}
if (secure.includes("ingen referanse") || secure.includes("vi oppgir ikke")) {
  fail("Kamera page still says there are no references");
}
if (!secure.includes("IP-kameraer")) fail("Kamera page is missing IP cameras");
if (!secure.includes("Be om løsningsforslag")) fail("Kamera page is missing the inquiry button");
if (!secure.includes("PoE")) fail("Kamera page is missing PoE");
if (!secure.includes("Porter åpnes ikke mot internett som utgangspunkt.")) {
  fail("Kamera page is missing the closed-network principle");
}
if (/3 års garanti|fastpris|fast pris/i.test(secure)) {
  fail("Kamera page still promises a fixed price or a three-year warranty");
}
if (!secure.includes("Vi tilpasser tilbudet til prosjektets omfang. Tilbudet beskriver hva som inngår, hvordan arbeidet prises, og hvilke garantier som eventuelt gjelder.")) {
  fail("Kamera page is missing the proposal wording");
}
if (/garanti på (anlegget|installasjonen|kabling|øvrig utstyr)|livstidsgaranti|full garanti/i.test(secure)) {
  fail("Kamera page extends the warranty beyond the cameras");
}

for (const [name, html] of [
  ["Kamera page", secure],
]) {
  for (const fact of referenceFacts) {
    if (!html.includes(fact)) fail(`${name} is missing reference fact: ${fact}`);
  }
  const hegde = html.match(/id="ref-hegdehaugsveien"[\s\S]*?<\/article>/)?.[0] ?? "";
  const text = hegde.replace(/<[^>]+>/g, " ").replaceAll("36", "");
  if (/\d/.test(text)) fail(`${name} puts a number other than the address on Hegdehaugsveien`);
  if (!hegde.includes("Hegdehaugsveien 36 er et stort borettslag i Oslo med både boliger og næringslokaler. Operiq har levert et komplett kameraanlegg med opptak og lagring. Anlegget dekker blant annet parkeringshus, avfallsrom, kjeller og oppganger.")) {
    fail(`${name} is missing the Hegdehaugsveien sentence`);
  }
  if (!html.includes("Under prosjekteringen avklarer vi om dere trenger fjernvisning, hvem som skal ha tilgang, og hvordan tilgangen skal sikres.")) {
    fail(`${name} is missing the remote-viewing sentence`);
  }
  if (/Fjernvisning følger med|Fjernvisning på mobil/.test(html)) {
    fail(`${name} still has a conflicting remote-viewing claim`);
  }
  const kirk = html.match(/id="ref-kirkeristen"[\s\S]*?<\/section>/)?.[0] ?? "";
  if (/Ferdigstilt|Operiq-kunde|Sebastian Godtfredsen/.test(kirk)) {
    fail(`${name} presents Kirkeristen as a finished customer job or names the founder on the card`);
  }
}

const englishCamera = await readFile(path.join(dist, "en", "camera-surveillance", "index.html"), "utf8");
if (!englishCamera.includes("Hegdehaugsveien 36 is a large housing cooperative in Oslo with both residential and commercial premises. Operiq supplied a complete surveillance system with recording and storage. Coverage includes the car park, waste rooms, basement and communal stairwells.")) {
  fail("English camera page is missing the Hegdehaugsveien sentence");
}
if (!englishCamera.includes("During system design, we agree whether you need remote viewing, who should have access and how that access will be secured.")) {
  fail("English camera page is missing the remote-viewing sentence");
}
if (/Remote viewing is included|Remote viewing on phone/.test(englishCamera)) {
  fail("English camera page still has a conflicting remote-viewing claim");
}

const butikk = await readFile(path.join(dist, "butikk/index.html"), "utf8");
const about = await readFile(path.join(dist, "om-oss/index.html"), "utf8");
if (!about.includes('name="direction"')) fail("About page is missing the contact form");
const signEarly = await readFile(path.join(dist, "kamera-info/index.html"), "utf8");
for (const [name, html] of [
  ["Butikk", butikk],
  ["About", about],
  ["Sign", signEarly],
]) {
  if (/kirkeristen|hegdehaug/i.test(html)) fail(`${name} names a reference outside the approved pages`);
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
if (!contact.includes("Kontakt Operiq")) fail("Contact page is missing the inquiry heading");
if (!contact.includes("Planlegger dere et nytt kameraanlegg, en oppgradering eller et prosjekt innen eiendomsdrift?")) {
  fail("Contact page is missing the approved subtitle");
}
if ((contact.match(/class="pv-form"/g) || []).length !== 1) fail("Contact page must show the shared form once");
if (!contact.includes(">Kameraanlegg<") || !contact.includes(">Eiendomsdrift<")) fail("Contact page is missing the category labels");
if (!contact.includes('href="mailto:post@operiq.no"')) fail("Contact page is missing the enquiry mailto");
if (!contact.includes("Karl Johans gate 11, 0154 Oslo")) fail("Contact page is missing the business address");
if (!contact.includes("927 212 056")) fail("Contact page is missing the organisation number");
if (contact.includes("turnstile") || contact.includes("+47 919 94 544") || contact.includes("tel:+4791994544")) {
  fail("Contact page still shows Turnstile or the phone number");
}
const building = await readFile(path.join(dist, "naeringsbygg/index.html"), "utf8");
if (building.includes("Riktig dekning starter med hele eiendommen.")) {
  fail("Coverage map heading must stay on the homepage");
}
if (!building.includes("type=eksisterende") || !building.includes("type=nytt")) {
  fail("Næringsbygg must link to both existing and new inquiries");
}

const privacy = await readFile(path.join(dist, "personvern/index.html"), "utf8");
if (!privacy.includes("behandlingsansvarlig")) fail("Privacy page is missing controller language");
if (!privacy.includes("Forretningsadresse: Karl Johans gate 11, 0154 Oslo. Postadresse: Langelandveien 9, 3420 Lierskogen.")) {
  fail("Privacy page is missing the business and postal addresses");
}
if (privacy.includes("Turnstile") || privacy.includes("turnstile")) fail("Privacy page still claims Turnstile");
if (!privacy.includes("E-posten sendes med Resend.")) fail("Privacy page is missing the Resend sentence");
if (!privacy.includes("Kameraanlegg eller Eiendomsdrift")) fail("Privacy page is missing the form labels");
if (!privacy.includes("Sist oppdatert 3. desember 2026.")) fail("Privacy page date was not updated");
if ((privacy.match(/class="pv-form"/g) || []).length !== 0) fail("Privacy page still has the sales form");
if (!privacy.includes('href="/kontakt/"')) fail("Privacy menu does not link to the contact page");
if (!privacy.includes("Nettstedet bruker Cloudflare Web Analytics, som ikke bruker informasjonskapsler og ikke lagrer personopplysninger om besøkende.")) {
  fail("Privacy page is missing the Cloudflare Web Analytics sentence");
}
if (privacy.includes("ingen analyseverktøy")) fail("Privacy page still says the site has no analytics");

const sign = await readFile(path.join(dist, "kamera-info/index.html"), "utf8");
if (!sign.includes("ikke behandlingsansvarlig") && !sign.includes("Operiq er leverandør")) {
  fail("Sign page must say Operiq is the supplier, not the controller");
}
if (!sign.includes("Den behandlingsansvarlige for eiendommen bestemmer formålet med overvåkningen, hvor lenge opptak lagres, og hvem som får tilgang.")) {
  fail("Sign page is missing the controller sentence");
}
if (sign.includes("Det er denne parten som bestemmer")) fail("Sign page still has the old controller sentence");
if (!sign.includes("Har du spørsmål om et kameraopptak?")) fail("Sign page is missing the new heading");
if (!sign.includes("Se etter navn og kontaktinformasjon på kameraskiltet ved eiendommen. Send spørsmål om opptak til den som står oppført som behandlingsansvarlig. Trenger du hjelp til å finne riktig kontakt, kan du skrive til")) {
  fail("Sign page is missing the new introduction");
}
if (!sign.includes('href="mailto:post@operiq.no"')) fail("Sign page is missing the enquiry mailto");
if ((sign.match(/class="pv-form"/g) || []).length !== 0) fail("Sign page still has the sales form");
if (!sign.includes('href="/kontakt/"')) fail("Sign menu does not link to the contact page");
if (sign.includes("Finner du ikke behandlingsansvarlig, skriv til")) {
  fail("Sign page repeats the introduction");
}
const englishSign = await readFile(path.join(dist, "en", "camera-notice", "index.html"), "utf8");
if (!englishSign.includes("The data controller for the property determines the purpose of the surveillance, how long recordings are kept and who has access to them.")) {
  fail("English camera notice is missing the controller sentence");
}
if (englishSign.includes("That party decides why filming takes place")) {
  fail("English camera notice still has the old controller sentence");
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
for (const route of ["https://operiq.no/", "https://operiq.no/kameraovervaking/", "https://operiq.no/naeringsbygg/", "https://operiq.no/lager-og-logistikk/", "https://operiq.no/eiendomsportefoljer/", "https://operiq.no/eksisterende-kameraanlegg/", "https://operiq.no/butikk/", "https://operiq.no/om-oss/", "https://operiq.no/kontakt/", "https://operiq.no/personvern/", "https://operiq.no/kamera-info/", "https://operiq.no/en/", "https://operiq.no/en/contact/", "https://operiq.no/en/privacy/"]) {
  if (!sitemap.includes(route)) fail(`Sitemap is missing ${route}`);
}
if (sitemap.includes("https://operiq.no/kameraovervaking<") || sitemap.includes("https://operiq.no/en<")) {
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
if (!englishHome.includes('href="/en/secure/#projects"')) fail("English home is missing the projects choice");
if (!englishHome.includes("<title>Operiq – Surveillance systems</title>")) {
  fail("English home title is wrong");
}
if (!englishHome.includes('property="og:title" content="Operiq – Surveillance systems for commercial properties and retail chains"')) {
  fail("English home Open Graph title changed");
}
if (!englishHome.includes('name="twitter:title" content="Operiq – Surveillance systems for commercial properties and retail chains"')) {
  fail("English home Twitter title is wrong");
}
if (!englishHome.includes('class="lang-switch"')) fail("English home is missing the language switch");
if (!englishHome.includes("System design and installation for commercial properties and retail chains.")) {
  fail("English home is missing the camera line");
}
if (!englishHome.includes("See how we designed each system.")) {
  fail("English home is missing the projects line");
}
if (!englishHome.includes(">Surveillance systems<") || !englishHome.includes(">Selected projects<")) {
  fail("English home is missing the field headings");
}
if (englishHome.indexOf('class="ch ch-secure"') > englishHome.indexOf('class="ch ch-drift"')) {
  fail("English home lists Property before Secure");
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
if (englishHome.includes('class="menu-links"')) fail("English home should not show the page menu");
if (!englishHome.includes('class="lang-switch"')) fail("English home is missing the language switch");
for (const [name, html] of [
  ["Drift", norwegianProperty],
  ["Secure", norwegianSecure],
  ["Property", englishProperty],
  ["English secure", englishSecure],
]) {
  if (!html.includes('name="direction"')) fail(`${name} is missing the contact form`);
}
if (!englishSecure.includes("Surveillance systems for commercial properties and retail chains")) {
  fail("English secure page is missing the hero line");
}
if (!englishSecure.includes("What do you need the footage to show when you investigate an incident?")) {
  fail("English secure page is missing the second paragraph");
}
if (!englishSecure.includes(">Invite us to tender<")) fail("English secure page is missing the tender button");
if (!englishSecure.includes('href="mailto:post@operiq.no?subject=Invitation%20to%20tender"')) {
  fail("English secure page tender link is wrong");
}
if (!englishSecure.includes('href="#kontakt"')) fail("English secure page project link does not go to the contact section");
if (!englishSecure.includes("Operiq is responsible for the design, installation and ongoing operation of the surveillance system at Kirkeristen in central Oslo.")) {
  fail("English secure page is missing the Kirkeristen sentence");
}
if (!englishSecure.includes("Camera traffic can be kept separate from other network traffic using virtual LANs (VLANs).")) {
  fail("English secure page is missing the Kirkeristen network paragraph");
}
if (!englishSecure.includes("With a service agreement, your team knows who to contact if something goes wrong and when the system is due to be checked.")) {
  fail("English secure page is missing the service paragraph");
}
if (!englishSecure.includes("Operiq designs and delivers surveillance systems for commercial properties, shopping centres and retail chains. We select equipment from a range of manufacturers and tailor each system to what you need to see and record. We assess what you can reuse, what new equipment adds and what the system will cost to own and operate. We can also operate and maintain it after handover.")) {
  fail("English secure page is missing the new introduction");
}
if (!englishSecure.includes("Hegdehaugsveien 36 is a large housing cooperative in Oslo with both residential and commercial premises. Operiq supplied a complete surveillance system with recording and storage. Coverage includes the car park, waste rooms, basement and communal stairwells.")) {
  fail("English secure page is missing the Hegdehaugsveien sentence");
}
if (!englishSecure.includes("A dedicated project manager is your point of contact from the initial site survey through to handover.")) {
  fail("English secure page is missing the installation paragraph");
}
if (!englishSecure.includes("If you operate several stores or properties, we can develop a common standard for your surveillance systems")) {
  fail("English secure page is missing the multi-site upgrade sentence");
}
if (englishSecure.includes("For organisations with multiple sites, one agreement can cover all locations.")) {
  fail("English secure page still has the multi-site sentence on the service card");
}
if (!englishSecure.includes("Service and maintenance")) fail("English secure page is missing the service card");
if (englishSecure.includes('value="drift"')) fail("English secure form still offers a property choice");
if (!englishSecure.includes("Camera network. Illustration.")) fail("English secure page is missing the camera-network caption");
if (!norwegianSecure.includes("Kameranett. Illustrasjon.")) fail("Secure page is missing the camera-network caption");
if (!norwegianSecure.includes(">Inviter oss til å gi tilbud<")) fail("Secure page is missing the tender button");
if (!norwegianSecure.includes('href="mailto:post@operiq.no?subject=Tilbudsforesp%C3%B8rsel"')) {
  fail("Secure page tender link is wrong");
}
if (!norwegianSecure.includes("Operiq har ansvar for prosjektering, installasjon og løpende drift av kameraanlegget på Kirkeristen i Oslo sentrum.")) {
  fail("Secure page is missing the Kirkeristen sentence");
}
if (!norwegianSecure.includes("Kameratrafikken kan holdes adskilt fra øvrig nettverkstrafikk ved hjelp av virtuelle lokalnett (VLAN).")) {
  fail("Secure page is missing the Kirkeristen network paragraph");
}
if (!norwegianSecure.includes("Med en serviceavtale vet dere hvem dere skal kontakte hvis noe svikter, og når anlegget skal kontrolleres.")) {
  fail("Secure page is missing the service paragraph");
}
if (!norwegianSecure.includes("Operiq prosjekterer og leverer kameraanlegg for næringsbygg, kjøpesentre og butikkjeder. Vi velger fritt mellom produsenter og tilpasser hvert anlegg til det dere trenger å se og dokumentere. Vi vurderer hva dere kan bruke videre, hva nytt utstyr tilfører, og hva anlegget vil koste å eie og drifte. Etter overlevering kan vi også ta ansvar for drift og vedlikehold.")) {
  fail("Secure page is missing the new introduction");
}
if (!norwegianSecure.includes("Hegdehaugsveien 36 er et stort borettslag i Oslo med både boliger og næringslokaler. Operiq har levert et komplett kameraanlegg med opptak og lagring. Anlegget dekker blant annet parkeringshus, avfallsrom, kjeller og oppganger.")) {
  fail("Secure page is missing the Hegdehaugsveien sentence");
}
if (!norwegianSecure.includes("Dere har én prosjektleder å forholde dere til fra befaring til overlevering.")) {
  fail("Secure page is missing the installation paragraph");
}
if (!norwegianSecure.includes("Har dere flere butikker eller eiendommer, kan vi utarbeide en felles standard for kameraanleggene")) {
  fail("Secure page is missing the multi-site upgrade sentence");
}
if (norwegianSecure.includes("For virksomheter med flere lokasjoner kan oppfølgingen samles i én avtale.")) {
  fail("Secure page still has the multi-site sentence on the service card");
}
if (!norwegianSecure.includes("Service og vedlikehold")) fail("Secure page is missing the service card");
if (norwegianSecure.includes('value="drift"')) fail("Secure form still offers a property choice");
if (!norwegianSecure.includes('value="secure"')) fail("Secure form is missing the camera category");
if (norwegianProperty.includes('value="secure"')) fail("Drift form still offers a camera choice");
if (!norwegianProperty.includes('value="drift"')) fail("Drift form is missing the property category");
if (!norwegianProperty.includes("Teknisk drift og prosjektoppfølging for næringseiendom")) fail("Drift page is missing the heading");
if (norwegianProperty.includes("Referanse – tekst kommer etter godkjenning") || norwegianProperty.includes('class="pv-refs"')) {
  fail("Drift page still shows the empty reference section");
}
if (!englishProperty.includes("Operiq Property")) fail("English property page is missing the name");
if (!englishProperty.includes("Technical operations and project coordination for commercial property")) {
  fail("English property page is missing the heading");
}
if (englishProperty.includes("Reference – text follows approval") || englishProperty.includes('class="pv-refs"')) {
  fail("English property page still shows the empty reference section");
}
function menuOrder(html, items) {
  const menu = html.match(/<nav class="menu-links"[\s\S]*?<\/nav>/)?.[0] ?? "";
  let at = -1;
  for (const item of items) {
    const next = menu.indexOf(`>${item}<`);
    if (next < 0 || next < at) return false;
    at = next;
  }
  return menu.includes('href="#kontakt"') || menu.includes(">#kontakt<");
}
if (!menuOrder(norwegianSecure, ["Kameraanlegg", "Referanser", "Om oss", "Kontakt"])) fail("Secure menu order is wrong");
if (!menuOrder(norwegianProperty, ["Kameraanlegg", "Referanser", "Om oss", "Kontakt"])) fail("Drift menu order is wrong");
if (!menuOrder(englishSecure, ["Surveillance systems", "Projects", "About", "Contact"])) fail("English secure menu order is wrong");
if (!menuOrder(englishProperty, ["Surveillance systems", "Projects", "About", "Contact"])) fail("English property menu order is wrong");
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
  const statusScan = name === "Secure"
    ? html.replaceAll("Vi har planlagt fibernettet slik at gårdeieren senere kan bruke det til adgangskontroll og nye nettverkstjenester for leietakerne.", "")
    : html;
  if (/\b(ferdig|i bruk|planlagt)\b/i.test(statusScan)) fail(`${name} uses a status word`);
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
if (!about.includes("Operiq prosjekterer og leverer kameraanlegg for profesjonelle kunder. Erfaring fra teknisk drift av næringseiendom preger måten vi prosjekterer på. Vi tar hensyn til hvordan eiendommen brukes, hva opptakene skal dokumentere, og hva de som skal drifte anlegget trenger etter overlevering.")) {
  fail("About page is missing the opening paragraph");
}
if (!about.includes("Gjennom Operiq Secure tar vi ansvar for den samlede kameraleveransen.")) {
  fail("About page is missing the Secure paragraph");
}
const aboutForm = about.match(/<form class="pv-form"[\s\S]*?<\/form>/)?.[0] ?? "";
if (aboutForm.indexOf(">Kameraanlegg<") < 0 || aboutForm.indexOf(">Kameraanlegg<") > aboutForm.indexOf(">Eiendomsdrift<")) {
  fail("About form should list Kameraanlegg before Eiendomsdrift");
}
if (!about.includes("Daglig leder Sebastian Godtfredsen er Milestone XProtect Certified Design Engineer (XCDE).")) {
  fail("About page is missing the XCDE sentence");
}
if (/Selskapet ledes av|Kunden eier anlegget|personlig sertifisering/.test(about)) fail("About page still has the old body lines");
if (/gründer|Founder/i.test(about)) fail("About page still says gründer or Founder");
if ((about.match(/\/img\/sebastian\.jpg/g) || []).length !== 1) fail("About page must show the small portrait once");
if (/srcset="[^"]*sebastian[^"]*\d+w/.test(about) || /\/img\/preview\/sebastian/.test(about)) {
  fail("About page must not offer a larger portrait");
}
if (!about.includes('alt="Sebastian Godtfredsen"')) fail("About portrait alt text is missing");
if (!about.includes('draggable="false"')) fail("About portrait can be dragged");
if (!about.includes("Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision.")) {
  fail("About page is missing the partner line");
}
if (/partner for Milestone|Milestone XProtect partner/i.test(about)) fail("About page claims a Milestone partnership");
if (/drifts - og/.test(about)) fail("About page has a spaced hyphen in drifts- og");
if (about.includes("Bestill befaring")) fail("About page still has a survey button");
if (!englishAbout.includes("About Operiq")) fail("English about page is missing the heading");
if (!englishAbout.includes("Through Operiq Secure, we take responsibility for the complete surveillance system.")) {
  fail("English about page is missing the Secure paragraph");
}
const englishAboutForm = englishAbout.match(/<form class="pv-form"[\s\S]*?<\/form>/)?.[0] ?? "";
if (englishAboutForm.indexOf(">Surveillance systems<") < 0 || englishAboutForm.indexOf(">Surveillance systems<") > englishAboutForm.indexOf(">Property operations<")) {
  fail("English about form should list Video surveillance before Property operations");
}
if (!englishAbout.includes("Operiq designs and delivers surveillance systems for businesses and organisations. Our experience operating commercial properties informs how we design each system. We consider how the building is used, what the footage needs to show and what the operations team will need after handover.")) {
  fail("English about page is missing the opening paragraph");
}
if (!englishAbout.includes("Managing Director Sebastian Godtfredsen holds the Milestone XProtect Certified Design Engineer (XCDE) certification.")) {
  fail("English about page is missing the XCDE sentence");
}
if (/The company is led by|The customer owns the system|a personal certification/.test(englishAbout)) {
  fail("English about page still has the old body lines");
}
if (/gründer|Founder/i.test(englishAbout)) fail("English about page still says gründer or Founder");
if ((englishAbout.match(/\/img\/sebastian\.jpg/g) || []).length !== 1) fail("English about page must show the small portrait once");
if (/\/img\/sebastian/.test(home) || /\/img\/sebastian/.test(englishHome) || /\/img\/sebastian/.test(norwegianSecure) || /\/img\/sebastian/.test(englishProperty)) {
  fail("The portrait appears outside Om oss");
}
if (!englishAbout.includes('name="direction"')) fail("English about page is missing the contact form");
if (!englishAbout.includes("Operiq AS is an Axis Communications partner and a Hanwha Vision STEP Partner.")) {
  fail("English about page is missing the partner line");
}
if (/Milestone XProtect partner/i.test(englishAbout)) fail("English about page claims a Milestone partnership");
if (norwegianSecure.includes("Vi leverer også IT-infrastruktur for bedrifter:")) {
  fail("Secure page still has the IT paragraph");
}
if (englishSecure.includes("We also deliver IT infrastructure for businesses:")) {
  fail("English secure page still has the IT paragraph");
}
if (!norwegianSecure.includes("Operiq AS er partner med Axis Communications og STEP-partner hos Hanwha Vision.")) {
  fail("Secure page is missing the partner line");
}
if (!englishSecure.includes("Operiq AS is an Axis Communications partner and a Hanwha Vision STEP Partner.")) {
  fail("English secure page is missing the partner line");
}
if (!norwegianSecure.includes(">Diskuter et prosjekt<")) fail("Secure page is missing the project button");
if (!norwegianSecure.includes("Har dere et prosjekt eller en tilbudsforespørsel?")) {
  fail("Secure page is missing the contact heading");
}
if (!norwegianSecure.includes('href="mailto:post@operiq.no"')) fail("Secure page is missing the enquiry mailto");
if (/Bestill befaring/i.test(norwegianSecure)) fail("Secure page still has a survey button");
if (!englishSecure.includes(">Discuss a project<")) fail("English secure page is missing the project button");
if (!englishSecure.includes("Planning a project or inviting tenders?")) {
  fail("English secure page is missing the contact heading");
}
if (/\/img\/preview\/sebastian/.test(englishProperty)) fail("English property page still shows the portrait");
if (englishProperty.includes("day-to-day")) fail("English property page can still break day-to-day");
const englishPrivacy = await readFile(path.join(dist, "en", "privacy", "index.html"), "utf8");
if (!englishPrivacy.includes("Business address: Karl Johans gate 11, 0154 Oslo. Postal address: Langelandveien 9, 3420 Lierskogen.")) {
  fail("English privacy page is missing the business and postal addresses");
}
if (!englishPrivacy.includes("https://www.datatilsynet.no/en/")) {
  fail("English privacy page should link to the English Datatilsynet page");
}
if (englishPrivacy.includes("Turnstile") || englishPrivacy.includes("turnstile")) {
  fail("English privacy page still claims Turnstile");
}
if (!englishPrivacy.includes("The email is sent with Resend.")) fail("English privacy page is missing the Resend sentence");
if (!englishPrivacy.includes("Video surveillance or Property operations")) fail("English privacy page is missing the form labels");
if (!englishPrivacy.includes("Last updated 3 December 2026.")) fail("English privacy page date was not updated");
if ((englishPrivacy.match(/class="pv-form"/g) || []).length !== 0) fail("English privacy page still has the sales form");
if (!englishPrivacy.includes('href="/en/contact/"')) fail("English privacy menu does not link to the contact page");
if (!englishPrivacy.includes("The site uses Cloudflare Web Analytics, which does not use cookies or store personal data about visitors.")) {
  fail("English privacy page is missing the Cloudflare Web Analytics sentence");
}
if (englishPrivacy.includes("no analytics tool")) fail("English privacy page still says the site has no analytics");
const englishContact = await readFile(path.join(dist, "en", "contact", "index.html"), "utf8");
if (!englishContact.includes("Contact Operiq")) fail("English contact headline is missing");
if (!englishContact.includes("Are you planning a new surveillance system, an upgrade or a property operations project?")) {
  fail("English contact page is missing the approved subtitle");
}
if ((englishContact.match(/class="pv-form"/g) || []).length !== 1) fail("English contact page must show the shared form once");
if (!englishContact.includes(">Surveillance systems<") || !englishContact.includes(">Property operations<")) {
  fail("English contact page is missing the category labels");
}
if (!englishContact.includes('href="mailto:post@operiq.no"')) fail("English contact page is missing the enquiry mailto");
if (!englishContact.includes("Karl Johans gate 11, 0154 Oslo")) fail("English contact page is missing the business address");
if (englishContact.includes("turnstile") || englishContact.includes("+47 919 94 544") || englishContact.includes("tel:+4791994544")) {
  fail("English contact page still shows Turnstile or the phone number");
}
if (!englishSign.includes('href="/en/contact/"')) fail("English camera notice menu does not link to the contact page");
if ((englishSign.match(/class="pv-form"/g) || []).length !== 0) fail("English camera notice still has the sales form");
for (const route of ["commercial-buildings", "warehouse-logistics", "portfolios", "existing-systems", "retail-chains", "camera-surveillance", "about", "contact", "privacy", "camera-notice"]) {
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

if (failures) {
  console.error(`${failures} content check(s) failed`);
  process.exit(1);
}

console.log(`Content check passed (${files.length} HTML files).`);
