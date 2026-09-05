const fs = require("fs");
const path = require("path");

console.log("Auditing all internal links across the codebase (19 languages)...");

const routes = new Set();
// EN
routes.add("/");
routes.add("/tools");
routes.add("/about");
routes.add("/privacy");
routes.add("/terms");

// ES
routes.add("/es");
routes.add("/es/herramientas");
routes.add("/es/sobre-nosotros");
routes.add("/es/privacidad");
routes.add("/es/terminos");

// DE
routes.add("/de");
routes.add("/de/werkzeuge");
routes.add("/de/ueber-uns");
routes.add("/de/datenschutz");
routes.add("/de/nutzungsbedingungen");

// FR
routes.add("/fr");
routes.add("/fr/outils");
routes.add("/fr/a-propos");
routes.add("/fr/confidentialite");
routes.add("/fr/conditions");

// PT
routes.add("/pt");
routes.add("/pt/ferramentas");
routes.add("/pt/sobre-nos");
routes.add("/pt/privacidade");
routes.add("/pt/termos");

// IT
routes.add("/it");
routes.add("/it/strumenti");
routes.add("/it/chi-siamo");
routes.add("/it/privacy");
routes.add("/it/termini");

// NL
routes.add("/nl");
routes.add("/nl/tools");
routes.add("/nl/over-ons");
routes.add("/nl/privacy");
routes.add("/nl/voorwaarden");

// PL
routes.add("/pl");
routes.add("/pl/narzedzia");
routes.add("/pl/o-nas");
routes.add("/pl/prywatnosc");
routes.add("/pl/regulamin");

// TR
routes.add("/tr");
routes.add("/tr/araclar");
routes.add("/tr/hakkimizda");
routes.add("/tr/gizlilik");
routes.add("/tr/kosullar");

// SV
routes.add("/sv");
routes.add("/sv/verktyg");
routes.add("/sv/om-oss");
routes.add("/sv/integritetspolicy");
routes.add("/sv/anvandarvillkor");

// RO
routes.add("/ro");
routes.add("/ro/instrumente");
routes.add("/ro/despre-noi");
routes.add("/ro/politica-de-confidentialitate");
routes.add("/ro/termeni-si-conditii");

// ID
routes.add("/id");
routes.add("/id/alat");
routes.add("/id/tentang-kami");
routes.add("/id/kebijakan-privasi");
routes.add("/id/syarat-ketentuan");

// RU
routes.add("/ru");
routes.add("/ru/instrumenty");
routes.add("/ru/o-nas");
routes.add("/ru/politika-konfidencialnosti");
routes.add("/ru/usloviya-ispolzovaniya");

// UK
routes.add("/uk");
routes.add("/uk/instrumenty");
routes.add("/uk/pro-nas");
routes.add("/uk/polityka-konfidentsiinosti");
routes.add("/uk/umovy-vykorystannya");

// VI
routes.add("/vi");
routes.add("/vi/cong-cu");
routes.add("/vi/ve-chung-toi");
routes.add("/vi/chinh-sach-bao-mat");
routes.add("/vi/dieu-khoan-su-dung");

// JA
routes.add("/ja");
routes.add("/ja/tsuru");
routes.add("/ja/watashitachi-ni-tsuite");
routes.add("/ja/puraibasi-porisi");
routes.add("/ja/riyou-kiyaku");

// KO
routes.add("/ko");
routes.add("/ko/dogu");
routes.add("/ko/hoesa-sogae");
routes.add("/ko/gaein-jeongbo-cheori-bangchim");
routes.add("/ko/iyong-yakgwan");

// ZH
routes.add("/zh");
routes.add("/zh/gongju");
routes.add("/zh/guanyu-women");
routes.add("/zh/yinsi-zhengce");
routes.add("/zh/fuwu-tiaokuan");

// AR
routes.add("/ar");
routes.add("/ar/adawat");
routes.add("/ar/man-nahnu");
routes.add("/ar/siyasat-al-khususiyah");
routes.add("/ar/shurut-al-khidmah");

const { SLUG_MAP } = require("../src/lib/slug-map.ts");
for (const m of SLUG_MAP) {
  routes.add(`/tools/${m.enSlug}`);
  routes.add(`/es/herramientas/${m.esSlug}`);
  routes.add(`/de/werkzeuge/${m.deSlug}`);
  routes.add(`/fr/outils/${m.frSlug}`);
  routes.add(`/pt/ferramentas/${m.ptSlug}`);
  routes.add(`/it/strumenti/${m.itSlug}`);
  routes.add(`/nl/tools/${m.nlSlug}`);
  routes.add(`/pl/narzedzia/${m.plSlug}`);
  routes.add(`/tr/araclar/${m.trSlug}`);
  routes.add(`/sv/verktyg/${m.svSlug}`);
  routes.add(`/ro/instrumente/${m.roSlug}`);
  routes.add(`/id/alat/${m.idSlug}`);
  routes.add(`/ru/instrumenty/${m.ruSlug}`);
  routes.add(`/uk/instrumenty/${m.ukSlug}`);
  routes.add(`/vi/cong-cu/${m.viSlug}`);
  routes.add(`/ja/tsuru/${m.jaSlug}`);
  routes.add(`/ko/dogu/${m.koSlug}`);
  routes.add(`/zh/gongju/${m.zhSlug}`);
  routes.add(`/ar/adawat/${m.arSlug}`);
}

console.log(`Total indexed routes in site: ${routes.size}`);

// Scan files in src/app and src/components for internal links href="..."
function getAllFiles(dir, exts = [".tsx", ".ts"]) {
  let res = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      res = res.concat(getAllFiles(filePath, exts));
    } else {
      if (exts.some(ext => file.endsWith(ext))) {
        res.push(filePath);
      }
    }
  }
  return res;
}

const files = [
  ...getAllFiles("src/app"),
  ...getAllFiles("src/components"),
];

let checkedLinks = 0;
let brokenLinks = 0;

for (const file of files) {
  const content = fs.readFileSync(file, "utf-8");
  // Match href="/..." or href={`/...`}
  const linkMatches = content.matchAll(/href=["'](\/[^"'#?]*)["']|href=\{`(\/[^`$#?]*)`\}/g);
  for (const m of linkMatches) {
    const rawLink = m[1] || m[2];
    if (!rawLink || rawLink.startsWith("//")) continue;
    // Normalize link
    const cleanLink = rawLink.replace(/\/+$/, "") || "/";
    checkedLinks++;
    if (!routes.has(cleanLink)) {
      console.error(`[BROKEN LINK] in ${file}: "${cleanLink}" is not a valid route!`);
      brokenLinks++;
    }
  }
}

console.log(`Checked ${checkedLinks} internal links across ${files.length} files.`);
console.log(`Broken links found: ${brokenLinks}`);

if (brokenLinks === 0 && routes.size === 760) {
  console.log("SUCCESS: 0 Broken Links! All 760 routes valid and indexed perfectly.");
  process.exit(0);
} else {
  console.error("FAIL: Broken links or incorrect route count.");
  process.exit(1);
}
