const { SLUG_MAP, getPlUrlForTrSlug } = require("../src/lib/slug-map");

for (const m of SLUG_MAP) {
  const res = getPlUrlForTrSlug(m.trSlug);
  const expected = `/pl/narzedzia/${m.plSlug}`;
  if (res !== expected) {
    console.log(`Mismatch for ${m.trSlug}: got "${res}", expected "${expected}"`);
    break;
  }
}