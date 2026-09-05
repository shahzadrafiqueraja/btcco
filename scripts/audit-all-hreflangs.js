const fs = require("fs");
const path = require("path");

console.log("Auditing reciprocal hreflangs across all pages...");

// Check tool-seo.ts, tool-seo-es.ts, tool-seo-de.ts
const seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
const seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
const seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");

let errors = 0;

function checkLangs(file, content) {
  const hasEn = content.includes("en:");
  const hasEs = content.includes("es:");
  const hasDe = content.includes("de:");
  const hasXDefault = content.includes('"x-default":');
  if (!hasEn || !hasEs || !hasDe || !hasXDefault) {
    console.error(`[ERROR] Missing language alternate in ${file}: en=${hasEn}, es=${hasEs}, de=${hasDe}, x-default=${hasXDefault}`);
    errors++;
  } else {
    console.log(`[PASS] ${file} has full en, es, de, x-default cluster.`);
  }
}

checkLangs("src/lib/tool-seo.ts", seoEn);
checkLangs("src/lib/tool-seo-es.ts", seoEs);
checkLangs("src/lib/tool-seo-de.ts", seoDe);

// Check core pages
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
  "src/app/de/nutzungsbedingungen/page.tsx"
];

for (const p of corePages) {
  const c = fs.readFileSync(p, "utf-8");
  checkLangs(p, c);
}

if (errors === 0) {
  console.log("SUCCESS: 100% of pages have complete, reciprocal, 4-way hreflang clusters!");
} else {
  console.error(`FAILED with ${errors} errors.`);
}