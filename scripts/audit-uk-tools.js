const fs = require("fs");
const path = require("path");

console.log("Auditing all 35 Ukrainian tools for leaks and client duplication...");

const ukDir = "src/app/uk/instrumenty";
const folders = fs.readdirSync(ukDir).filter(f => fs.statSync(path.join(ukDir, f)).isDirectory());

console.log(`Found ${folders.length} Ukrainian tool folders.`);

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
  "Цена Покупки",
  "Цена покупки",
  "Цена Продажи",
  "Цена продажи",
  "Сумма Инвестиций",
  "Сумма инвестиций",
  "Чистая Прибыль",
  "Чистый Убыток",
  "Комиссия на покупку",
  "Комиссия на продажу",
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
  "/id/alat",
  "/ru/o-nas",
  "/ru/instrumenty"
];

for (const folder of folders) {
  const clientFile = path.join(ukDir, folder, "client.tsx");
  const pageFile = path.join(ukDir, folder, "page.tsx");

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

  const clientContent = fs.readFileSync(clientFile, "utf-8");
  for (const s of suspicious) {
    if (clientContent.includes(s)) {
      console.error(`[LEAK / ERROR in ${folder}/client.tsx]: contains "${s}"`);
      issues++;
    }
  }

  const pageContent = fs.readFileSync(pageFile, "utf-8");
  if (!pageContent.includes("ToolEducationalUk") || !pageContent.includes("ToolFaqUk")) {
    console.error(`[PAGE MISSING SSR COMPONENTS]: ${folder}`);
    issues++;
  }
}

if (issues === 0) {
  console.log("SUCCESS: 0 leaks, 0 duplicate educational blocks, 100% pure Ukrainian clients!");
  process.exit(0);
} else {
  console.error(`AUDIT FAILED: Found ${issues} issues.`);
  process.exit(1);
}
