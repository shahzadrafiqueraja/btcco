const fs = require("fs");
const path = require("path");

console.log("Auditing all internal links across the codebase (11 languages)...");

const routes = new Set();
// EN
routes.add("/");
routes.add("/tools");
routes.add("/about");
routes.add("/privacy");
routes.add("/terms");

// ES
routes.add("/es");
routes.add("/es/herramientas");
routes.add("/es/sobre-nosotros");
routes.add("/es/privacidad");
routes.add("/es/terminos");

// DE
routes.add("/de");
routes.add("/de/werkzeuge");
routes.add("/de/ueber-uns");
routes.add("/de/datenschutz");
routes.add("/de/nutzungsbedingungen");

// FR
routes.add("/fr");
routes.add("/fr/outils");
routes.add("/fr/a-propos");
routes.add("/fr/confidentialite");
routes.add("/fr/conditions");

// PT
routes.add("/pt");
routes.add("/pt/ferramentas");
routes.add("/pt/sobre-nos");
routes.add("/pt/privacidade");
routes.add("/pt/termos");

// IT
routes.add("/it");
routes.add("/it/strumenti");
routes.add("/it/chi-siamo");
routes.add("/it/privacy");
routes.add("/it/termini");

// NL
routes.add("/nl");
routes.add("/nl/tools");
routes.add("/nl/over-ons");
routes.add("/nl/privacy");
routes.add("/nl/voorwaarden");

// PL
routes.add("/pl");
routes.add("/pl/narzedzia");
routes.add("/pl/o-nas");
routes.add("/pl/prywatnosc");
routes.add("/pl/regulamin");

// TR
routes.add("/tr");
routes.add("/tr/araclar");
routes.add("/tr/hakkimizda");
routes.add("/tr/gizlilik");
routes.add("/tr/kosullar");

// SV
routes.add("/sv");
routes.add("/sv/verktyg");
routes.add("/sv/om-oss");
routes.add("/sv/integritetspolicy");
routes.add("/sv/anvandarvillkor");

// RO
routes.add("/ro");
routes.add("/ro/instrumente");
routes.add("/ro/despre-noi");
routes.add("/ro/politica-de-confidentialitate");
routes.add("/ro/termeni-si-conditii");

const { SLUG_MAP } = require("../src/lib/slug-map");
for (const m of SLUG_MAP) {
  routes.add(`/tools/${m.enSlug}`);
  routes.add(`/es/herramientas/${m.esSlug}`);
  routes.add(`/de/werkzeuge/${m.deSlug}`);
  routes.add(`/fr/outils/${m.frSlug}`);
  routes.add(`/pt/ferramentas/${m.ptSlug}`);
  routes.add(`/it/strumenti/${m.itSlug}`);
  routes.add(`/nl/tools/${m.nlSlug}`);
  routes.add(`/pl/narzedzia/${m.plSlug}`);
  routes.add(`/tr/araclar/${m.trSlug}`);
  routes.add(`/sv/verktyg/${m.svSlug}`);
  routes.add(`/ro/instrumente/${m.roSlug}`);
}

console.log(`Total valid live routes: ${routes.size}`);

function getFiles(dir) {
  const subdirs = fs.readdirSync(dir);
  const files = [];
  for (const s of subdirs) {
    const res = path.join(dir, s);
    if (fs.statSync(res).isDirectory()) {
      files.push(...getFiles(res));
    } else if (res.endsWith(".tsx") || res.endsWith(".ts")) {
      files.push(res);
    }
  }
  return files;
}

const files = getFiles("src");
let brokenLinks = 0;

for (const file of files) {
  const content = fs.readFileSync(file, "utf-8");
  const hrefRegex = /href=["'](\/[^"']*)["']/g;
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    let link = match[1].split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
    if (link.startsWith("/_") || link.startsWith("/api") || link.includes("${")) continue;
    if (!routes.has(link)) {
      console.error(`[BROKEN LINK] in ${file}: "${link}" not in route list!`);
      brokenLinks++;
    }
  }
}

if (brokenLinks === 0) {
  console.log("SUCCESS: 0 broken internal links! All internal hrefs resolve to valid live routes across EN, ES, DE, FR, PT, IT, NL, PL, TR, SV, RO.");
} else {
  console.error(`Total broken links found: ${brokenLinks}`);
  process.exit(1);
}
