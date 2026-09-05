const fs = require("fs");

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
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  if (!c.includes("ruUrl")) {
    c = c.replace(
      `  const idUrl = mapping ? \`\${SITE}/id/alat/\${mapping.idSlug}\` : \`\${SITE}/id/alat\`;`,
      `  const idUrl = mapping ? \`\${SITE}/id/alat/\${mapping.idSlug}\` : \`\${SITE}/id/alat\`;\n  const ruUrl = mapping ? \`\${SITE}/ru/instrumenty/\${mapping.ruSlug}\` : \`\${SITE}/ru/instrumenty\`;`
    );
    c = c.replace(
      `        id: idUrl,`,
      `        id: idUrl,\n        ru: ruUrl,`
    );
    fs.writeFileSync(reg, c, "utf-8");
  }
}

// In tool-seo-id.ts:
let seoId = fs.readFileSync("src/lib/tool-seo-id.ts", "utf-8");
if (!seoId.includes("ruUrl")) {
  seoId = seoId.replace(
    `  const idUrl = \`\${SITE}/id/alat/\${idSlug}\`;`,
    `  const idUrl = \`\${SITE}/id/alat/\${idSlug}\`;\n  const ruUrl = mapping ? \`\${SITE}/ru/instrumenty/\${mapping.ruSlug}\` : \`\${SITE}/ru/instrumenty\`;`
  );
  seoId = seoId.replace(
    `        id: idUrl,`,
    `        id: idUrl,\n        ru: ruUrl,`
  );
  fs.writeFileSync("src/lib/tool-seo-id.ts", seoId, "utf-8");
}

// Core pages across all 12 languages (60 pages):
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/tools/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/about/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/privacy/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/terms/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/es/terminos/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // German
  { file: "src/app/de/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/fr/outils/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/pt/termos/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/it/privacy/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/it/termini/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/nl/tools/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Turkish
  { file: "src/app/tr/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Swedish
  { file: "src/app/sv/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/sv/verktyg/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/sv/om-oss/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/sv/integritetspolicy/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/sv/anvandarvillkor/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Romanian
  { file: "src/app/ro/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/ro/instrumente/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/ro/despre-noi/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/ro/politica-de-confidentialitate/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/ro/termeni-si-conditii/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
  // Indonesian
  { file: "src/app/id/page.tsx", after: 'id: "https://btcco.online/id",', add: '      ru: "https://btcco.online/ru",' },
  { file: "src/app/id/alat/page.tsx", after: 'id: "https://btcco.online/id/alat",', add: '      ru: "https://btcco.online/ru/instrumenty",' },
  { file: "src/app/id/tentang-kami/page.tsx", after: 'id: "https://btcco.online/id/tentang-kami",', add: '      ru: "https://btcco.online/ru/o-nas",' },
  { file: "src/app/id/kebijakan-privasi/page.tsx", after: 'id: "https://btcco.online/id/kebijakan-privasi",', add: '      ru: "https://btcco.online/ru/politika-konfidencialnosti",' },
  { file: "src/app/id/syarat-ketentuan/page.tsx", after: 'id: "https://btcco.online/id/syarat-ketentuan",', add: '      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 12 languages with Russian alternates!");
