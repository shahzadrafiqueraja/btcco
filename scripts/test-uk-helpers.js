const slugMap = require("../src/lib/slug-map.ts");

console.log("getMappingByUkSlug exists?", typeof slugMap.getMappingByUkSlug === "function");
console.log("getUkUrlForEnSlug exists?", typeof slugMap.getUkUrlForEnSlug === "function");
console.log("getEnUrlForUkSlug exists?", typeof slugMap.getEnUrlForUkSlug === "function");

const sample = slugMap.getUkUrlForEnSlug("bitcoin-profit-calculator");
console.log("sample uk url:", sample);
const revSample = slugMap.getEnUrlForUkSlug("kalkulyator-prybutku-bitcoin");
console.log("sample en url:", revSample);
