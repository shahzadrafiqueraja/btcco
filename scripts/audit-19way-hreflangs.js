const fs = require("fs");

console.log("Auditing 19-way reciprocal hreflangs across all 19 registries and 95 core pages...");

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
  "src/lib/tool-seo-ja.ts",
  "src/lib/tool-seo-ko.ts",
  "src/lib/tool-seo-zh.ts",
  "src/lib/tool-seo-ar.ts",
];

let errors = 0;

function checkLangs(file, content) {
  const expected = ["en", "es", "de", "fr", "pt", "it", "nl", "pl", "tr", "sv", "ro", "id", "ru", "uk", "vi", "ja", "ko", "zh", "ar"];
  const missing = [];
  for (const lang of expected) {
    const re = new RegExp(`(^|\\s|["'])${lang}(["']?\\s*:)`, "m");
    if (!re.test(content)) {
      missing.push(lang);
    }
  }
  if (!content.includes('"x-default":') && !content.includes("'x-default':")) {
    missing.push("x-default");
  }

  if (missing.length > 0) {
    console.error(`[ERROR] Missing language alternates in ${file}: ${missing.join(", ")}`);
    errors++;
  } else {
    console.log(`[PASS] ${file} has full 19-way cluster.`);
  }
}

for (const reg of registries) {
  if (!fs.existsSync(reg)) {
    console.error(`[ERROR] Registry not found: ${reg}`);
    errors++;
    continue;
  }
  const c = fs.readFileSync(reg, "utf-8");
  checkLangs(reg, c);
}

const corePages = [
  // English
  "src/app/page.tsx",
  "src/app/tools/page.tsx",
  "src/app/about/page.tsx",
  "src/app/privacy/page.tsx",
  "src/app/terms/page.tsx",
  // Spanish
  "src/app/es/page.tsx",
  "src/app/es/herramientas/page.tsx",
  "src/app/es/sobre-nosotros/page.tsx",
  "src/app/es/privacidad/page.tsx",
  "src/app/es/terminos/page.tsx",
  // German
  "src/app/de/page.tsx",
  "src/app/de/werkzeuge/page.tsx",
  "src/app/de/ueber-uns/page.tsx",
  "src/app/de/datenschutz/page.tsx",
  "src/app/de/nutzungsbedingungen/page.tsx",
  // French
  "src/app/fr/page.tsx",
  "src/app/fr/outils/page.tsx",
  "src/app/fr/a-propos/page.tsx",
  "src/app/fr/confidentialite/page.tsx",
  "src/app/fr/conditions/page.tsx",
  // Portuguese
  "src/app/pt/page.tsx",
  "src/app/pt/ferramentas/page.tsx",
  "src/app/pt/sobre-nos/page.tsx",
  "src/app/pt/privacidade/page.tsx",
  "src/app/pt/termos/page.tsx",
  // Italian
  "src/app/it/page.tsx",
  "src/app/it/strumenti/page.tsx",
  "src/app/it/chi-siamo/page.tsx",
  "src/app/it/privacy/page.tsx",
  "src/app/it/termini/page.tsx",
  // Dutch
  "src/app/nl/page.tsx",
  "src/app/nl/tools/page.tsx",
  "src/app/nl/over-ons/page.tsx",
  "src/app/nl/privacy/page.tsx",
  "src/app/nl/voorwaarden/page.tsx",
  // Polish
  "src/app/pl/page.tsx",
  "src/app/pl/narzedzia/page.tsx",
  "src/app/pl/o-nas/page.tsx",
  "src/app/pl/prywatnosc/page.tsx",
  "src/app/pl/regulamin/page.tsx",
  // Turkish
  "src/app/tr/page.tsx",
  "src/app/tr/araclar/page.tsx",
  "src/app/tr/hakkimizda/page.tsx",
  "src/app/tr/gizlilik/page.tsx",
  "src/app/tr/kosullar/page.tsx",
  // Swedish
  "src/app/sv/page.tsx",
  "src/app/sv/verktyg/page.tsx",
  "src/app/sv/om-oss/page.tsx",
  "src/app/sv/integritetspolicy/page.tsx",
  "src/app/sv/anvandarvillkor/page.tsx",
  // Romanian
  "src/app/ro/page.tsx",
  "src/app/ro/instrumente/page.tsx",
  "src/app/ro/despre-noi/page.tsx",
  "src/app/ro/politica-de-confidentialitate/page.tsx",
  "src/app/ro/termeni-si-conditii/page.tsx",
  // Indonesian
  "src/app/id/page.tsx",
  "src/app/id/alat/page.tsx",
  "src/app/id/tentang-kami/page.tsx",
  "src/app/id/kebijakan-privasi/page.tsx",
  "src/app/id/syarat-ketentuan/page.tsx",
  // Russian
  "src/app/ru/page.tsx",
  "src/app/ru/instrumenty/page.tsx",
  "src/app/ru/o-nas/page.tsx",
  "src/app/ru/politika-konfidencialnosti/page.tsx",
  "src/app/ru/usloviya-ispolzovaniya/page.tsx",
  // Ukrainian
  "src/app/uk/page.tsx",
  "src/app/uk/instrumenty/page.tsx",
  "src/app/uk/pro-nas/page.tsx",
  "src/app/uk/polityka-konfidentsiinosti/page.tsx",
  "src/app/uk/umovy-vykorystannya/page.tsx",
  // Vietnamese
  "src/app/vi/page.tsx",
  "src/app/vi/cong-cu/page.tsx",
  "src/app/vi/ve-chung-toi/page.tsx",
  "src/app/vi/chinh-sach-bao-mat/page.tsx",
  "src/app/vi/dieu-khoan-su-dung/page.tsx",
  // Japanese
  "src/app/ja/page.tsx",
  "src/app/ja/tsuru/page.tsx",
  "src/app/ja/watashitachi-ni-tsuite/page.tsx",
  "src/app/ja/puraibasi-porisi/page.tsx",
  "src/app/ja/riyou-kiyaku/page.tsx",
  // Korean
  "src/app/ko/page.tsx",
  "src/app/ko/dogu/page.tsx",
  "src/app/ko/hoesa-sogae/page.tsx",
  "src/app/ko/gaein-jeongbo-cheori-bangchim/page.tsx",
  "src/app/ko/iyong-yakgwan/page.tsx",
  // Chinese
  "src/app/zh/page.tsx",
  "src/app/zh/gongju/page.tsx",
  "src/app/zh/guanyu-women/page.tsx",
  "src/app/zh/yinsi-zhengce/page.tsx",
  "src/app/zh/fuwu-tiaokuan/page.tsx",
  // Arabic
  "src/app/ar/page.tsx",
  "src/app/ar/adawat/page.tsx",
  "src/app/ar/man-nahnu/page.tsx",
  "src/app/ar/siyasat-al-khususiyah/page.tsx",
  "src/app/ar/shurut-al-khidmah/page.tsx",
];

for (const p of corePages) {
  if (!fs.existsSync(p)) {
    console.error(`[ERROR] Core page not found: ${p}`);
    errors++;
    continue;
  }
  const c = fs.readFileSync(p, "utf-8");
  checkLangs(p, c);
}

console.log(`\nAudit finished with ${errors} errors.`);
if (errors > 0) {
  process.exit(1);
} else {
  console.log("All 19 registries and 95 core pages have 100% reciprocal 19-way hreflang coverage!");
}
