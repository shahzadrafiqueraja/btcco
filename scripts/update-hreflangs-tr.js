const fs = require("fs");

const registries = [
  "src/lib/tool-seo.ts",
  "src/lib/tool-seo-es.ts",
  "src/lib/tool-seo-de.ts",
  "src/lib/tool-seo-fr.ts",
  "src/lib/tool-seo-pt.ts",
  "src/lib/tool-seo-it.ts",
  "src/lib/tool-seo-nl.ts",
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  c = c.replace(
    `  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;`,
    `  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;\n  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;`
  );
  c = c.replace(
    `        pl: plUrl,`,
    `        pl: plUrl,\n        tr: trUrl,`
  );
  fs.writeFileSync(reg, c, "utf-8");
}

// In tool-seo-pl.ts:
let seoPl = fs.readFileSync("src/lib/tool-seo-pl.ts", "utf-8");
seoPl = seoPl.replace(
  `  const plUrl = \`\${SITE}/pl/narzedzia/\${plSlug}\`;`,
  `  const plUrl = \`\${SITE}/pl/narzedzia/\${plSlug}\`;\n  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;`
);
seoPl = seoPl.replace(
  `        pl: plUrl,`,
  `        pl: plUrl,\n        tr: trUrl,`
);
fs.writeFileSync("src/lib/tool-seo-pl.ts", seoPl, "utf-8");

// Core pages across all 8 languages:
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/tools/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/about/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/privacy/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/terms/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/es/terminos/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // German
  { file: "src/app/de/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/fr/outils/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/pt/termos/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/it/privacy/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/it/termini/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'pl: "https://btcco.online/pl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/nl/tools/page.tsx", after: 'pl: "https://btcco.online/pl/narzedzia",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'pl: "https://btcco.online/pl/o-nas",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'pl: "https://btcco.online/pl/prywatnosc",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'pl: "https://btcco.online/pl/regulamin",', add: '      tr: "https://btcco.online/tr/kosullar",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'nl: "https://btcco.online/nl",', add: '      tr: "https://btcco.online/tr",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'nl: "https://btcco.online/nl/tools",', add: '      tr: "https://btcco.online/tr/araclar",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'nl: "https://btcco.online/nl/over-ons",', add: '      tr: "https://btcco.online/tr/hakkimizda",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'nl: "https://btcco.online/nl/privacy",', add: '      tr: "https://btcco.online/tr/gizlilik",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'nl: "https://btcco.online/nl/voorwaarden",', add: '      tr: "https://btcco.online/tr/kosullar",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across all 8 languages with Turkish alternates!");