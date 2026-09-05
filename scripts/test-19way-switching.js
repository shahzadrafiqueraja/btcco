const sm = require("../src/lib/slug-map.ts");
const { SLUG_MAP } = sm;

console.log("Testing 19-way language switching across all 35 tools (11,970 permutations)...");

const langs = [
  { code: "en", prefix: "/tools/", getSlug: (m) => m.enSlug },
  { code: "es", prefix: "/es/herramientas/", getSlug: (m) => m.esSlug },
  { code: "de", prefix: "/de/werkzeuge/", getSlug: (m) => m.deSlug },
  { code: "fr", prefix: "/fr/outils/", getSlug: (m) => m.frSlug },
  { code: "pt", prefix: "/pt/ferramentas/", getSlug: (m) => m.ptSlug },
  { code: "it", prefix: "/it/strumenti/", getSlug: (m) => m.itSlug },
  { code: "nl", prefix: "/nl/tools/", getSlug: (m) => m.nlSlug },
  { code: "pl", prefix: "/pl/narzedzia/", getSlug: (m) => m.plSlug },
  { code: "tr", prefix: "/tr/araclar/", getSlug: (m) => m.trSlug },
  { code: "sv", prefix: "/sv/verktyg/", getSlug: (m) => m.svSlug },
  { code: "ro", prefix: "/ro/instrumente/", getSlug: (m) => m.roSlug },
  { code: "id", prefix: "/id/alat/", getSlug: (m) => m.idSlug },
  { code: "ru", prefix: "/ru/instrumenty/", getSlug: (m) => m.ruSlug },
  { code: "uk", prefix: "/uk/instrumenty/", getSlug: (m) => m.ukSlug },
  { code: "vi", prefix: "/vi/cong-cu/", getSlug: (m) => m.viSlug },
  { code: "ja", prefix: "/ja/tsuru/", getSlug: (m) => m.jaSlug },
  { code: "ko", prefix: "/ko/dogu/", getSlug: (m) => m.koSlug },
  { code: "zh", prefix: "/zh/gongju/", getSlug: (m) => m.zhSlug },
  { code: "ar", prefix: "/ar/adawat/", getSlug: (m) => m.arSlug },
];

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

let totalTests = 0;
let passedTests = 0;
let errors = 0;

for (const tool of SLUG_MAP) {
  for (const fromLang of langs) {
    for (const toLang of langs) {
      if (fromLang.code === toLang.code) continue;

      totalTests++;
      const fnName = `get${cap(toLang.code)}UrlFor${cap(fromLang.code)}Slug`;
      const fn = sm[fnName];

      if (typeof fn !== "function") {
        console.error(`Missing function: ${fnName}`);
        errors++;
        continue;
      }

      const fromSlug = fromLang.getSlug(tool);
      const expectedToSlug = toLang.getSlug(tool);
      const expectedUrl = `${toLang.prefix}${expectedToSlug}`;

      const actualUrl = fn(fromSlug);

      if (actualUrl !== expectedUrl) {
        console.error(`[FAIL] ${fnName}("${fromSlug}") => got "${actualUrl}", expected "${expectedUrl}"`);
        errors++;
      } else {
        passedTests++;
      }
    }
  }
}

console.log(`Total switching tests: ${totalTests}`);
console.log(`Passed: ${passedTests}`);
console.log(`Errors: ${errors}`);

if (errors === 0 && passedTests === totalTests) {
  console.log(`SUCCESS: ${passedTests.toLocaleString()} / ${totalTests.toLocaleString()} permutations verified with 100% precision!`);
  process.exit(0);
} else {
  console.error("FAILED switching test.");
  process.exit(1);
}
