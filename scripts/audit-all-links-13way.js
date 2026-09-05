const fs = require("fs");
const path = require("path");

console.log("Auditing all internal links across the codebase (13 languages)...");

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

// ID
routes.add("/id");
routes.add("/id/alat");
routes.add("/id/tentang-kami");
routes.add("/id/kebijakan-privasi");
routes.add("/id/syarat-ketentuan");

// RU
routes.add("/ru");
routes.add("/ru/instrumenty");
routes.add("/ru/o-nas");
routes.add("/ru/politika-konfidencialnosti");
routes.add("/ru/usloviya-ispolzovaniya");

const { SLUG_MAP } = require("../src/lib/slug-map.ts");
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
  routes.add(`/id/alat/${m.idSlug}`);
  routes.add(`/ru/instrumenty/${m.ruSlug}`);
}

console.log(`Total valid live routes: ${routes.size}`);

function getAllFiles(dir, exts = [".tsx", ".ts"]) {
  let res = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      res = res.concat(getAllFiles(full, exts));
    } else if (exts.some(ext => e.name.endsWith(ext))) {
      res.push(full);
    }
  }
  return res;
}

const files = getAllFiles("src");
let brokenLinks = 0;

for (const file of files) {
  const content = fs.readFileSync(file, "utf-8");
  const linkMatches = content.match(/href=["'](\/[^"']*)["']/g) || [];
  for (const m of linkMatches) {
    const link = m.replace(/href=["']/, "").replace(/["']$/, "").split("#")[0].split("?")[0];
    if (link.startsWith("/_next") || link.startsWith("/api") || link.includes("${")) continue;
    if (!routes.has(link)) {
      console.warn(`[BROKEN / UNKNOWN LINK] in ${file}: ${link}`);
      brokenLinks++;
    }
  }
}

console.log(`Total broken links found: ${brokenLinks}`);
if (brokenLinks === 0) {
  console.log(`SUCCESS: All internal links across all 520 routes are 100% valid!`);
} else {
  console.error("FAILURE: Some links are broken.");
  process.exit(1);
}
