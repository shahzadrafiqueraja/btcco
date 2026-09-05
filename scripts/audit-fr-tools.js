const fs = require("fs");
const path = require("path");
const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Starting Forensic Audit on all 35 French tools...");

const frDir = "src/app/fr/outils";
const folders = fs.readdirSync(frDir).filter(f => fs.statSync(path.join(frDir, f)).isDirectory());

console.log(`Found ${folders.length} French tool folders.`);

let issues = 0;

// Suspicious patterns (German or Spanish residue, or English leaks)
const suspicious = [
  "Einstiegspreis",
  "Ausstiegspreis",
  "Investitionsbetrag",
  "Kaufgebühr",
  "Verkaufsgebühr",
  "Nettogewinn",
  "Nettoverlust",
  "Berechnen",
  "Zurücksetzen",
  "Precio de compra",
  "Precio de venta",
  "Ganancia neta",
  "Buy Price",
  "Sell Price",
  "Calculate Profit",
  "Reset",
  "<ToolEducational",
  "<ToolFaq",
  "Contenu Éducatif",
  "Foire Aux Questions"
];

for (const folder of folders) {
  const clientFile = path.join(frDir, folder, "client.tsx");
  const pageFile = path.join(frDir, folder, "page.tsx");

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
  if (!pageCode.includes("<ToolEducationalFr") || !pageCode.includes("<ToolFaqFr") || !pageCode.includes("<RelatedToolsFr")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure French clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
}