const fs = require("fs");

// 1. src/lib/tool-seo.ts
let seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
seoEn = seoEn.replace(
  `  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;`,
  `  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;\n  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;`
);
seoEn = seoEn.replace(
  `        de: deUrl,`,
  `        de: deUrl,\n        fr: frUrl,`
);
fs.writeFileSync("src/lib/tool-seo.ts", seoEn, "utf-8");

// 2. src/lib/tool-seo-es.ts
let seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
seoEs = seoEs.replace(
  `  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;`,
  `  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;\n  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;`
);
seoEs = seoEs.replace(
  `        de: deUrl,`,
  `        de: deUrl,\n        fr: frUrl,`
);
fs.writeFileSync("src/lib/tool-seo-es.ts", seoEs, "utf-8");

// 3. src/lib/tool-seo-de.ts
let seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
seoDe = seoDe.replace(
  `  const deUrl = \`\${SITE}/de/werkzeuge/\${deSlug}\`;`,
  `  const deUrl = \`\${SITE}/de/werkzeuge/\${deSlug}\`;\n  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;`
);
seoDe = seoDe.replace(
  `        de: deUrl,`,
  `        de: deUrl,\n        fr: frUrl,`
);
fs.writeFileSync("src/lib/tool-seo-de.ts", seoDe, "utf-8");

// 4. Update core pages in EN, ES, DE with fr links
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'de: "https://btcco.online/de",', add: '      fr: "https://btcco.online/fr",' },
  { file: "src/app/tools/page.tsx", after: 'de: "https://btcco.online/de/werkzeuge",', add: '      fr: "https://btcco.online/fr/outils",' },
  { file: "src/app/about/page.tsx", after: 'de: "https://btcco.online/de/ueber-uns",', add: '      fr: "https://btcco.online/fr/a-propos",' },
  { file: "src/app/privacy/page.tsx", after: 'de: "https://btcco.online/de/datenschutz",', add: '      fr: "https://btcco.online/fr/confidentialite",' },
  { file: "src/app/terms/page.tsx", after: 'de: "https://btcco.online/de/nutzungsbedingungen",', add: '      fr: "https://btcco.online/fr/conditions",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'de: "https://btcco.online/de",', add: '      fr: "https://btcco.online/fr",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'de: "https://btcco.online/de/werkzeuge",', add: '      fr: "https://btcco.online/fr/outils",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'de: "https://btcco.online/de/ueber-uns",', add: '      fr: "https://btcco.online/fr/a-propos",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'de: "https://btcco.online/de/datenschutz",', add: '      fr: "https://btcco.online/fr/confidentialite",' },
  { file: "src/app/es/terminos/page.tsx", after: 'de: "https://btcco.online/de/nutzungsbedingungen",', add: '      fr: "https://btcco.online/fr/conditions",' },
  // German
  { file: "src/app/de/page.tsx", after: 'de: "https://btcco.online/de",', add: '      fr: "https://btcco.online/fr",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'de: "https://btcco.online/de/werkzeuge",', add: '      fr: "https://btcco.online/fr/outils",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'de: "https://btcco.online/de/ueber-uns",', add: '      fr: "https://btcco.online/fr/a-propos",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'de: "https://btcco.online/de/datenschutz",', add: '      fr: "https://btcco.online/fr/confidentialite",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'de: "https://btcco.online/de/nutzungsbedingungen",', add: '      fr: "https://btcco.online/fr/conditions",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across EN, ES, DE with French alternates!");