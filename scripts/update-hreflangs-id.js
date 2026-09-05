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
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  if (!c.includes("idUrl")) {
    c = c.replace(
      `  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;`,
      `  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;\n  const idUrl = mapping ? \`\${SITE}/id/alat/\${mapping.idSlug}\` : \`\${SITE}/id/alat\`;`
    );
    c = c.replace(
      `        ro: roUrl,`,
      `        ro: roUrl,\n        id: idUrl,`
    );
    fs.writeFileSync(reg, c, "utf-8");
  }
}

// In tool-seo-ro.ts:
let seoRo = fs.readFileSync("src/lib/tool-seo-ro.ts", "utf-8");
if (!seoRo.includes("idUrl")) {
  seoRo = seoRo.replace(
    `  const roUrl = \`\${SITE}/ro/instrumente/\${roSlug}\`;`,
    `  const roUrl = \`\${SITE}/ro/instrumente/\${roSlug}\`;\n  const idUrl = mapping ? \`\${SITE}/id/alat/\${mapping.idSlug}\` : \`\${SITE}/id/alat\`;`
  );
  seoRo = seoRo.replace(
    `        ro: roUrl,`,
    `        ro: roUrl,\n        id: idUrl,`
  );
  fs.writeFileSync("src/lib/tool-seo-ro.ts", seoRo, "utf-8");
}

// Core pages across all 11 languages (55 pages):
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/tools/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/about/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/privacy/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/terms/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/es/terminos/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // German
  { file: "src/app/de/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/fr/outils/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/pt/termos/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/it/privacy/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/it/termini/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/nl/tools/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Turkish
  { file: "src/app/tr/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Swedish
  { file: "src/app/sv/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/sv/verktyg/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/sv/om-oss/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/sv/integritetspolicy/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/sv/anvandarvillkor/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
  // Romanian
  { file: "src/app/ro/page.tsx", after: 'ro: "https://btcco.online/ro",', add: '      id: "https://btcco.online/id",' },
  { file: "src/app/ro/instrumente/page.tsx", after: 'ro: "https://btcco.online/ro/instrumente",', add: '      id: "https://btcco.online/id/alat",' },
  { file: "src/app/ro/despre-noi/page.tsx", after: 'ro: "https://btcco.online/ro/despre-noi",', add: '      id: "https://btcco.online/id/tentang-kami",' },
  { file: "src/app/ro/politica-de-confidentialitate/page.tsx", after: 'ro: "https://btcco.online/ro/politica-de-confidentialitate",', add: '      id: "https://btcco.online/id/kebijakan-privasi",' },
  { file: "src/app/ro/termeni-si-conditii/page.tsx", after: 'ro: "https://btcco.online/ro/termeni-si-conditii",', add: '      id: "https://btcco.online/id/syarat-ketentuan",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 11 languages with Indonesian alternates!");
