import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const forbidden = [
  /system\s*\.?\s*one/i,
  /fauna/i,
  /strandveien/i,
  /caspar/i,
  /karl\s*johan/i,
  // Former registered name. The legal entity is Operiq AS.
  /godtbo/i,
  /powered by ai/i,
  /testimonial/i,
  /sertifisert/i,
  /års erfaring/i,
  /\d[\d\s]*\s*(kr|nok)\b/i,
  /\b(reolink|verkada|hikvision|dahua|uniview|rhombus|avigilon|mobotix)\b/i,
  /gratis befaring/i,
  /kostnadsfritt/i,
];

const referenceFacts = [
  "Kirkeristen, Oslo sentrum",
  "Hegdehaugsveien 36",
  "Kameraanlegg i næringsbygg, Oslo. Ferdigstilt.",
  "Næringseiendom med 26 kameraer, fiber og eget nett. Under installasjon, ferdig desember 2026.",
  "Under installasjon",
];

const requiredInSite = [
  "Operiq AS · org.nr 927 212 056",
  "post@operiq.no",
  "Bestill befaring",
  'lang="nb-NO"',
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

  for (const pattern of forbidden) {
    if (pattern.test(html)) fail(`${rel} matches ${pattern}`);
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
  if (!html.includes('property="og:title"') || !html.includes('property="og:image"')) {
    fail(`${rel} is missing Open Graph tags`);
  }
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
    if (html.includes("Prinsippskisse av en næringseiendom") || html.includes("Illustrasjon av en næringseiendom")) {
      fail(`${rel} still has the Norwegian coverage-map label`);
    }
  }
  if (!html.includes("Organization") || !html.includes("Service")) {
    fail(`${rel} is missing Organization or Service JSON-LD`);
  }
  if (html.includes("LocalBusiness") || html.includes("AggregateRating") || html.includes('"@type":"Review"') || html.includes('"@type": "Review"')) {
    fail(`${rel} has ratings or a local-business type in structured data`);
  }
  if (/"address"\s*:/.test(html) || /streetAddress/.test(html)) {
    fail(`${rel} includes a street address in structured data`);
  }
}

const home = await readFile(path.join(dist, "index.html"), "utf8");
for (const snippet of requiredInSite) {
  if (!home.includes(snippet)) fail(`Home is missing ${snippet}`);
}
if (!home.includes("Intelligent overvåkning")) fail("Home is missing the headline");
if (!home.includes("Ditt anlegg. Dine opptak. Full kontroll.")) fail("Home is missing the ownership heading");
if (!home.includes("Det som skjer på eiendommen, havner i driftsbudsjettet.")) fail("Home is missing the short problem line");
if ((home.match(/<section\b/g) || []).length !== 4) fail("Home must have exactly four sections");
for (const gone of [
  "Kan kameraanlegget koste mer enn det bør?",
  "Fra passiv overvåkning til aktiv avskrekking.",
  "Én leverandør. Fra befaring til ferdig anlegg.",
  "Riktig dekning starter med hele eiendommen.",
  "Én standard. På tvers av eiendomsporteføljen.",
  "Personvern, sikkerhet og etterlevelse.",
  "Teknisk kompetanse og praktisk eiendomsdrift.",
  "id=\"utfordringer\"",
  "id=\"dekning\"",
  "id=\"eksisterende\"",
  "id=\"how\"",
  "id=\"om\"",
  "id=\"portefolje\"",
  "id=\"ansvar\"",
]) {
  if (home.includes(gone)) fail(`Home still contains a removed section: ${gone}`);
}
if (!home.includes('id="referanse"')) fail("Home reference anchor is missing");
if (!home.includes('id="losning"')) fail("Home solution anchor is missing");
if (!home.includes("+47 919 94 544")) fail("Home is missing the phone number");
if (!home.includes("tel:+4791994544")) fail("Home is missing the tel link");
if (!home.includes('data-track="primary_cta_click"')) fail("Home is missing tracked calls to action");
if (!home.includes('data-track="phone_click"') || !home.includes('data-track="email_click"')) {
  fail("Home is missing phone or email tracking");
}
if (!home.includes("3 års garanti på kameraer")) fail("Home must limit the camera warranty");
if (/sertifisert/i.test(home)) fail("Home must not say certified");
if (/underleverand/i.test(home)) fail("Home must not mention subcontractors");
if (home.includes("Agent vurderer")) fail("Home still shows an agent deciding events");
if (home.includes("/eiendomsdrift") || home.includes("Eiendomsdrift")) {
  fail("Home still promotes property operations");
}
if (!/leverer i hele landet/i.test(home)) fail("Home is missing nationwide delivery");
if (home.includes("Montører i hele landet") || home.includes("Egne montører")) {
  fail("Home implies Operiq employs the installers");
}
if (!home.includes(">Referanser.<") && !home.includes("Referanser.")) fail("Home is missing the references heading");
if (!home.includes("Vi skreddersyr anlegg for næringseiendom, borettslag, kjøpesentre og bygg med høye sikkerhetskrav.")) {
  fail("Home is missing the segment line");
}
if (!home.includes(">Bestill befaring<") && !home.includes("Bestill befaring")) fail("Home is missing the survey button");
if (home.includes("ingen prisliste") || home.includes("AI-videoanalyse")) {
  fail("Home still has defensive copy that should be gone");
}
if (home.includes("ingen referanse") || home.includes("vi oppgir ikke")) {
  fail("Home still says there are no references");
}

