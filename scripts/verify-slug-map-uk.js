const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Total tools:", SLUG_MAP.length);
let ok = true;
SLUG_MAP.forEach((m, idx) => {
  if (!m.ukSlug || !m.nameUk || !m.descUk || !m.categoryUk) {
    console.error(`Tool #${idx} ${m.enSlug} is missing uk fields:`, {
      ukSlug: m.ukSlug,
      nameUk: m.nameUk,
      descUk: m.descUk,
      categoryUk: m.categoryUk
    });
    ok = false;
  }
});

if (ok) {
  console.log("SUCCESS: All 35 tools have complete Ukrainian metadata in SLUG_MAP!");
} else {
  process.exit(1);
}
