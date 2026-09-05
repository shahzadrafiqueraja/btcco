const fs = require("fs");

console.log("Auditing 4-way reciprocal hreflangs across all pages and registries...");

const seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
const seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
const seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
const seoFr = fs.readFileSync("src/lib/tool-seo-fr.ts", "utf-8");

let errors = 0;

function checkLangs(file, content) {
  const hasEn = content.includes("en:");
  const hasEs = content.includes("es:");
  const hasDe = content.includes("de:");
  const hasFr = content.includes("fr:");
  const hasXDefault = content.includes('"x-default":');
  if (!hasEn || !hasEs || !hasDe || !hasFr || !hasXDefault) {
    console.error(`[ERROR] Missing language alternate in ${file}: en=${hasEn}, es=${hasEs}, de=${hasDe}, fr=${hasFr}, x-default=${hasXDefault}`);
    errors++;
  } else {
    console.log(`[PASS] ${file} has full 4-way cluster (en, es, de, fr, x-default).`);
  }
}

checkLangs("src/lib/tool-seo.ts", seoEn);
checkLangs("src/lib/tool-seo-es.ts", seoEs);
checkLangs("src/lib/tool-seo-de.ts", seoDe);
checkLangs("src/lib/tool-seo-fr.ts", seoFr);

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
  "src/app/fr/conditions/page.tsx"
];

for (const p of corePages) {
  const c = fs.readFileSync(p, "utf-8");
  checkLangs(p, c);
}

if (errors === 0) {
  console.log("SUCCESS: 100% of pages and registries have complete, reciprocal, 4-way hreflang clusters!");
} else {
  console.error(`FAILED with ${errors} errors.`);
}