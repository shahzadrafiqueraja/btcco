const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Swedish tool pages & clients...");

const svTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Inköpspris"],
  [/Precio de Venta/g, "Försäljningspris"],
  [/Precio de Entrada/g, "Ingångspris"],
  [/Precio de Salida/g, "Utgångspris"],
  [/Monto de Inversión/g, "Investeringsbelopp"],
  [/Cantidad Invertida/g, "Investerat belopp"],
  [/Comisión de Compra/g, "Köpavgift"],
  [/Comisión de Venta/g, "Säljavgift"],
  [/Comisión/g, "Avgift"],
  [/Comisiones/g, "Börsavgifter"],
  [/Calcular Ganancia/g, "Beräkna vinst"],
  [/Calcular/g, "Beräkna"],
  [/Restablecer/g, "Återställ"],
  [/Reiniciar/g, "Återställ"],
  [/Compartir/g, "Dela"],
  [/Copiar enlace/g, "Kopiera länk"],
  [/Enlace copiado/g, "Länk kopierad!"],
  [/¡Copiado!/g, "Kopierat!"],
  [/Copiado al portapapeles/g, "Kopierat till urklipp"],
  [/Exportar CSV/g, "Exportera CSV"],
  [/Resultados/g, "Resultat"],
  [/Resumen/g, "Sammanfattning"],
  [/Publicidad/g, "Annons"],
  [/Actualizar/g, "Uppdatera"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Nettovinst / Förlust"],
  [/Beneficio Neto/g, "Nettovinst"],
  [/Pérdida Neta/g, "Nettoförlust"],
  [/Ganancia Total/g, "Total vinst"],
  [/Pérdida Total/g, "Total förlust"],
  [/Ganancia \/ Pérdida/g, "Vinst / Förlust"],
  [/Ganancia/g, "Vinst"],
  [/Pérdida/g, "Förlust"],
  [/Punto de Equilibrio/g, "Nollresultat (Break-Even)"],
  [/Precio de Equilibrio/g, "Break-Even-kurs"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Avkastning (ROI)"],
  [/Múltiplo de Retorno/g, "Avkastningsmultipel"],
  [/Comisiones Totales/g, "Totala avgifter"],
  [/Cantidad de BTC/g, "Antal BTC"],
  [/Valor Final/g, "Slutvärde"],
  [/Capital Invertido/g, "Investerat kapital"],
  [/Inversión Total/g, "Total investering"],

  // DCA & Savings
  [/Frecuencia/g, "Frekvens"],
  [/Diario/g, "Dagligen"],
  [/Semanal/g, "Veckovis"],
  [/Quincenal/g, "Varannan vecka"],
  [/Mensual/g, "Månadsvis"],
  [/Fecha de Inicio/g, "Startdatum"],
  [/Fecha de Fin/g, "Slutdatum"],
  [/Resultados DCA/g, "DCA-resultat"],
  [/Inversión Única/g, "Engångsinvestering (Lump Sum)"],
  [/Estrategia DCA/g, "DCA-strategi"],
  [/Precio Promedio de Compra/g, "Genomsnittligt inköpspris"],
  [/Precio Promedio/g, "Genomsnittspris"],
  [/Bitcoins Acumulados/g, "Ackumulerad Bitcoin"],
  [/Satoshis Acumulados/g, "Ackumulerade Satoshis"],
  [/Precios Históricos/g, "Historiska kurser"],

  // Trading & Leverage
  [/Apalancamiento/g, "Hävstång (Leverage)"],
  [/Precio de Liquidación/g, "Likvidationskurs"],
  [/Distancia a la Liquidación/g, "Avstånd till likvidation"],
  [/Margen Requerido/g, "Erforderlig marginal"],
  [/Tamaño de Posición/g, "Positionsstorlek"],
  [/Balance de la Cuenta/g, "Kontosaldo"],
  [/Riesgo por Operación/g, "Risk per handel"],
  [/Precio de Stop Loss/g, "Stop Loss-kurs"],
  [/Precio de Take Profit/g, "Take Profit-kurs"],
  [/Ratio Riesgo\/Beneficio/g, "Risk/Avkastningskvot"],
  [/Zona Segura/g, "Säker zon"],
  [/Zona de Peligro/g, "Riskzon"],
  [/Tu Precio de Entrada/g, "Ditt ingångspris"],
  [/Precio Actual/g, "Aktuellt pris"],

  // Mining
  [/Costo de Electricidad/g, "Elkostnad"],
  [/Consumo Eléctrico/g, "Strömförbrukning"],
  [/Comisión del Pool/g, "Poolavgift"],
  [/Costo del Hardware/g, "Hårdvarukostnad ASIC"],
  [/Ingreso Diario/g, "Daglig intäkt"],
  [/Ingreso Mensual/g, "Månatlig intäkt"],
  [/Ingreso Anual/g, "Årlig intäkt"],
  [/Costo Eléctrico por Día/g, "Daglig elkostnad"],
  [/Ganancia Neta por Día/g, "Daglig nettovinst"],
  [/Ganancia Neta por Mes/g, "Månatlig nettovinst"],
  [/Tiempo de Retorno/g, "Återbetalningstid"],
  [/días/g, "dagar"],
  [/meses/g, "månader"],

  // Units
  [/Monto/g, "Belopp"],
  [/Moneda/g, "Valuta"],
  [/Convertir/g, "Omvandla"],
  [/Unidad/g, "Enhet"],
  [/Valores rápidos/g, "Snabbval"],
  [/Precios en Vivo/g, "Realtidskurser"],

  // Indicators & Halving
  [/Miedo Extremo/g, "Extrem rädsla"],
  [/Miedo/g, "Rädsla"],
  [/Codicia Extrema/g, "Extrem girighet"],
  [/Codicia/g, "Girighet"],
  [/Sentimiento del Mercado/g, "Marknadssentiment"],
  [/Días hasta el Halving/g, "Dagar till halvering"],
  [/Bloques Restantes/g, "Återstående block"],
  [/Recompensa de Bloque Actual/g, "Aktuell blockbelöning"],
  [/Después del Halving/g, "Efter halveringen"],
  [/Ciclos Históricos/g, "Historiska cykler"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Inte finansiell rådgivning"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Alla beräkningar utförs lokalt i din webbläsare"],
  [/Gratis y sin registro/g, "Gratis och utan registrering"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const svToolDir = path.join("src/app/sv/verktyg", m.svSlug);
  if (!fs.existsSync(svToolDir)) fs.mkdirSync(svToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_SV, buildMetadataSv, buildWebAppSchemaSv, buildBreadcrumbSchemaSv } from "@/lib/tool-seo-sv";
import { buildFAQSchemaSv } from "@/lib/tool-faq-sv";
import ToolClient from "./client";
import RelatedToolsSv from "@/components/RelatedToolsSv";
import ToolEducationalSv from "@/components/ToolEducationalSv";
import ToolFaqSv from "@/components/ToolFaqSv";

const SLUG = "${m.svSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_SV[SLUG];
  if (!seo) return {};
  return buildMetadataSv(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_SV[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaSv(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaSv(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaSv(SLUG);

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
        <ToolEducationalSv slug={SLUG} />
        <ToolFaqSv slug={SLUG} />
        <RelatedToolsSv currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(svToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Swedish
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/sv/om-oss");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/sv/verktyg");

  // Apply translations
  for (const [pattern, replacement] of svTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(svToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Swedish tool pages & clients!");
