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
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  c = c.replace(
    `  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;`,
    `  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;\n  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;`
  );
  c = c.replace(
    `        tr: trUrl,`,
    `        tr: trUrl,\n        sv: svUrl,`
  );
  fs.writeFileSync(reg, c, "utf-8");
}

// In tool-seo-tr.ts:
let seoTr = fs.readFileSync("src/lib/tool-seo-tr.ts", "utf-8");
seoTr = seoTr.replace(
  `  const trUrl = \`\${SITE}/tr/araclar/\${trSlug}\`;`,
  `  const trUrl = \`\${SITE}/tr/araclar/\${trSlug}\`;\n  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;`
);
seoTr = seoTr.replace(
  `        tr: trUrl,`,
  `        tr: trUrl,\n        sv: svUrl,`
);
fs.writeFileSync("src/lib/tool-seo-tr.ts", seoTr, "utf-8");

// Core pages across all 9 languages:
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/tools/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/about/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/privacy/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/terms/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/es/terminos/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // German
  { file: "src/app/de/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/fr/outils/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/pt/termos/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/it/privacy/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/it/termini/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/nl/tools/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
  // Turkish
  { file: "src/app/tr/page.tsx", after: 'tr: "https://btcco.online/tr",', add: '      sv: "https://btcco.online/sv",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'tr: "https://btcco.online/tr/araclar",', add: '      sv: "https://btcco.online/sv/verktyg",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'tr: "https://btcco.online/tr/hakkimizda",', add: '      sv: "https://btcco.online/sv/om-oss",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'tr: "https://btcco.online/tr/gizlilik",', add: '      sv: "https://btcco.online/sv/integritetspolicy",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'tr: "https://btcco.online/tr/kosullar",', add: '      sv: "https://btcco.online/sv/anvandarvillkor",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 9 languages with Swedish alternates!");