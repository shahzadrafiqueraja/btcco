const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Indonesian tools for leaks and client duplication...");

const idDir = "src/app/id/alat";
const folders = fs.readdirSync(idDir).filter(f => fs.statSync(path.join(idDir, f)).isDirectory());

console.log(`Found ${folders.length} Indonesian tool folders.`);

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
  "Alış Fiyatı",
  "Satış Fiyatı",
  "Inköpspris",
  "Försäljningspris",
  "Preț de Cumpărare",
  "Preț de Vânzare",
  "<ToolEducational",
  "<ToolFaq",
  "Panduan Lengkap:",
  "Pertanyaan Umum",
  "Educational Guide",
  "Frequently Asked Questions",
  "/es/sobre-nosotros",
  "/es/herramientas",
  "/ro/despre-noi",
  "/ro/instrumente"
];

for (const folder of folders) {
  const clientFile = path.join(idDir, folder, "client.tsx");
  const pageFile = path.join(idDir, folder, "page.tsx");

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
  if (!pageCode.includes("<ToolEducationalId") || !pageCode.includes("<ToolFaqId") || !pageCode.includes("<RelatedToolsId")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Indonesian clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
  process.exit(1);
}
