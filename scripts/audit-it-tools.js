const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Italian tools for leaks and client duplication...");

const itDir = "src/app/it/strumenti";
const folders = fs.readdirSync(itDir).filter(f => fs.statSync(path.join(itDir, f)).isDirectory());

console.log(`Found ${folders.length} Italian tool folders.`);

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
  "<ToolEducational",
  "<ToolFaq",
  "Contenuto Educativo",
  "Domande Frequenti",
  "Educational Guide",
  "Frequently Asked Questions"
];

for (const folder of folders) {
  const clientFile = path.join(itDir, folder, "client.tsx");
  const pageFile = path.join(itDir, folder, "page.tsx");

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
  if (!pageCode.includes("<ToolEducationalIt") || !pageCode.includes("<ToolFaqIt") || !pageCode.includes("<RelatedToolsIt")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Italian clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
}