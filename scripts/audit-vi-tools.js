const fs = require("fs");
const path = require("path");

const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Auditing 35 Vietnamese tools...`);

let errors = 0;
let leaks = 0;

// Spanish/Russian/Ukrainian indicator words to check for leaks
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
  /Цена Покупки/i,
  /Цена Продажи/i,
  /Ціна Купівлі/i,
  /Ціна Продажу/i,
  /Чистий Прибуток/i,
  /Чистая Прибыль/i,
  /Кредитное Плечо/i,
  /Кредитне плече/i
];

for (const m of SLUG_MAP) {
  const toolDir = path.join("src/app/vi/cong-cu", m.viSlug);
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
    if (!pageContent.includes("ToolEducationalVi")) {
      console.error(`ERROR: page.tsx missing ToolEducationalVi in ${m.viSlug}`);
      errors++;
    }
    if (!pageContent.includes("ToolFaqVi")) {
      console.error(`ERROR: page.tsx missing ToolFaqVi in ${m.viSlug}`);
      errors++;
    }
    if (!pageContent.includes("RelatedToolsVi")) {
      console.error(`ERROR: page.tsx missing RelatedToolsVi in ${m.viSlug}`);
      errors++;
    }
    if (!pageContent.includes("buildFAQSchemaVi")) {
      console.error(`ERROR: page.tsx missing buildFAQSchemaVi in ${m.viSlug}`);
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
      console.error(`ERROR: client.tsx in ${m.viSlug} contains educational/FAQ SSR component!`);
      errors++;
    }

    // Check for leak patterns
    for (const pat of forbiddenPatterns) {
      if (pat.test(clientContent)) {
        console.warn(`LEAK WARNING in ${m.viSlug}/client.tsx matching ${pat}`);
        leaks++;
      }
    }
  }
}

console.log(`\nAudit complete: ${errors} errors, ${leaks} leaks detected.`);
if (errors > 0 || leaks > 0) {
  process.exit(1);
} else {
  console.log("PASS: All 35 Vietnamese tools meet the Zero-Leak and SSR separation standards!");
}
