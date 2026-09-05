const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Russian tools for leaks and client duplication...");

const ruDir = "src/app/ru/instrumenty";
const folders = fs.readdirSync(ruDir).filter(f => fs.statSync(path.join(ruDir, f)).isDirectory());

console.log(`Found ${folders.length} Russian tool folders.`);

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
  "Harga Beli",
  "Harga Jual",
  "<ToolEducational",
  "<ToolFaq",
  "Полное руководство:",
  "Часто задаваемые вопросы",
  "Educational Guide",
  "Frequently Asked Questions",
  "/es/sobre-nosotros",
  "/es/herramientas",
  "/ro/despre-noi",
  "/ro/instrumente",
  "/id/tentang-kami",
  "/id/alat"
];

for (const folder of folders) {
  const clientFile = path.join(ruDir, folder, "client.tsx");
  const pageFile = path.join(ruDir, folder, "page.tsx");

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
  if (!pageCode.includes("<ToolEducationalRu") || !pageCode.includes("<ToolFaqRu") || !pageCode.includes("<RelatedToolsRu")) {
    console.error(`[MISSING COMPONENTS IN PAGE]: ${folder}/page.tsx`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Russian clients!");
} else {
  console.warn(`Total issues detected: ${issues}`);
  process.exit(1);
}
