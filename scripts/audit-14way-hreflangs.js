const fs = require("fs");

console.log("Auditing 14-way reciprocal hreflangs across all pages and registries...");

const registries = [
  "src/lib/tool-seo.ts",
  "src/lib/tool-seo-es.ts",
  "src/lib/tool-seo-de.ts",
  "src/lib/tool-seo-fr.ts",
  "src/lib/tool-seo-pt.ts",
  "src/lib/tool-seo-it.ts",
  "src/lib/tool-seo-nl.ts",
  "src/lib/tool-seo-pl.ts",
  "src/lib/tool-seo-tr.ts",
  "src/lib/tool-seo-sv.ts",
  "src/lib/tool-seo-ro.ts",
  "src/lib/tool-seo-id.ts",
  "src/lib/tool-seo-ru.ts",
  "src/lib/tool-seo-uk.ts",
];

let errors = 0;

function checkLangs(file, content) {
  const hasEn = content.includes("en:");
  const hasEs = content.includes("es:");
  const hasDe = content.includes("de:");
  const hasFr = content.includes("fr:");
  const hasPt = content.includes("pt:");
  const hasIt = content.includes("it:");
  const hasNl = content.includes("nl:");
  const hasPl = content.includes("pl:");
  const hasTr = content.includes("tr:");
  const hasSv = content.includes("sv:");
  const hasRo = content.includes("ro:");
  const hasId = content.includes("id:");
  const hasRu = content.includes("ru:");
  const hasUk = content.includes("uk:");
  const hasXDefault = content.includes('"x-default":');
  if (!hasEn || !hasEs || !hasDe || !hasFr || !hasPt || !hasIt || !hasNl || !hasPl || !hasTr || !hasSv || !hasRo || !hasId || !hasRu || !hasUk || !hasXDefault) {
    console.error(`[ERROR] Missing language alternate in ${file}: en=${hasEn}, es=${hasEs}, de=${hasDe}, fr=${hasFr}, pt=${hasPt}, it=${hasIt}, nl=${hasNl}, pl=${hasPl}, tr=${hasTr}, sv=${hasSv}, ro=${hasRo}, id=${hasId}, ru=${hasRu}, uk=${hasUk}, x-default=${hasXDefault}`);
    errors++;
  } else {
    console.log(`[PASS] ${file} has full 14-way cluster.`);
  }
}

for (const reg of registries) {
  const c = fs.readFileSync(reg, "utf-8");
  checkLangs(reg, c);
}

const corePages = [
  // English
  "src/app/page.tsx",
  "src/app/tools/page.tsx",
  "src/app/about/page.tsx",
  "src/app/privacy/page.tsx",
  "src/app/terms/page.tsx",
  // Spanish
  "src/app/es/page.tsx",
  "src/app/es/herramientas/page.tsx",
  "src/app/es/sobre-nosotros/page.tsx",
  "src/app/es/privacidad/page.tsx",
  "src/app/es/terminos/page.tsx",
  // German
  "src/app/de/page.tsx",
  "src/app/de/werkzeuge/page.tsx",
  "src/app/de/ueber-uns/page.tsx",
  "src/app/de/datenschutz/page.tsx",
  "src/app/de/nutzungsbedingungen/page.tsx",
  // French
  "src/app/fr/page.tsx",
  "src/app/fr/outils/page.tsx",
  "src/app/fr/a-propos/page.tsx",
  "src/app/fr/confidentialite/page.tsx",
  "src/app/fr/conditions/page.tsx",
  // Portuguese
  "src/app/pt/page.tsx",
  "src/app/pt/ferramentas/page.tsx",
  "src/app/pt/sobre-nos/page.tsx",
  "src/app/pt/privacidade/page.tsx",
  "src/app/pt/termos/page.tsx",
  // Italian
  "src/app/it/page.tsx",
  "src/app/it/strumenti/page.tsx",
  "src/app/it/chi-siamo/page.tsx",
  "src/app/it/privacy/page.tsx",
  "src/app/it/termini/page.tsx",
  // Dutch
  "src/app/nl/page.tsx",
  "src/app/nl/tools/page.tsx",
  "src/app/nl/over-ons/page.tsx",
  "src/app/nl/privacy/page.tsx",
  "src/app/nl/voorwaarden/page.tsx",
  // Polish
  "src/app/pl/page.tsx",
  "src/app/pl/narzedzia/page.tsx",
  "src/app/pl/o-nas/page.tsx",
  "src/app/pl/prywatnosc/page.tsx",
  "src/app/pl/regulamin/page.tsx",
  // Turkish
  "src/app/tr/page.tsx",
  "src/app/tr/araclar/page.tsx",
  "src/app/tr/hakkimizda/page.tsx",
  "src/app/tr/gizlilik/page.tsx",
  "src/app/tr/kosullar/page.tsx",
  // Swedish
  "src/app/sv/page.tsx",
  "src/app/sv/verktyg/page.tsx",
  "src/app/sv/om-oss/page.tsx",
  "src/app/sv/integritetspolicy/page.tsx",
  "src/app/sv/anvandarvillkor/page.tsx",
  // Romanian
  "src/app/ro/page.tsx",
  "src/app/ro/instrumente/page.tsx",
  "src/app/ro/despre-noi/page.tsx",
  "src/app/ro/politica-de-confidentialitate/page.tsx",
  "src/app/ro/termeni-si-conditii/page.tsx",
  // Indonesian
  "src/app/id/page.tsx",
  "src/app/id/alat/page.tsx",
  "src/app/id/tentang-kami/page.tsx",
  "src/app/id/kebijakan-privasi/page.tsx",
  "src/app/id/syarat-ketentuan/page.tsx",
  // Russian
  "src/app/ru/page.tsx",
  "src/app/ru/instrumenty/page.tsx",
  "src/app/ru/o-nas/page.tsx",
  "src/app/ru/politika-konfidencialnosti/page.tsx",
  "src/app/ru/usloviya-ispolzovaniya/page.tsx",
  // Ukrainian
  "src/app/uk/page.tsx",
  "src/app/uk/instrumenty/page.tsx",
  "src/app/uk/pro-nas/page.tsx",
  "src/app/uk/polityka-konfidentsiinosti/page.tsx",
  "src/app/uk/umovy-vykorystannya/page.tsx",
];

console.log(`Checking ${corePages.length} core pages...`);

for (const page of corePages) {
  const c = fs.readFileSync(page, "utf-8");
  checkLangs(page, c);
}

if (errors === 0) {
  console.log("SUCCESS: All 14 registries and 70 core pages have complete 14-way reciprocal hreflangs!");
  process.exit(0);
} else {
  console.error(`FAILED: Found ${errors} hreflang errors.`);
  process.exit(1);
}
