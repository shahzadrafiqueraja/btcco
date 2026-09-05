const fs = require("fs");

// 1. Update the 13 registries (en through ru)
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
  "src/lib/tool-seo-id.ts",
  "src/lib/tool-seo-ru.ts",
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  if (!c.includes("viUrl")) {
    c = c.replace(
      `  const ukUrl = mapping ? \`\${SITE}/uk/instrumenty/\${mapping.ukSlug}\` : \`\${SITE}/uk/instrumenty\`;`,
      `  const ukUrl = mapping ? \`\${SITE}/uk/instrumenty/\${mapping.ukSlug}\` : \`\${SITE}/uk/instrumenty\`;\n  const viUrl = mapping ? \`\${SITE}/vi/cong-cu/\${mapping.viSlug}\` : \`\${SITE}/vi/cong-cu\`;`
    );
    c = c.replace(
      `        uk: ukUrl,`,
      `        uk: ukUrl,\n        vi: viUrl,`
    );
    fs.writeFileSync(reg, c, "utf-8");
  }
}

// In tool-seo-uk.ts:
let seoUk = fs.readFileSync("src/lib/tool-seo-uk.ts", "utf-8");
if (!seoUk.includes("viUrl")) {
  seoUk = seoUk.replace(
    `  const ukUrl = \`\${SITE}/uk/instrumenty/\${ukSlug}\`;`,
    `  const ukUrl = \`\${SITE}/uk/instrumenty/\${ukSlug}\`;\n  const viUrl = mapping ? \`\${SITE}/vi/cong-cu/\${mapping.viSlug}\` : \`\${SITE}/vi/cong-cu\`;`
  );
  seoUk = seoUk.replace(
    `        uk: ukUrl,`,
    `        uk: ukUrl,\n        vi: viUrl,`
  );
  fs.writeFileSync("src/lib/tool-seo-uk.ts", seoUk, "utf-8");
}

// 2. Core pages across all 14 languages (70 pages)
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/tools/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/about/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/privacy/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/terms/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Spanish
  { file: "src/app/es/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/es/terminos/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // German
  { file: "src/app/de/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // French
  { file: "src/app/fr/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/fr/outils/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/pt/termos/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Italian
  { file: "src/app/it/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/it/privacy/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/it/termini/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Dutch
  { file: "src/app/nl/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/nl/tools/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Polish
  { file: "src/app/pl/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Turkish
  { file: "src/app/tr/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Swedish
  { file: "src/app/sv/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/sv/verktyg/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/sv/om-oss/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/sv/integritetspolicy/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/sv/anvandarvillkor/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Romanian
  { file: "src/app/ro/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/ro/instrumente/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/ro/despre-noi/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/ro/politica-de-confidentialitate/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/ro/termeni-si-conditii/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Indonesian
  { file: "src/app/id/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/id/alat/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/id/tentang-kami/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/id/kebijakan-privasi/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/id/syarat-ketentuan/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Russian
  { file: "src/app/ru/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/ru/instrumenty/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/ru/o-nas/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/ru/politika-konfidencialnosti/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/ru/usloviya-ispolzovaniya/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
  // Ukrainian
  { file: "src/app/uk/page.tsx", after: 'uk: "https://btcco.online/uk",', add: '      vi: "https://btcco.online/vi",' },
  { file: "src/app/uk/instrumenty/page.tsx", after: 'uk: "https://btcco.online/uk/instrumenty",', add: '      vi: "https://btcco.online/vi/cong-cu",' },
  { file: "src/app/uk/pro-nas/page.tsx", after: 'uk: "https://btcco.online/uk/pro-nas",', add: '      vi: "https://btcco.online/vi/ve-chung-toi",' },
  { file: "src/app/uk/polityka-konfidentsiinosti/page.tsx", after: 'uk: "https://btcco.online/uk/polityka-konfidentsiinosti",', add: '      vi: "https://btcco.online/vi/chinh-sach-bao-mat",' },
  { file: "src/app/uk/umovy-vykorystannya/page.tsx", after: 'uk: "https://btcco.online/uk/umovy-vykorystannya",', add: '      vi: "https://btcco.online/vi/dieu-khoan-su-dung",' },
];

for (const cfg of coreConfigs) {
  if (!fs.existsSync(cfg.file)) {
    console.error("File does not exist:", cfg.file);
    continue;
  }
  let c = fs.readFileSync(cfg.file, "utf-8");
  if (!c.includes('vi: "https://btcco.online/vi')) {
    c = c.replace(cfg.after, `${cfg.after}\n${cfg.add}`);
    fs.writeFileSync(cfg.file, c, "utf-8");
  }
}

console.log("Successfully updated 15-way reciprocal hreflangs across all 14 registries and 70 core pages!");
