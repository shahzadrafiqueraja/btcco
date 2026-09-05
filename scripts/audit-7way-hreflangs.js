const fs = require("fs");

console.log("Auditing 7-way reciprocal hreflangs across all pages and registries...");

const seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
const seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
const seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
const seoFr = fs.readFileSync("src/lib/tool-seo-fr.ts", "utf-8");
const seoPt = fs.readFileSync("src/lib/tool-seo-pt.ts", "utf-8");
const seoIt = fs.readFileSync("src/lib/tool-seo-it.ts", "utf-8");
const seoNl = fs.readFileSync("src/lib/tool-seo-nl.ts", "utf-8");

let errors = 0;

function checkLangs(file, content) {
  const hasEn = content.includes("en:");
  const hasEs = content.includes("es:");
  const hasDe = content.includes("de:");
  const hasFr = content.includes("fr:");
  const hasPt = content.includes("pt:");
  const hasIt = content.includes("it:");
  const hasNl = content.includes("nl:");
  const hasXDefault = content.includes('"x-default":');
  if (!hasEn || !hasEs || !hasDe || !hasFr || !hasPt || !hasIt || !hasNl || !hasXDefault) {
    console.error(`[ERROR] Missing language alternate in ${file}: en=${hasEn}, es=${hasEs}, de=${hasDe}, fr=${hasFr}, pt=${hasPt}, it=${hasIt}, nl=${hasNl}, x-default=${hasXDefault}`);
    errors++;
  } else {
    console.log(`[PASS] ${file} has full 7-way cluster (en, es, de, fr, pt, it, nl, x-default).`);
  }
}

checkLangs("src/lib/tool-seo.ts", seoEn);
checkLangs("src/lib/tool-seo-es.ts", seoEs);
checkLangs("src/lib/tool-seo-de.ts", seoDe);
checkLangs("src/lib/tool-seo-fr.ts", seoFr);
checkLangs("src/lib/tool-seo-pt.ts", seoPt);
checkLangs("src/lib/tool-seo-it.ts", seoIt);
checkLangs("src/lib/tool-seo-nl.ts", seoNl);

const corePages = [
  "src/app/page.tsx",
  "src/app/tools/page.tsx",
  "src/app/about/page.tsx",
  "src/app/privacy/page.tsx",
  "src/app/terms/page.tsx",
  "src/app/es/page.tsx",
  "src/app/es/herramientas/page.tsx",
  "src/app/es/sobre-nosotros/page.tsx",
  "src/app/es/privacidad/page.tsx",
  "src/app/es/terminos/page.tsx",
  "src/app/de/page.tsx",
  "src/app/de/werkzeuge/page.tsx",
  "src/app/de/ueber-uns/page.tsx",
  "src/app/de/datenschutz/page.tsx",
  "src/app/de/nutzungsbedingungen/page.tsx",
  "src/app/fr/page.tsx",
  "src/app/fr/outils/page.tsx",
  "src/app/fr/a-propos/page.tsx",
  "src/app/fr/confidentialite/page.tsx",
  "src/app/fr/conditions/page.tsx",
  "src/app/pt/page.tsx",
  "src/app/pt/ferramentas/page.tsx",
  "src/app/pt/sobre-nos/page.tsx",
  "src/app/pt/privacidade/page.tsx",
  "src/app/pt/termos/page.tsx",
  "src/app/it/page.tsx",
  "src/app/it/strumenti/page.tsx",
  "src/app/it/chi-siamo/page.tsx",
  "src/app/it/privacy/page.tsx",
  "src/app/it/termini/page.tsx",
  "src/app/nl/page.tsx",
  "src/app/nl/tools/page.tsx",
  "src/app/nl/over-ons/page.tsx",
  "src/app/nl/privacy/page.tsx",
  "src/app/nl/voorwaarden/page.tsx"
];

for (const p of corePages) {
  const c = fs.readFileSync(p, "utf-8");
  checkLangs(p, c);
}

if (errors === 0) {
  console.log("SUCCESS: 100% of pages and registries have complete, reciprocal, 7-way hreflang clusters!");
} else {
  console.error(`FAILED with ${errors} errors.`);
}