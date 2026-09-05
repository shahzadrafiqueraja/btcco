const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Dutch tools for leaks and client duplication...");

const nlDir = "src/app/nl/tools";
const folders = fs.readdirSync(nlDir).filter(f => fs.statSync(path.join(nlDir, f)).isDirectory());

console.log(`Found ${folders.length} Dutch tool folders.`);

let issues = 0;

const suspicious = [
  "Precio de compra",
  "Precio de venta",
  "Monto de inversión",
  "Einstiegspreis",
  "Ausstiegspreis",
  "Nettogewinn",
  "Berechnen",
  "Buy Price",
  "Sell Price",
  "Preço de compra",
  "Preço de venda",
  "Prezzo di acquisto",
  "Prezzo di vendita",
  "<ToolEducational",
  "<ToolFaq",
  "Educatieve Gids",
  "Veelgestelde Vragen",
  "Educational Guide",
  "Frequently Asked Questions"
];

for (const folder of folders) {
  const clientFile = path.join(nlDir, folder, "client.tsx");
  const pageFile = path.join(nlDir, folder, "page.tsx");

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
  if (!pageCode.includes("<ToolEducationalNl") || !pageCode.includes("<ToolFaqNl") || !pageCode.includes("<RelatedToolsNl")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Dutch clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
}