const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Total tools:", SLUG_MAP.length);
let ok = true;
SLUG_MAP.forEach((m, idx) => {
  if (!m.viSlug || !m.nameVi || !m.descVi || !m.categoryVi) {
    console.error(`Tool #${idx} ${m.enSlug} is missing vi fields:`, {
      viSlug: m.viSlug,
      nameVi: m.nameVi,
      descVi: m.descVi,
      categoryVi: m.categoryVi
    });
    ok = false;
  }
});

if (ok) {
  console.log("SUCCESS: All 35 tools have complete Vietnamese metadata in SLUG_MAP!");
} else {
  process.exit(1);
}
