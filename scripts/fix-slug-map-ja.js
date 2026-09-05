const fs = require("fs");

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// Remove any existing categoryJa lines from items
content = content.replace(/    categoryJa: "[^"]+",\n/g, "");

const catJaMap = {
  calculators: "計算ツール",
  market: "市場指標",
  converters: "換算ツール",
  technical: "テクニカル"
};

// Replace each categoryVi line with categoryVi + categoryJa based on the category of that item
content = content.replace(/(\s+category: "(calculators|market|converters|technical)",[\s\S]*?)(\s+categoryVi: "[^"]+",\n)/g, (match, p1, cat, p3) => {
  const catJa = catJaMap[cat] || "計算ツール";
  return `${p1}${p3}    categoryJa: "${catJa}",\n`;
});

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Fixed categoryJa in src/lib/slug-map.ts!");
