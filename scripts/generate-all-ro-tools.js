const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Romanian tool pages & clients...");

const roTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Preț de Cumpărare"],
  [/Precio de Venta/g, "Preț de Vânzare"],
  [/Precio de Entrada/g, "Preț de Intrare"],
  [/Precio de Salida/g, "Preț de Ieșire"],
  [/Monto de Inversión/g, "Sumă Investită"],
  [/Cantidad Invertida/g, "Sumă Investită"],
  [/Comisión de Compra/g, "Comision de Cumpărare"],
  [/Comisión de Venta/g, "Comision de Vânzare"],
  [/Comisión/g, "Comision"],
  [/Comisiones/g, "Comisioane de Schimb"],
  [/Calcular Ganancia/g, "Calculează Profitul"],
  [/Calcular/g, "Calculează"],
  [/Restablecer/g, "Resetează"],
  [/Reiniciar/g, "Resetează"],
  [/Compartir/g, "Distribuie"],
  [/Copiar enlace/g, "Copiază linkul"],
  [/Enlace copiado/g, "Link copiat!"],
  [/¡Copiado!/g, "Copiat!"],
  [/Copiado al portapapeles/g, "Copiat în clipboard"],
  [/Exportar CSV/g, "Exportă CSV"],
  [/Resultados/g, "Rezultate"],
  [/Resumen/g, "Rezumat"],
  [/Publicidad/g, "Publicitate"],
  [/Actualizar/g, "Actualizează"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Profit / Pierdere Netă"],
  [/Beneficio Neto/g, "Profit Net"],
  [/Pérdida Neta/g, "Pierdere Netă"],
  [/Ganancia Total/g, "Profit Total"],
  [/Pérdida Total/g, "Pierdere Totală"],
  [/Ganancia \/ Pérdida/g, "Profit / Pierdere"],
  [/Ganancia/g, "Profit"],
  [/Pérdida/g, "Pierdere"],
  [/Punto de Equilibrio/g, "Prag de Rentabilitate (Break-Even)"],
  [/Precio de Equilibrio/g, "Preț Break-Even"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Randament (ROI)"],
  [/Múltiplo de Retorno/g, "Multiplicator de Câștig"],
  [/Comisiones Totales/g, "Comisioane Totale"],
  [/Cantidad de BTC/g, "Cantitate BTC"],
  [/Valor Final/g, "Valoare Finală"],
  [/Capital Invertido/g, "Capital Investit"],
  [/Inversión Total/g, "Investiție Totală"],

  // DCA & Savings
  [/Frecuencia/g, "Frecvență"],
  [/Diario/g, "Zilnic"],
  [/Semanal/g, "Săptămânal"],
  [/Quincenal/g, "La 2 Săptămâni"],
  [/Mensual/g, "Lunar"],
  [/Fecha de Inicio/g, "Data de Început"],
  [/Fecha de Fin/g, "Data de Sfârșit"],
  [/Resultados DCA/g, "Rezultate DCA"],
  [/Inversión Única/g, "Investiție Unică (Lump Sum)"],
  [/Estrategia DCA/g, "Strategie DCA"],
  [/Precio Promedio de Compra/g, "Preț Mediu de Cumpărare"],
  [/Precio Promedio/g, "Preț Mediu"],
  [/Bitcoins Acumulados/g, "Bitcoin Acumulați"],
  [/Satoshis Acumulados/g, "Satoshis Acumulați"],
  [/Precios Históricos/g, "Prețuri Istorice"],

  // Trading & Leverage
  [/Apalancamiento/g, "Levier (Leverage)"],
  [/Precio de Liquidación/g, "Preț de Lichidare"],
  [/Distancia a la Liquidación/g, "Distanță până la Lichidare"],
  [/Margen Requerido/g, "Marjă Necesară"],
  [/Tamaño de Posición/g, "Mărimea Poziției"],
  [/Balance de la Cuenta/g, "Soldul Contului"],
  [/Riesgo por Operación/g, "Risc per Tranzacție"],
  [/Precio de Stop Loss/g, "Preț Stop Loss"],
  [/Precio de Take Profit/g, "Preț Take Profit"],
  [/Ratio Riesgo\/Beneficio/g, "Raport Risc/Recompensă"],
  [/Zona Segura/g, "Zonă Sigură"],
  [/Zona de Peligro/g, "Zonă de Pericol"],
  [/Tu Precio de Entrada/g, "Prețul Tău de Intrare"],
  [/Precio Actual/g, "Preț Actual"],

  // Mining
  [/Costo de Electricidad/g, "Costul Energiei Electrice"],
  [/Consumo Eléctrico/g, "Consum de Energie"],
  [/Comisión del Pool/g, "Comision Pool (Pool Fee)"],
  [/Costo del Hardware/g, "Cost Echipament ASIC"],
  [/Ingreso Diario/g, "Venit Zilnic"],
  [/Ingreso Mensual/g, "Venit Lunar"],
  [/Ingreso Anual/g, "Venit Anual"],
  [/Costo Eléctrico por Día/g, "Cost Curent pe Zi"],
  [/Ganancia Neta por Día/g, "Câștig Net pe Zi"],
  [/Ganancia Neta por Mes/g, "Câștig Net pe Lună"],
  [/Tiempo de Retorno/g, "Timp de Recuperare a Investiției"],
  [/días/g, "zile"],
  [/meses/g, "luni"],

  // Units
  [/Monto/g, "Sumă"],
  [/Moneda/g, "Monedă"],
  [/Convertir/g, "Convertește"],
  [/Unidad/g, "Unitate"],
  [/Valores rápidos/g, "Selectare rapidă"],
  [/Precios en Vivo/g, "Cotații Live"],

  // Indicators & Halving
  [/Miedo Extremo/g, "Frică Extremă"],
  [/Miedo/g, "Frică"],
  [/Codicia Extrema/g, "Lăcomie Extremă"],
  [/Codicia/g, "Lăcomie"],
  [/Sentimiento del Mercado/g, "Sentimentul Pieței"],
  [/Días hasta el Halving/g, "Zile până la Halving"],
  [/Bloques Restantes/g, "Blocuri Rămase"],
  [/Recompensa de Bloque Actual/g, "Recompensa Actuală per Bloc"],
  [/Después del Halving/g, "După Halving"],
  [/Ciclos Históricos/g, "Cicluri Istorice"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Nu constituie consultanță financiară"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Toate calculele se execută local în browserul tău"],
  [/Gratis y sin registro/g, "Gratuit și fără înregistrare"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const roToolDir = path.join("src/app/ro/instrumente", m.roSlug);
  if (!fs.existsSync(roToolDir)) fs.mkdirSync(roToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_RO, buildMetadataRo, buildWebAppSchemaRo, buildBreadcrumbSchemaRo } from "@/lib/tool-seo-ro";
import { buildFAQSchemaRo } from "@/lib/tool-faq-ro";
import ToolClient from "./client";
import RelatedToolsRo from "@/components/RelatedToolsRo";
import ToolEducationalRo from "@/components/ToolEducationalRo";
import ToolFaqRo from "@/components/ToolFaqRo";

const SLUG = "${m.roSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_RO[SLUG];
  if (!seo) return {};
  return buildMetadataRo(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_RO[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaRo(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaRo(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaRo(SLUG);

  return (
    <>
      {webAppSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ToolClient />
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <ToolEducationalRo slug={SLUG} />
        <ToolFaqRo slug={SLUG} />
        <RelatedToolsRo currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(roToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Romanian
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/ro/despre-noi");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/ro/instrumente");

  // Apply translations
  for (const [pattern, replacement] of roTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(roToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Romanian tool pages & clients!");
