const fs = require("fs");
const path = require("path");

console.log("Auditing all internal links across the codebase (16 languages)...");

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

// UK
routes.add("/uk");
routes.add("/uk/instrumenty");
routes.add("/uk/pro-nas");
routes.add("/uk/polityka-konfidentsiinosti");
routes.add("/uk/umovy-vykorystannya");

// VI
routes.add("/vi");
routes.add("/vi/cong-cu");
routes.add("/vi/ve-chung-toi");
routes.add("/vi/chinh-sach-bao-mat");
routes.add("/vi/dieu-khoan-su-dung");

// JA
routes.add("/ja");
routes.add("/ja/tsuru");
routes.add("/ja/watashitachi-ni-tsuite");
routes.add("/ja/puraibasi-porisi");
routes.add("/ja/riyou-kiyaku");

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
  routes.add(`/uk/instrumenty/${m.ukSlug}`);
  routes.add(`/vi/cong-cu/${m.viSlug}`);
  routes.add(`/ja/tsuru/${m.jaSlug}`);
}

console.log(`Total valid live routes: ${routes.size}`);

function walk(dir) {
  let files = [];
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (full.endsWith(".tsx") || full.endsWith(".ts")) {
      files.push(full);
    }
  }
  return files;
}

const allFiles = walk("src");
let brokenLinks = 0;

for (const file of allFiles) {
  const content = fs.readFileSync(file, "utf-8");
  const hrefRegex = /href=["'](\/[^"']*)["']/g;
  let match;

  while ((match = hrefRegex.exec(content)) !== null) {
    let link = match[1];
    if (link.startsWith("//") || link.includes("api") || link.startsWith("/_next")) continue;
    link = link.split("?")[0].split("#")[0];

    // ignore template strings or dynamic segments
    if (link.includes("${") || link.endsWith("/undefined")) continue;

    if (!routes.has(link)) {
      console.error(`[BROKEN LINK] in ${file}: "${link}"`);
      brokenLinks++;
    }
  }
}

console.log(`Total broken links found: ${brokenLinks}`);

if (brokenLinks === 0) {
  console.log(`SUCCESS: All internal links across all ${routes.size} routes are 100% valid!`);
  process.exit(0);
} else {
  console.error("FAILED internal links check.");
  process.exit(1);
}
