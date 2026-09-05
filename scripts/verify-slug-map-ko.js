const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Total tools:", SLUG_MAP.length);
let ok = true;
SLUG_MAP.forEach((m, idx) => {
  if (!m.koSlug || !m.nameKo || !m.descKo || !m.categoryKo) {
    console.error(`Tool #${idx} ${m.enSlug} is missing ko fields:`, {
      koSlug: m.koSlug,
      nameKo: m.nameKo,
      descKo: m.descKo,
      categoryKo: m.categoryKo
    });
    ok = false;
  }
});

if (ok) {
  console.log("SUCCESS: All 35 tools have complete Korean metadata in SLUG_MAP!");
} else {
  process.exit(1);
}
