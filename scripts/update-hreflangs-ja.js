const fs = require("fs");

// 1. Update the 15 registries (en through vi)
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
  "src/lib/tool-seo-uk.ts",
  "src/lib/tool-seo-vi.ts",
];

for (const reg of registries) {
  let c = fs.readFileSync(reg, "utf-8");
  if (!c.includes("jaUrl")) {
    if (c.includes("const viUrl = `")) {
      // In tool-seo-vi.ts
      c = c.replace(
        `  const viUrl = \`\${SITE}/vi/cong-cu/\${viSlug}\`;`,
        `  const viUrl = \`\${SITE}/vi/cong-cu/\${viSlug}\`;\n  const jaUrl = mapping ? \`\${SITE}/ja/tsuru/\${mapping.jaSlug}\` : \`\${SITE}/ja/tsuru\`;`
      );
    } else {
      c = c.replace(
        `  const viUrl = mapping ? \`\${SITE}/vi/cong-cu/\${mapping.viSlug}\` : \`\${SITE}/vi/cong-cu\`;`,
        `  const viUrl = mapping ? \`\${SITE}/vi/cong-cu/\${mapping.viSlug}\` : \`\${SITE}/vi/cong-cu\`;\n  const jaUrl = mapping ? \`\${SITE}/ja/tsuru/\${mapping.jaSlug}\` : \`\${SITE}/ja/tsuru\`;`
      );
    }
    c = c.replace(
      `        vi: viUrl,`,
      `        vi: viUrl,\n        ja: jaUrl,`
    );
    fs.writeFileSync(reg, c, "utf-8");
    console.log(`Updated registry: ${reg}`);
  }
}

// 2. Core pages across all 15 languages (75 pages)
const coreConfigs = [
  // English
  { file: "src/app/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/tools/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/about/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/privacy/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/terms/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Spanish
  { file: "src/app/es/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/es/herramientas/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/es/sobre-nosotros/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/es/privacidad/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/es/terminos/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // German
  { file: "src/app/de/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/de/werkzeuge/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/de/ueber-uns/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/de/datenschutz/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/de/nutzungsbedingungen/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // French
  { file: "src/app/fr/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/fr/outils/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/fr/a-propos/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/fr/confidentialite/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/fr/conditions/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Portuguese
  { file: "src/app/pt/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/pt/ferramentas/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/pt/sobre-nos/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/pt/privacidade/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/pt/termos/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Italian
  { file: "src/app/it/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/it/strumenti/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/it/chi-siamo/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/it/privacy/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/it/termini/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Dutch
  { file: "src/app/nl/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/nl/tools/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/nl/over-ons/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/nl/privacy/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/nl/voorwaarden/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Polish
  { file: "src/app/pl/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/pl/narzedzia/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/pl/o-nas/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/pl/prywatnosc/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/pl/regulamin/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Turkish
  { file: "src/app/tr/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/tr/araclar/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/tr/hakkimizda/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/tr/gizlilik/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/tr/kosullar/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Swedish
  { file: "src/app/sv/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/sv/verktyg/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/sv/om-oss/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/sv/integritetspolicy/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/sv/anvandarvillkor/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Romanian
  { file: "src/app/ro/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/ro/instrumente/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/ro/despre-noi/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/ro/politica-de-confidentialitate/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/ro/termeni-si-conditii/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Indonesian
  { file: "src/app/id/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/id/alat/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/id/tentang-kami/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/id/kebijakan-privasi/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/id/syarat-ketentuan/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Russian
  { file: "src/app/ru/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/ru/instrumenty/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/ru/o-nas/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/ru/politika-konfidencialnosti/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/ru/usloviya-ispolzovaniya/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Ukrainian
  { file: "src/app/uk/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/uk/instrumenty/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/uk/pro-nas/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/uk/polityka-konfidentsiinosti/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/uk/umovy-vykorystannya/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },

  // Vietnamese
  { file: "src/app/vi/page.tsx", after: 'vi: "https://btcco.online/vi",', add: '      ja: "https://btcco.online/ja",' },
  { file: "src/app/vi/cong-cu/page.tsx", after: 'vi: "https://btcco.online/vi/cong-cu",', add: '      ja: "https://btcco.online/ja/tsuru",' },
  { file: "src/app/vi/ve-chung-toi/page.tsx", after: 'vi: "https://btcco.online/vi/ve-chung-toi",', add: '      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",' },
  { file: "src/app/vi/chinh-sach-bao-mat/page.tsx", after: 'vi: "https://btcco.online/vi/chinh-sach-bao-mat",', add: '      ja: "https://btcco.online/ja/puraibasi-porisi",' },
  { file: "src/app/vi/dieu-khoan-su-dung/page.tsx", after: 'vi: "https://btcco.online/vi/dieu-khoan-su-dung",', add: '      ja: "https://btcco.online/ja/riyou-kiyaku",' },
];

for (const cfg of coreConfigs) {
  if (!fs.existsSync(cfg.file)) {
    console.error("File does not exist:", cfg.file);
    continue;
  }
  let c = fs.readFileSync(cfg.file, "utf-8");
  if (!c.includes('ja: "https://btcco.online/ja')) {
    c = c.replace(cfg.after, `${cfg.after}\n${cfg.add}`);
    fs.writeFileSync(cfg.file, c, "utf-8");
    console.log(`Updated core page: ${cfg.file}`);
  }
}

console.log("Successfully updated 16-way reciprocal hreflangs across all 15 registries and 75 core pages!");