const secure = await readFile(path.join(dist, "kameraovervaking/index.html"), "utf8");
if (secure.includes("AI-videoanalyse") || secure.includes("ingen prisliste")) {
  fail("Kamera page still has defensive copy that should be gone");
}
if (secure.includes("ingen referanse") || secure.includes("vi oppgir ikke")) {
  fail("Kamera page still says there are no references");
}
if (!secure.includes("IP-kameraer")) fail("Kamera page is missing IP cameras");
if (!secure.includes("Bestill befaring")) fail("Kamera page is missing the survey button");
if (!secure.includes("PoE")) fail("Kamera page is missing PoE");
if (!secure.includes("Porter åpnes ikke mot internett som utgangspunkt.")) {
  fail("Kamera page is missing the closed-network principle");
}
if (!secure.includes("3 års garanti på kameraer, i henhold til leveransevilkårene.")) {
  fail("Kamera page must limit the 3-year warranty to cameras");
}
if (/garanti på (anlegget|installasjonen|kabling|øvrig utstyr)|livstidsgaranti|full garanti/i.test(secure)) {
  fail("Kamera page extends the warranty beyond the cameras");
}
if (!secure.includes("Fra passiv overvåkning til aktiv avskrekking.")) fail("Kamera page is missing deterrence");
if (!secure.includes("Riktig dekning starter med hele eiendommen.")) fail("Kamera page is missing coverage");
if (!secure.includes("Prinsippskisse, ikke et faktisk anlegg.")) fail("Kamera page must label the coverage map as a schematic");
if (!secure.includes("Én leverandør. Fra befaring til ferdig anlegg.")) fail("Kamera page is missing the process");
if (!secure.includes('id="how"')) fail("Kamera page is missing the process anchor");
if (!secure.includes(">Du får<") && !secure.includes(">Du får ")) fail("Kamera page process steps are missing Du får");

for (const [name, html] of [
  ["Home", home],
  ["Kamera page", secure],
]) {
  for (const fact of referenceFacts) {
    if (!html.includes(fact)) fail(`${name} is missing reference fact: ${fact}`);
  }
  const hegde = html.match(/id="ref-hegdehaugsveien"[\s\S]*?<\/article>/)?.[0] ?? "";
  const text = hegde.replace(/<[^>]+>/g, " ").replaceAll("36", "");
  if (/\d/.test(text)) fail(`${name} puts a number other than the address on Hegdehaugsveien`);
  if (hegde.includes("2026")) fail(`${name} puts a year on Hegdehaugsveien`);
  if (hegde.includes("Operiq prosjekterte og installerte")) {
    fail(`${name} still expands Hegdehaugsveien beyond the approved name`);
  }
  const kirk = html.match(/id="ref-kirkeristen"[\s\S]*?<\/article>/)?.[0] ?? "";
  if (/Ferdigstilt|Operiq-kunde|Sebastian Godtfredsen|prosjekterfaring/.test(kirk)) {
    fail(`${name} presents Kirkeristen as a finished customer job, project experience, or names the founder on the card`);
  }
}

const butikk = await readFile(path.join(dist, "butikk/index.html"), "utf8");
const about = await readFile(path.join(dist, "om-oss/index.html"), "utf8");
const signEarly = await readFile(path.join(dist, "kamera-info/index.html"), "utf8");
for (const [name, html] of [
  ["Butikk", butikk],
  ["About", about],
  ["Sign", signEarly],
]) {
  if (/kirkeristen|hegdehaug/i.test(html)) fail(`${name} names a reference outside the approved pages`);
}

