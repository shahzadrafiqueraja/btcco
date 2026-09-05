const fs = require("fs");
const path = require("path");

const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Auditing 35 Arabic tools for Zero-Leak and SSR separation...`);

let errors = 0;
let leaks = 0;

// Spanish/foreign indicator words to check for leaks
const forbiddenPatterns = [
  /Precio de Compra/i,
  /Precio de Venta/i,
  /Monto de Inversión/i,
  /Comisión de Compra/i,
  /Comisión de Venta/i,
  /Calcular Ganancia/i,
  /Beneficio Neto/i,
  /Pérdida Neta/i,
  /Ganancia Total/i,
  /Punto de Equilibrio/i,
  /Inversión Única/i,
  /Apalancamiento/i,
  /Precio de Liquidación/i,
  /Costo de Electricidad/i,
  /Consumo Eléctrico/i,
  /Miedo Extremo/i,
  /Codicia Extrema/i,
  /No es asesoramiento financiero/i,
  /Giá Mua/i,
  /Giá Bán/i,
  /Lợi Nhuận Ròng/i,
  /Цена Покупки/i,
  /Цена Продажи/i,
  /Ціна Купівлі/i,
  /Ціна Продажу/i,
  /Чистий Прибуток/i,
  /Чистая Прибыль/i,
  /Кредитное Плечо/i,
  /Кредитне плече/i,
  /매수 가격/i,
  /매도 가격/i,
  /순수익/i,
  /손익분기/i
];

for (const m of SLUG_MAP) {
  const toolDir = path.join("src/app/ar/adawat", m.arSlug);
  if (!fs.existsSync(toolDir)) {
    console.error(`ERROR: Directory missing: ${toolDir}`);
    errors++;
    continue;
  }

  const pagePath = path.join(toolDir, "page.tsx");
  const clientPath = path.join(toolDir, "client.tsx");

  if (!fs.existsSync(pagePath)) {
    console.error(`ERROR: page.tsx missing in ${toolDir}`);
    errors++;
  } else {
    const pageContent = fs.readFileSync(pagePath, "utf-8");
    if (!pageContent.includes("ToolEducationalAr")) {
      console.error(`ERROR: page.tsx missing ToolEducationalAr in ${m.arSlug}`);
      errors++;
    }
    if (!pageContent.includes("ToolFaqAr")) {
      console.error(`ERROR: page.tsx missing ToolFaqAr in ${m.arSlug}`);
      errors++;
    }
    if (!pageContent.includes("RelatedToolsAr")) {
      console.error(`ERROR: page.tsx missing RelatedToolsAr in ${m.arSlug}`);
      errors++;
    }
    if (!pageContent.includes("buildFAQSchemaAr")) {
      console.error(`ERROR: page.tsx missing buildFAQSchemaAr in ${m.arSlug}`);
      errors++;
    }
  }

  if (!fs.existsSync(clientPath)) {
    console.error(`ERROR: client.tsx missing in ${toolDir}`);
    errors++;
  } else {
    const clientContent = fs.readFileSync(clientPath, "utf-8");

    // Check SSR separation: client must NOT have educational sections
    if (clientContent.includes("ToolEducational") || clientContent.includes("ToolFaq")) {
      console.error(`ERROR: client.tsx in ${m.arSlug} contains educational/FAQ SSR component!`);
      errors++;
    }

    // Check for leak patterns
    for (const pat of forbiddenPatterns) {
      if (pat.test(clientContent)) {
        console.warn(`LEAK WARNING in ${m.arSlug}/client.tsx matching ${pat}`);
        leaks++;
      }
    }
  }
}

console.log(`\nAudit Complete:`);
console.log(`- Structural Errors: ${errors}`);
console.log(`- Language Leaks: ${leaks}`);

if (errors > 0 || leaks > 0) {
  console.error(`❌ Arabic Tools Audit FAILED`);
  process.exit(1);
} else {
  console.log(`✅ Arabic Tools Audit PASSED (35/35 tools clean)`);
}
