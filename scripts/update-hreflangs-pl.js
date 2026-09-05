const fs = require("fs");

// 1. src/lib/tool-seo.ts
let seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
seoEn = seoEn.replace(
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`,
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoEn = seoEn.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo.ts", seoEn, "utf-8");

// 2. src/lib/tool-seo-es.ts
let seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
seoEs = seoEs.replace(
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`,
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoEs = seoEs.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo-es.ts", seoEs, "utf-8");

// 3. src/lib/tool-seo-de.ts
let seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
seoDe = seoDe.replace(
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`,
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoDe = seoDe.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo-de.ts", seoDe, "utf-8");

// 4. src/lib/tool-seo-fr.ts
let seoFr = fs.readFileSync("src/lib/tool-seo-fr.ts", "utf-8");
seoFr = seoFr.replace(
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`,
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoFr = seoFr.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo-fr.ts", seoFr, "utf-8");

// 5. src/lib/tool-seo-pt.ts
let seoPt = fs.readFileSync("src/lib/tool-seo-pt.ts", "utf-8");
seoPt = seoPt.replace(
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`,
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoPt = seoPt.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo-pt.ts", seoPt, "utf-8");

// 6. src/lib/tool-seo-it.ts
let seoIt = fs.readFileSync("src/lib/tool-seo-it.ts", "utf-8");
seoIt = seoIt.replace(
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;`,
  `  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoIt = seoIt.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo-it.ts", seoIt, "utf-8");

// 7. src/lib/tool-seo-nl.ts
let seoNl = fs.readFileSync("src/lib/tool-seo-nl.ts", "utf-8");
seoNl = seoNl.replace(
  `  const nlUrl = \`\${SITE}/nl/tools/\${nlSlug}\`;`,
  `  const nlUrl = \`\${SITE}/nl/tools/\${nlSlug}\`;\n  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`
);
seoNl = seoNl.replace(
  `        nl: nlUrl,`,
  `        nl: nlUrl,\n        pl: plUrl,`
);
fs.writeFileSync("src/lib/tool-seo-nl.ts", seoNl, "utf-8");

// 8. Update core pages across EN, ES, DE, FR, PT, IT, NL with pl alternates
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/tools/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/about/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/privacy/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/terms/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      pl: "https://btcco.online/pl/regulamin",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/es/terminos/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      pl: "https://btcco.online/pl/regulamin",' },
  // German
  { file: "src/app/de/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      pl: "https://btcco.online/pl/regulamin",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/fr/outils/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      pl: "https://btcco.online/pl/regulamin",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/pt/termos/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      pl: "https://btcco.online/pl/regulamin",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/it/privacy/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/it/termini/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      pl: "https://btcco.online/pl/regulamin",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'it: "https://btcco.online/it",', add: '      pl: "https://btcco.online/pl",' },
  { file: "src/app/nl/tools/page.tsx", after: 'it: "https://btcco.online/it/strumenti",', add: '      pl: "https://btcco.online/pl/narzedzia",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'it: "https://btcco.online/it/chi-siamo",', add: '      pl: "https://btcco.online/pl/o-nas",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'it: "https://btcco.online/it/privacy",', add: '      pl: "https://btcco.online/pl/prywatnosc",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'it: "https://btcco.online/it/termini",', add: '      pl: "https://btcco.online/pl/regulamin",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 7 languages with Polish alternates!");