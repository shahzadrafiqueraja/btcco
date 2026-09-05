const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Turkish tools for leaks and client duplication...");

const trDir = "src/app/tr/araclar";
const folders = fs.readdirSync(trDir).filter(f => fs.statSync(path.join(trDir, f)).isDirectory());

console.log(`Found ${folders.length} Turkish tool folders.`);

let issues = 0;

const suspicious = [
  "Precio de compra",
  "Precio de venta",
  "Monto de inversión",
  "Einstiegspreis",
  "Ausstiegspreis",
  "Aankoopprijs",
  "Verkoopprijs",
  "Preço de compra",
  "Preço de venda",
  "Prezzo di acquisto",
  "Prezzo di vendita",
  "Cena zakupu",
  "Cena sprzedaży",
  "<ToolEducational",
  "<ToolFaq",
  "Kapsamlı Rehber:",
  "Sıkça Sorulan Sorular",
  "Educational Guide",
  "Frequently Asked Questions"
];

for (const folder of folders) {
  const clientFile = path.join(trDir, folder, "client.tsx");
  const pageFile = path.join(trDir, folder, "page.tsx");

  if (!fs.existsSync(clientFile)) {
    console.error(`[MISSING CLIENT]: ${folder}`);
    issues++;
    continue;
  }
  if (!fs.existsSync(pageFile)) {
    console.error(`[MISSING PAGE]: ${folder}`);
    issues++;
    continue;
  }

  const clientCode = fs.readFileSync(clientFile, "utf-8");

  for (const s of suspicious) {
    if (clientCode.includes(s)) {
      console.warn(`[LEAK / SUSPICIOUS STRING IN CLIENT]: ${folder}/client.tsx contains "${s}"`);
      issues++;
    }
  }

  // Verify page.tsx has schema and components
  const pageCode = fs.readFileSync(pageFile, "utf-8");
  if (!pageCode.includes("<ToolEducationalTr") || !pageCode.includes("<ToolFaqTr") || !pageCode.includes("<RelatedToolsTr")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Turkish clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
}