if (!about.includes("Sebastian Godtfredsen")) fail("About page is missing the founder");
if (!about.includes("Daglig leder og gründer")) fail("About page is missing the approved role");
if (!about.includes("Hanwha Vision STEP-partner · Axis Channel Partner")) fail("About page is missing the company credentials");
if (!about.includes("Milestone XProtect Certified Design Engineer (XCDE), personlig sertifisering.")) {
  fail("About page must keep XCDE as a personal certification");
}
if (!about.includes("Basert i Oslo, leverer i hele landet")) fail("About page is missing the Oslo line");
if (!about.includes("Sebastian Godtfredsen, daglig leder og gründer i Operiq")) {
  fail("About page is missing the portrait alt text");
}
if (!about.includes("/media/sebastian/sebastian-640.jpg")) fail("About page is missing the portrait");
if (about.includes(">SG<")) fail("About page still shows the monogram");
if (!/Basert i Oslo, leverer i hele landet/.test(home) || !/Norway/.test(home)) {
  fail("Home must state nationwide delivery and Norway in structured data");
}

const contact = await readFile(path.join(dist, "kontakt/index.html"), "utf8");
if (!contact.includes("Bestill befaring")) fail("Contact page is missing the survey heading");
if (!contact.includes("Befaringen er uforpliktende, og du får et skriftlig tilbud før du bestemmer deg.")) {
  fail("Contact page is missing the no-obligation sentence");
}
for (const option of ["Borettslag", "Kjøpesenter", "Bygg med høye sikkerhetskrav"]) {
  if (!contact.includes(option)) fail(`Contact page is missing property type ${option}`);
}
if (!contact.includes("post@operiq.no") || !contact.includes("+47 919 94 544")) {
  fail("Contact page is missing the email and phone fallback");
}
if (!contact.includes("Fortell om eiendommen og behovet.")) {
  fail("Contact page is missing the approved subtitle");
}
if (!contact.includes("Vi bruker opplysningene til å svare deg.")) fail("Contact page is missing the short privacy line");
if (!contact.includes("https://challenges.cloudflare.com/turnstile/v0/api.js")) fail("Contact page is missing the Turnstile script");
if (!contact.includes("0x4AAAAAAGKqOVUuNIkKxLIa")) fail("Contact page is missing the Turnstile site key");
if (!contact.includes('data-action="contact"')) fail("Contact page is missing the Turnstile action");
if (!contact.includes("Skjemaet er beskyttet av Cloudflare Turnstile.")) fail("Contact page is missing the Turnstile notice");
if (!contact.includes("https://www.cloudflare.com/turnstile-privacy-policy/")) {
  fail("Contact page is missing the Turnstile privacy addendum");
}
if (!contact.includes("+47 919 94 544") || !contact.includes("tel:+4791994544")) {
  fail("Contact page is missing the phone number");
}
const building = await readFile(path.join(dist, "naeringsbygg/index.html"), "utf8");
if (building.includes("Riktig dekning starter med hele eiendommen.")) {
  fail("Coverage map heading belongs on the technology page");
}
if (!building.includes("Det som skjer på eiendommen, havner i driftsbudsjettet.")) {
  fail("Næringsbygg is missing the problems section");
}
if (!building.includes("Kamera hindrer ikke alle hendelser.")) fail("Næringsbygg is missing the problems close");
const existingPage = await readFile(path.join(dist, "eksisterende-kameraanlegg/index.html"), "utf8");
if (!existingPage.includes("Leid anlegg eller binding") || !existingPage.includes("Anlegg dere allerede eier")) {
  fail("Existing-systems page is missing the lease comparison");
}
const portfolioPage = await readFile(path.join(dist, "eiendomsportefoljer/index.html"), "utf8");
if (!portfolioPage.includes("Det samme prinsippet gjelder lager, logistikk og kjeder.")) {
  fail("Portfolio page is missing the scope line");
}
if (!building.includes("type=eksisterende") || !building.includes("type=nytt")) {
  fail("Næringsbygg must link to both existing and new inquiries");
}

