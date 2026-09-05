const fs = require("fs");

// 1. src/lib/tool-seo.ts
let seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
seoEn = seoEn.replace(
  `  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;`,
  `  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;\n  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`
);
seoEn = seoEn.replace(
  `        fr: frUrl,`,
  `        fr: frUrl,\n        pt: ptUrl,`
);
fs.writeFileSync("src/lib/tool-seo.ts", seoEn, "utf-8");

// 2. src/lib/tool-seo-es.ts
let seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
seoEs = seoEs.replace(
  `  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;`,
  `  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;\n  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`
);
seoEs = seoEs.replace(
  `        fr: frUrl,`,
  `        fr: frUrl,\n        pt: ptUrl,`
);
fs.writeFileSync("src/lib/tool-seo-es.ts", seoEs, "utf-8");

// 3. src/lib/tool-seo-de.ts
let seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
seoDe = seoDe.replace(
  `  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;`,
  `  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;\n  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`
);
seoDe = seoDe.replace(
  `        fr: frUrl,`,
  `        fr: frUrl,\n        pt: ptUrl,`
);
fs.writeFileSync("src/lib/tool-seo-de.ts", seoDe, "utf-8");

// 4. src/lib/tool-seo-fr.ts
let seoFr = fs.readFileSync("src/lib/tool-seo-fr.ts", "utf-8");
seoFr = seoFr.replace(
  `  const frUrl = \`\${SITE}/fr/outils/\${frSlug}\`;`,
  `  const frUrl = \`\${SITE}/fr/outils/\${frSlug}\`;\n  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`
);
seoFr = seoFr.replace(
  `        fr: frUrl,`,
  `        fr: frUrl,\n        pt: ptUrl,`
);
fs.writeFileSync("src/lib/tool-seo-fr.ts", seoFr, "utf-8");

// 5. Update core pages in EN, ES, DE, FR with pt links
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'fr: "https://btcco.online/fr",', add: '      pt: "https://btcco.online/pt",' },
  { file: "src/app/tools/page.tsx", after: 'fr: "https://btcco.online/fr/outils",', add: '      pt: "https://btcco.online/pt/ferramentas",' },
  { file: "src/app/about/page.tsx", after: 'fr: "https://btcco.online/fr/a-propos",', add: '      pt: "https://btcco.online/pt/sobre-nos",' },
  { file: "src/app/privacy/page.tsx", after: 'fr: "https://btcco.online/fr/confidentialite",', add: '      pt: "https://btcco.online/pt/privacidade",' },
  { file: "src/app/terms/page.tsx", after: 'fr: "https://btcco.online/fr/conditions",', add: '      pt: "https://btcco.online/pt/termos",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'fr: "https://btcco.online/fr",', add: '      pt: "https://btcco.online/pt",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'fr: "https://btcco.online/fr/outils",', add: '      pt: "https://btcco.online/pt/ferramentas",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'fr: "https://btcco.online/fr/a-propos",', add: '      pt: "https://btcco.online/pt/sobre-nos",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'fr: "https://btcco.online/fr/confidentialite",', add: '      pt: "https://btcco.online/pt/privacidade",' },
  { file: "src/app/es/terminos/page.tsx", after: 'fr: "https://btcco.online/fr/conditions",', add: '      pt: "https://btcco.online/pt/termos",' },
  // German
  { file: "src/app/de/page.tsx", after: 'fr: "https://btcco.online/fr",', add: '      pt: "https://btcco.online/pt",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'fr: "https://btcco.online/fr/outils",', add: '      pt: "https://btcco.online/pt/ferramentas",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'fr: "https://btcco.online/fr/a-propos",', add: '      pt: "https://btcco.online/pt/sobre-nos",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'fr: "https://btcco.online/fr/confidentialite",', add: '      pt: "https://btcco.online/pt/privacidade",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'fr: "https://btcco.online/fr/conditions",', add: '      pt: "https://btcco.online/pt/termos",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'fr: "https://btcco.online/fr",', add: '      pt: "https://btcco.online/pt",' },
  { file: "src/app/fr/outils/page.tsx", after: 'fr: "https://btcco.online/fr/outils",', add: '      pt: "https://btcco.online/pt/ferramentas",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'fr: "https://btcco.online/fr/a-propos",', add: '      pt: "https://btcco.online/pt/sobre-nos",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'fr: "https://btcco.online/fr/confidentialite",', add: '      pt: "https://btcco.online/pt/privacidade",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'fr: "https://btcco.online/fr/conditions",', add: '      pt: "https://btcco.online/pt/termos",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across EN, ES, DE, FR with Portuguese alternates!");