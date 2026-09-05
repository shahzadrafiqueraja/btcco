const fs = require("fs");

// 1. src/lib/tool-seo.ts
let seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
seoEn = seoEn.replace(
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`,
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;\n  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`
);
seoEn = seoEn.replace(
  `        it: itUrl,`,
  `        it: itUrl,\n        nl: nlUrl,`
);
fs.writeFileSync("src/lib/tool-seo.ts", seoEn, "utf-8");

// 2. src/lib/tool-seo-es.ts
let seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
seoEs = seoEs.replace(
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`,
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;\n  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`
);
seoEs = seoEs.replace(
  `        it: itUrl,`,
  `        it: itUrl,\n        nl: nlUrl,`
);
fs.writeFileSync("src/lib/tool-seo-es.ts", seoEs, "utf-8");

// 3. src/lib/tool-seo-de.ts
let seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
seoDe = seoDe.replace(
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`,
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;\n  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`
);
seoDe = seoDe.replace(
  `        it: itUrl,`,
  `        it: itUrl,\n        nl: nlUrl,`
);
fs.writeFileSync("src/lib/tool-seo-de.ts", seoDe, "utf-8");

// 4. src/lib/tool-seo-fr.ts
let seoFr = fs.readFileSync("src/lib/tool-seo-fr.ts", "utf-8");
seoFr = seoFr.replace(
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`,
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;\n  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`
);
seoFr = seoFr.replace(
  `        it: itUrl,`,
  `        it: itUrl,\n        nl: nlUrl,`
);
fs.writeFileSync("src/lib/tool-seo-fr.ts", seoFr, "utf-8");

// 5. src/lib/tool-seo-pt.ts
let seoPt = fs.readFileSync("src/lib/tool-seo-pt.ts", "utf-8");
seoPt = seoPt.replace(
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`,
  `  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;\n  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`
);
seoPt = seoPt.replace(
  `        it: itUrl,`,
  `        it: itUrl,\n        nl: nlUrl,`
);
fs.writeFileSync("src/lib/tool-seo-pt.ts", seoPt, "utf-8");

// 6. src/lib/tool-seo-it.ts
let seoIt = fs.readFileSync("src/lib/tool-seo-it.ts", "utf-8");
seoIt = seoIt.replace(
  `  const itUrl = \`\${SITE}/it/strumenti/\${itSlug}\`;`,
  `  const itUrl = \`\${SITE}/it/strumenti/\${itSlug}\`;\n  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`
);
seoIt = seoIt.replace(
  `        it: itUrl,`,
  `        it: itUrl,\n        nl: nlUrl,`
);
fs.writeFileSync("src/lib/tool-seo-it.ts", seoIt, "utf-8");

// 7. Update core pages across EN, ES, DE, FR, PT, IT with nl alternates
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'it: "https://btcco.online/it",', add: '      nl: "https://btcco.online/nl",' },
  { file: "src/app/tools/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      nl: "https://btcco.online/nl/tools",' },
  { file: "src/app/about/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      nl: "https://btcco.online/nl/over-ons",' },
  { file: "src/app/privacy/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      nl: "https://btcco.online/nl/privacy",' },
  { file: "src/app/terms/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      nl: "https://btcco.online/nl/voorwaarden",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'it: "https://btcco.online/it",', add: '      nl: "https://btcco.online/nl",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      nl: "https://btcco.online/nl/tools",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      nl: "https://btcco.online/nl/over-ons",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      nl: "https://btcco.online/nl/privacy",' },
  { file: "src/app/es/terminos/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      nl: "https://btcco.online/nl/voorwaarden",' },
  // German
  { file: "src/app/de/page.tsx", after: 'it: "https://btcco.online/it",', add: '      nl: "https://btcco.online/nl",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      nl: "https://btcco.online/nl/tools",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      nl: "https://btcco.online/nl/over-ons",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      nl: "https://btcco.online/nl/privacy",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      nl: "https://btcco.online/nl/voorwaarden",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'it: "https://btcco.online/it",', add: '      nl: "https://btcco.online/nl",' },
  { file: "src/app/fr/outils/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      nl: "https://btcco.online/nl/tools",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      nl: "https://btcco.online/nl/over-ons",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      nl: "https://btcco.online/nl/privacy",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      nl: "https://btcco.online/nl/voorwaarden",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'it: "https://btcco.online/it",', add: '      nl: "https://btcco.online/nl",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      nl: "https://btcco.online/nl/tools",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      nl: "https://btcco.online/nl/over-ons",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      nl: "https://btcco.online/nl/privacy",' },
  { file: "src/app/pt/termos/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      nl: "https://btcco.online/nl/voorwaarden",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'it: "https://btcco.online/it",', add: '      nl: "https://btcco.online/nl",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      nl: "https://btcco.online/nl/tools",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      nl: "https://btcco.online/nl/over-ons",' },
  { file: "src/app/it/privacy/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      nl: "https://btcco.online/nl/privacy",' },
  { file: "src/app/it/termini/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      nl: "https://btcco.online/nl/voorwaarden",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 6 languages with Dutch alternates!");