const privacy = await readFile(path.join(dist, "personvern/index.html"), "utf8");
if (!privacy.includes("behandlingsansvarlig")) fail("Privacy page is missing controller language");
if (!privacy.includes("En teknisk installasjon gjør ikke overvåkningen lovlig i seg selv.")) {
  fail("Privacy page is missing the installation sentence");
}
if (!privacy.includes("Individuell GDPR-tilpasning")) fail("Privacy page is missing the GDPR checklist");
if (!privacy.includes("https://www.cloudflare.com/turnstile-privacy-policy/")) {
  fail("Privacy page is missing the Turnstile addendum");
}
if (!privacy.includes("Nettstedet bruker Cloudflare Web Analytics, som ikke bruker informasjonskapsler og ikke lagrer personopplysninger om besøkende.")) {
  fail("Privacy page is missing the Cloudflare Web Analytics sentence");
}
if (privacy.includes("ingen analyseverktøy")) fail("Privacy page still says the site has no analytics");

const sign = await readFile(path.join(dist, "kamera-info/index.html"), "utf8");
if (!sign.includes("ikke behandlingsansvarlig") && !sign.includes("Operiq er leverandør")) {
  fail("Sign page must say Operiq is the supplier, not the controller");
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
if (!englishHome.includes("Book a site survey")) fail("English home is missing the survey call to action");
if ((englishHome.match(/<section\b/g) || []).length !== 4) fail("English home must have exactly four sections");
if (!englishHome.includes("Intelligent Surveillance.")) fail("English home is missing the hero line");
if (!englishHome.includes("You Own the System.")) fail("English home is missing the ownership line");
if (!englishHome.includes("Modern surveillance systems for commercial properties and real estate portfolios.")) {
  fail("English home is missing the approved supporting copy");
}
if (!englishHome.includes("Vendor-independent, any brand.")) fail("English home is missing the segment line");
if (!englishHome.includes("What happens on the property ends up in the operating budget.")) {
  fail("English home is missing the short problem line");
}
if (!englishHome.includes('hreflang="en" href="https://operiq.no/en/"')) fail("English home hreflang is wrong");
if (!englishHome.includes("Org. no. 927 212 056")) fail("English home is missing Org. no.");
if (!englishHome.includes('id="referanse"')) fail("English home reference anchor is missing");
const englishSecure = await readFile(path.join(dist, "en", "camera-surveillance", "index.html"), "utf8");
if (!englishSecure.includes("Site Assessment") || !englishSecure.includes("Testing, Handover")) {
  fail("English technology page is missing the process step names");
}
if (!englishSecure.includes("Schematic of a commercial property with coverage zones")) {
  fail("English technology page is missing the coverage-map label");
}
if (!englishSecure.includes("From passive surveillance to active deterrence.")) {
  fail("English technology page is missing deterrence");
}
const englishCommercial = await readFile(path.join(dist, "en", "commercial-buildings", "index.html"), "utf8");
if (!englishCommercial.includes("insurance excesses")) fail("English commercial page is missing the problems costs");
if (!englishCommercial.includes("Tenant complaints")) fail("English commercial page is missing tenant complaints");
const englishPortfolio = await readFile(path.join(dist, "en", "portfolios", "index.html"), "utf8");
if (!englishPortfolio.includes("One Standard. Across Your Property Portfolio.")) {
  fail("English portfolio page is missing the headline");
}
if (!englishPortfolio.includes("The same principle covers warehouses, logistics and chains.")) {
  fail("English portfolio page is missing the scope line");
}
if (!/href="\/en\/contact\/"[^>]*>\s*Book a site survey/.test(englishHome)) {
  fail("The English site-survey button should open contact");
}
{
  const hegde = englishHome.match(/id="ref-hegdehaugsveien"[\s\S]*?<\/article>/)?.[0] ?? "";
  if (hegde.includes("2026")) fail("English home puts a year on Hegdehaugsveien");
  if (hegde.includes("Operiq designed and installed")) {
    fail("English home still expands Hegdehaugsveien beyond the approved name");
  }
  if (!hegde.includes("Completed.")) fail("English home is missing the completed status");
}
const englishAbout = await readFile(path.join(dist, "en", "about", "index.html"), "utf8");
if (!englishAbout.includes("Founder &amp; CEO")) fail("English about page is missing the role");
if (!englishAbout.includes("Sebastian Godtfredsen, Founder") || !englishAbout.includes("CEO of Operiq")) {
  fail("English about page is missing the portrait alt text");
}
if (!englishAbout.includes("/media/sebastian/sebastian-640.jpg")) fail("English about page is missing the portrait");
if (!englishAbout.includes("Hanwha Vision STEP partner · Axis Channel Partner")) {
  fail("English about page is missing the company credentials");
}
if (!englishAbout.includes("a personal certification.")) fail("English about page must keep XCDE personal");
const englishPrivacy = await readFile(path.join(dist, "en", "privacy", "index.html"), "utf8");
if (!englishPrivacy.includes("A technical installation does not, by itself, make the surveillance lawful.")) {
  fail("English privacy page is missing the installation sentence");
}
if (!englishPrivacy.includes("Individual GDPR adaptation")) fail("English privacy page is missing the checklist");
if (!englishPrivacy.includes("https://www.datatilsynet.no/en/")) {
  fail("English privacy page should link to the English Datatilsynet page");
}
if (!englishPrivacy.includes("https://www.cloudflare.com/turnstile-privacy-policy/")) {
  fail("English privacy page is missing the Turnstile addendum");
}
if (!englishPrivacy.includes("The site uses Cloudflare Web Analytics, which does not use cookies or store personal data about visitors.")) {
  fail("English privacy page is missing the Cloudflare Web Analytics sentence");
}
if (englishPrivacy.includes("no analytics tool")) fail("English privacy page still says the site has no analytics");
const englishContact = await readFile(path.join(dist, "en", "contact", "index.html"), "utf8");
if (englishContact.includes(">Place<") || englishContact.includes("email program")) {
  fail("English contact page still says Place or email program");
}
if (!englishContact.includes("Book a site survey")) fail("English contact headline is missing");
if (!englishContact.includes("The survey is without obligation, and you receive a written quote before you decide.")) {
  fail("English contact page is missing the approved subtitle");
}
for (const option of ["Housing co-operative", "Shopping centre", "Building with high security requirements"]) {
  if (!englishContact.includes(option)) fail(`English contact page is missing property type ${option}`);
}
if (!englishContact.includes("We use these details to reply to you.")) fail("English contact page is missing the short privacy line");
if (!englishContact.includes("https://challenges.cloudflare.com/turnstile/v0/api.js")) {
  fail("English contact page is missing the Turnstile script");
}
if (!englishContact.includes("This form is protected by Cloudflare Turnstile.")) {
  fail("English contact page is missing the Turnstile notice");
}
if (/nothing is sent|not stored on the website|if the form cannot be sent/i.test(englishContact)) {
  fail("English contact page still explains how the form is delivered");
}
if (!englishContact.includes("post@operiq.no") || !englishContact.includes("+47 919 94 544")) {
  fail("English contact page is missing the fallback contact details");
}
if ((englishContact.match(/Nothing (?:is|has been) sent/g) || []).length > 1) {
  fail("English contact page repeats the nothing-is-sent note");
}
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
const removedClaims = [
  "Installasjon etter Nkom-regelverket, utført av registrert installatør",
  "utført av registrert installatør",
  "registrert installatør",
  "autorisert installatør",
  "carried out by a registered installer",
  "registered installer",
  "authorised installer",
  "authorized installer",
  "Installation in line with Nkom",
  "Nkom",
  "KNX",
  "AI-agent",
  "AI agent",
  "under utvikling",
  "in development",
  "avanserte AI",
  "advanced AI",
  "Service er valgfritt",
  "Service is optional",
  "inngår i service",
  "part of service",
  "service avtalt",
  "service agreed",
  "Ingen lisens per kamera",
  "no licence per camera",
  "no license per camera",
  "prosjekterfaring",
  "Illustrasjonsfoto",
  "Illustration photo",
  "Konseptuell illustrasjon",
  "Conceptual illustration",
  "Milestone-partner",
  "Milestone partner",
  "MCDE",
];
for (const file of files) {
  const html = await readFile(file, "utf8");
  const rel = path.relative(dist, file);
  if (rel.startsWith(`brand${path.sep}`)) continue;
  if (!hasBeacon(html)) fail(`${rel} is missing the Cloudflare Web Analytics beacon`);
  const plain = html.toLowerCase();
  for (const phrase of removedClaims) {
    if (plain.includes(phrase.toLowerCase())) fail(`${rel} still contains removed copy: ${phrase}`);
  }
  const withoutCredentials = html
    .replaceAll("Hanwha Vision STEP-partner · Axis Channel Partner", "")
    .replaceAll("Hanwha Vision STEP partner · Axis Channel Partner", "");
  if (/\bhanwha\b/i.test(withoutCredentials) || /\baxis\b/i.test(withoutCredentials)) {
    fail(`${rel} mentions Hanwha or Axis outside the approved credential line`);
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

if (failures) {
  console.error(`${failures} content check(s) failed`);
  process.exit(1);
}

console.log(`Content check passed (${files.length} HTML files).`);
