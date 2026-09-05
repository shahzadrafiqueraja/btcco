const fs = require("fs");

// 1. src/lib/tool-seo.ts
let seoEn = fs.readFileSync("src/lib/tool-seo.ts", "utf-8");
seoEn = seoEn.replace(
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`,
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;\n  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`
);
seoEn = seoEn.replace(
  `        pt: ptUrl,`,
  `        pt: ptUrl,\n        it: itUrl,`
);
fs.writeFileSync("src/lib/tool-seo.ts", seoEn, "utf-8");

// 2. src/lib/tool-seo-es.ts
let seoEs = fs.readFileSync("src/lib/tool-seo-es.ts", "utf-8");
seoEs = seoEs.replace(
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`,
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;\n  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`
);
seoEs = seoEs.replace(
  `        pt: ptUrl,`,
  `        pt: ptUrl,\n        it: itUrl,`
);
fs.writeFileSync("src/lib/tool-seo-es.ts", seoEs, "utf-8");

// 3. src/lib/tool-seo-de.ts
let seoDe = fs.readFileSync("src/lib/tool-seo-de.ts", "utf-8");
seoDe = seoDe.replace(
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`,
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;\n  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`
);
seoDe = seoDe.replace(
  `        pt: ptUrl,`,
  `        pt: ptUrl,\n        it: itUrl,`
);
fs.writeFileSync("src/lib/tool-seo-de.ts", seoDe, "utf-8");

// 4. src/lib/tool-seo-fr.ts
let seoFr = fs.readFileSync("src/lib/tool-seo-fr.ts", "utf-8");
seoFr = seoFr.replace(
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;`,
  `  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;\n  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`
);
seoFr = seoFr.replace(
  `        pt: ptUrl,`,
  `        pt: ptUrl,\n        it: itUrl,`
);
fs.writeFileSync("src/lib/tool-seo-fr.ts", seoFr, "utf-8");

// 5. src/lib/tool-seo-pt.ts
let seoPt = fs.readFileSync("src/lib/tool-seo-pt.ts", "utf-8");
seoPt = seoPt.replace(
  `  const ptUrl = \`\${SITE}/pt/ferramentas/\${ptSlug}\`;`,
  `  const ptUrl = \`\${SITE}/pt/ferramentas/\${ptSlug}\`;\n  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;`
);
seoPt = seoPt.replace(
  `        pt: ptUrl,`,
  `        pt: ptUrl,\n        it: itUrl,`
);
fs.writeFileSync("src/lib/tool-seo-pt.ts", seoPt, "utf-8");

// 6. Update core pages across EN, ES, DE, FR, PT with it alternates
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'pt: "https://btcco.online/pt",', add: '      it: "https://btcco.online/it",' },
  { file: "src/app/tools/page.tsx", after: 'pt: "https://btcco.online/pt/ferramentas",', add: '      it: "https://btcco.online/it/strumenti",' },
  { file: "src/app/about/page.tsx", after: 'pt: "https://btcco.online/pt/sobre-nos",', add: '      it: "https://btcco.online/it/chi-siamo",' },
  { file: "src/app/privacy/page.tsx", after: 'pt: "https://btcco.online/pt/privacidade",', add: '      it: "https://btcco.online/it/privacy",' },
  { file: "src/app/terms/page.tsx", after: 'pt: "https://btcco.online/pt/termos",', add: '      it: "https://btcco.online/it/termini",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'pt: "https://btcco.online/pt",', add: '      it: "https://btcco.online/it",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'pt: "https://btcco.online/pt/ferramentas",', add: '      it: "https://btcco.online/it/strumenti",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'pt: "https://btcco.online/pt/sobre-nos",', add: '      it: "https://btcco.online/it/chi-siamo",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'pt: "https://btcco.online/pt/privacidade",', add: '      it: "https://btcco.online/it/privacy",' },
  { file: "src/app/es/terminos/page.tsx", after: 'pt: "https://btcco.online/pt/termos",', add: '      it: "https://btcco.online/it/termini",' },
  // German
  { file: "src/app/de/page.tsx", after: 'pt: "https://btcco.online/pt",', add: '      it: "https://btcco.online/it",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'pt: "https://btcco.online/pt/ferramentas",', add: '      it: "https://btcco.online/it/strumenti",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'pt: "https://btcco.online/pt/sobre-nos",', add: '      it: "https://btcco.online/it/chi-siamo",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'pt: "https://btcco.online/pt/privacidade",', add: '      it: "https://btcco.online/it/privacy",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'pt: "https://btcco.online/pt/termos",', add: '      it: "https://btcco.online/it/termini",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'pt: "https://btcco.online/pt",', add: '      it: "https://btcco.online/it",' },
  { file: "src/app/fr/outils/page.tsx", after: 'pt: "https://btcco.online/pt/ferramentas",', add: '      it: "https://btcco.online/it/strumenti",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'pt: "https://btcco.online/pt/sobre-nos",', add: '      it: "https://btcco.online/it/chi-siamo",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'pt: "https://btcco.online/pt/privacidade",', add: '      it: "https://btcco.online/it/privacy",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'pt: "https://btcco.online/pt/termos",', add: '      it: "https://btcco.online/it/termini",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'pt: "https://btcco.online/pt",', add: '      it: "https://btcco.online/it",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'pt: "https://btcco.online/pt/ferramentas",', add: '      it: "https://btcco.online/it/strumenti",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'pt: "https://btcco.online/pt/sobre-nos",', add: '      it: "https://btcco.online/it/chi-siamo",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'pt: "https://btcco.online/pt/privacidade",', add: '      it: "https://btcco.online/it/privacy",' },
  { file: "src/app/pt/termos/page.tsx", after: 'pt: "https://btcco.online/pt/termos",', add: '      it: "https://btcco.online/it/termini",' },
];

for (const c of coreConfigs) {
  let fileContent = fs.readFileSync(c.file, "utf-8");
  if (!fileContent.includes(c.add)) {
    fileContent = fileContent.replace(c.after, `${c.after}\n${c.add}`);
    fs.writeFileSync(c.file, fileContent, "utf-8");
  }
}

console.log("Updated SEO registries and core pages across EN, ES, DE, FR, PT with Italian alternates!");