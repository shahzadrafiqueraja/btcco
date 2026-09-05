const sm = require("../src/lib/slug-map");
const m = sm.SLUG_MAP[0];
console.log("m.trSlug:", m.trSlug);
console.log("getTrUrlForRoSlug:", sm.getTrUrlForRoSlug(m.roSlug));
