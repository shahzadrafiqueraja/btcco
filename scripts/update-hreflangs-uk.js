const fs = require("fs");

// 1. Update the 12 registries (en through ro) + id and ru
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
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  if (!c.includes("ukUrl")) {
    c = c.replace(
      `  const ruUrl = mapping ? \`\${SITE}/ru/instrumenty/\${mapping.ruSlug}\` : \`\${SITE}/ru/instrumenty\`;`,
      `  const ruUrl = mapping ? \`\${SITE}/ru/instrumenty/\${mapping.ruSlug}\` : \`\${SITE}/ru/instrumenty\`;\n  const ukUrl = mapping ? \`\${SITE}/uk/instrumenty/\${mapping.ukSlug}\` : \`\${SITE}/uk/instrumenty\`;`
    );
    c = c.replace(
      `        ru: ruUrl,`,
      `        ru: ruUrl,\n        uk: ukUrl,`
    );
    fs.writeFileSync(reg, c, "utf-8");
  }
}

// In tool-seo-ru.ts:
let seoRu = fs.readFileSync("src/lib/tool-seo-ru.ts", "utf-8");
if (!seoRu.includes("ukUrl")) {
  seoRu = seoRu.replace(
    `  const ruUrl = \`\${SITE}/ru/instrumenty/\${ruSlug}\`;`,
    `  const ruUrl = \`\${SITE}/ru/instrumenty/\${ruSlug}\`;\n  const ukUrl = mapping ? \`\${SITE}/uk/instrumenty/\${mapping.ukSlug}\` : \`\${SITE}/uk/instrumenty\`;`
  );
  seoRu = seoRu.replace(
    `        ru: ruUrl,`,
    `        ru: ruUrl,\n        uk: ukUrl,`
  );
  fs.writeFileSync("src/lib/tool-seo-ru.ts", seoRu, "utf-8");
}

// 2. Core pages across all 13 languages (65 pages)
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/tools/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/about/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/privacy/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/terms/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/es/terminos/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // German
  { file: "src/app/de/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/fr/outils/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/pt/termos/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/it/privacy/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/it/termini/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/nl/tools/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Turkish
  { file: "src/app/tr/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Swedish
  { file: "src/app/sv/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/sv/verktyg/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/sv/om-oss/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/sv/integritetspolicy/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/sv/anvandarvillkor/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Romanian
  { file: "src/app/ro/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/ro/instrumente/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/ro/despre-noi/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/ro/politica-de-confidentialitate/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/ro/termeni-si-conditii/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Indonesian
  { file: "src/app/id/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/id/alat/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/id/tentang-kami/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/id/kebijakan-privasi/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/id/syarat-ketentuan/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
  // Russian
  { file: "src/app/ru/page.tsx", after: 'ru: "https://btcco.online/ru",', add: '      uk: "https://btcco.online/uk",' },
  { file: "src/app/ru/instrumenty/page.tsx", after: 'ru: "https://btcco.online/ru/instrumenty",', add: '      uk: "https://btcco.online/uk/instrumenty",' },
  { file: "src/app/ru/o-nas/page.tsx", after: 'ru: "https://btcco.online/ru/o-nas",', add: '      uk: "https://btcco.online/uk/pro-nas",' },
  { file: "src/app/ru/politika-konfidencialnosti/page.tsx", after: 'ru: "https://btcco.online/ru/politika-konfidencialnosti",', add: '      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",' },
  { file: "src/app/ru/usloviya-ispolzovaniya/page.tsx", after: 'ru: "https://btcco.online/ru/usloviya-ispolzovaniya",', add: '      uk: "https://btcco.online/uk/umovy-vykorystannya",' },
];

for (const cfg of coreConfigs) {
  if (!fs.existsSync(cfg.file)) {
    console.error("File does not exist:", cfg.file);
    continue;
  }
  let c = fs.readFileSync(cfg.file, "utf-8");
  if (!c.includes('uk: "https://btcco.online/uk')) {
    c = c.replace(cfg.after, `${cfg.after}\n${cfg.add}`);
    fs.writeFileSync(cfg.file, c, "utf-8");
  }
}

console.log("Successfully updated 14-way reciprocal hreflangs across all 13 registries and 65 core pages!");
