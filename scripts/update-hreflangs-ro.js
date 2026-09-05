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
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  if (!c.includes("roUrl")) {
    c = c.replace(
      `  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;`,
      `  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;\n  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;`
    );
    c = c.replace(
      `        sv: svUrl,`,
      `        sv: svUrl,\n        ro: roUrl,`
    );
    fs.writeFileSync(reg, c, "utf-8");
  }
}

// In tool-seo-sv.ts:
let seoSv = fs.readFileSync("src/lib/tool-seo-sv.ts", "utf-8");
if (!seoSv.includes("roUrl")) {
  seoSv = seoSv.replace(
    `  const svUrl = \`\${SITE}/sv/verktyg/\${svSlug}\`;`,
    `  const svUrl = \`\${SITE}/sv/verktyg/\${svSlug}\`;\n  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;`
  );
  seoSv = seoSv.replace(
    `        sv: svUrl,`,
    `        sv: svUrl,\n        ro: roUrl,`
  );
  fs.writeFileSync("src/lib/tool-seo-sv.ts", seoSv, "utf-8");
}

// Core pages across all 10 languages:
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/tools/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/about/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/privacy/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/terms/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/es/terminos/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // German
  { file: "src/app/de/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/fr/outils/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/pt/termos/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/it/privacy/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/it/termini/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/nl/tools/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Turkish
  { file: "src/app/tr/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
  // Swedish
  { file: "src/app/sv/page.tsx", after: 'sv: "https://btcco.online/sv",', add: '      ro: "https://btcco.online/ro",' },
  { file: "src/app/sv/verktyg/page.tsx", after: 'sv: "https://btcco.online/sv/verktyg",', add: '      ro: "https://btcco.online/ro/instrumente",' },
  { file: "src/app/sv/om-oss/page.tsx", after: 'sv: "https://btcco.online/sv/om-oss",', add: '      ro: "https://btcco.online/ro/despre-noi",' },
  { file: "src/app/sv/integritetspolicy/page.tsx", after: 'sv: "https://btcco.online/sv/integritetspolicy",', add: '      ro: "https://btcco.online/ro/politica-de-confidentialitate",' },
  { file: "src/app/sv/anvandarvillkor/page.tsx", after: 'sv: "https://btcco.online/sv/anvandarvillkor",', add: '      ro: "https://btcco.online/ro/termeni-si-conditii",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 10 languages with Romanian alternates!");
