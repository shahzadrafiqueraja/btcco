const fs = require("fs");

let c = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// Remove all categoryUk lines in case of partial matches
c = c.replace(/    categoryUk: .*\n/g, "");

const catUkMap = {
  "Калькуляторы": "Калькулятори",
  "Рынок": "Ринок",
  "Конвертеры": "Конвертери",
  "Технический": "Технічні"
};

// Ensure interface has categoryUk
if (!c.includes('categoryUk: "Калькулятори"')) {
  c = c.replace(
    'categoryRu: "Калькуляторы" | "Рынок" | "Конвертеры" | "Технический";\n',
    'categoryRu: "Калькуляторы" | "Рынок" | "Конвертеры" | "Технический";\n  categoryUk: "Калькулятори" | "Ринок" | "Конвертери" | "Технічні";\n'
  );
}

// Replace each categoryRu item with categoryRu and categoryUk
c = c.replace(/categoryRu: "([^"]+)",\n/g, (match, catRu) => {
  const catUk = catUkMap[catRu] || "Калькулятори";
  return `categoryRu: "${catRu}",\n    categoryUk: "${catUk}",\n`;
});

fs.writeFileSync("src/lib/slug-map.ts", c, "utf-8");
console.log("Successfully fixed categoryUk in src/lib/slug-map.ts!");
