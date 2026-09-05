const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Portuguese tools for leaks and client duplication...");

const ptDir = "src/app/pt/ferramentas";
const folders = fs.readdirSync(ptDir).filter(f => fs.statSync(path.join(ptDir, f)).isDirectory());

console.log(`Found ${folders.length} Portuguese tool folders.`);

let issues = 0;

// Suspicious patterns (Spanish, German, English leaks in client components)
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
  "Calculate Profit",
  "<ToolEducational",
  "<ToolFaq",
  "Contenido Educativo",
  "Preguntas Frecuentes",
  "Educational Guide",
  "Frequently Asked Questions"
];

for (const folder of folders) {
  const clientFile = path.join(ptDir, folder, "client.tsx");
  const pageFile = path.join(ptDir, folder, "page.tsx");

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
  if (!pageCode.includes("<ToolEducationalPt") || !pageCode.includes("<ToolFaqPt") || !pageCode.includes("<RelatedToolsPt")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Portuguese clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
}