const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Total tools:", SLUG_MAP.length);
let ok = true;
SLUG_MAP.forEach((m, idx) => {
  if (!m.jaSlug || !m.nameJa || !m.descJa || !m.categoryJa) {
    console.error(`Tool #${idx} ${m.enSlug} is missing ja fields:`, {
      jaSlug: m.jaSlug,
      nameJa: m.nameJa,
      descJa: m.descJa,
      categoryJa: m.categoryJa
    });
    ok = false;
  }
});

if (ok) {
  console.log("SUCCESS: All 35 tools have complete Japanese metadata in SLUG_MAP!");
} else {
  process.exit(1);
}
