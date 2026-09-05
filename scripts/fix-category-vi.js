const fs = require("fs");

let c = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// Remove all categoryVi lines in case of partial matches
c = c.replace(/    categoryVi: .*\n/g, "");

const catViMap = {
  "Калькулятори": "Máy tính",
  "Ринок": "Thị trường",
  "Конвертери": "Bộ chuyển đổi",
  "Технічні": "Kỹ thuật"
};

// Replace each categoryUk item with categoryUk and categoryVi
c = c.replace(/categoryUk: "([^"]+)",\n/g, (match, catUk) => {
  const catVi = catViMap[catUk] || "Máy tính";
  return `categoryUk: "${catUk}",\n    categoryVi: "${catVi}",\n`;
});

fs.writeFileSync("src/lib/slug-map.ts", c, "utf-8");
console.log("Successfully fixed categoryVi in src/lib/slug-map.ts!");
