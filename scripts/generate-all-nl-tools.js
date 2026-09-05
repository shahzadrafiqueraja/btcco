const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Dutch tool pages & clients...");

const nlTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Aankoopprijs"],
  [/Precio de Venta/g, "Verkoopprijs"],
  [/Precio de Entrada/g, "Instapprijs"],
  [/Precio de Salida/g, "Uitstapprijs"],
  [/Monto de Inversión/g, "Investering"],
  [/Cantidad Invertida/g, "Investering"],
  [/Comisión de Compra/g, "Aankoopkosten"],
  [/Comisión de Venta/g, "Verkoopkosten"],
  [/Comisión/g, "Commissie"],
  [/Comisiones/g, "Handelskosten"],
  [/Calcular Ganancia/g, "Bereken Winst"],
  [/Calcular/g, "Berekenen"],
  [/Restablecer/g, "Herstellen"],
  [/Reiniciar/g, "Herstellen"],
  [/Compartir/g, "Delen"],
  [/Copiar enlace/g, "Kopieer link"],
  [/Enlace copiado/g, "Link gekopieerd!"],
  [/¡Copiado!/g, "Gekopieerd!"],
  [/Copiado al portapapeles/g, "Gekopieerd naar klembord"],
  [/Exportar CSV/g, "Exporteer CSV"],
  [/Resultados/g, "Resultaten"],
  [/Resumen/g, "Samenvatting"],
  [/Publicidad/g, "Advertentie"],
  [/Actualizar/g, "Vernieuwen"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Nettowinst / Verlies"],
  [/Beneficio Neto/g, "Nettowinst"],
  [/Pérdida Neta/g, "Nettoverlies"],
  [/Ganancia Total/g, "Totale Winst"],
  [/Pérdida Total/g, "Totaal Verlies"],
  [/Ganancia \/ Pérdida/g, "Winst / Verlies"],
  [/Ganancia/g, "Winst"],
  [/Pérdida/g, "Verlies"],
  [/Punto de Equilibrio/g, "Break-Even Punt"],
  [/Precio de Equilibrio/g, "Break-Even Koers"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Rendement (ROI)"],
  [/Múltiplo de Retorno/g, "Winstmultiplier"],
  [/Comisiones Totales/g, "Totale Handelskosten"],
  [/Cantidad de BTC/g, "Hoeveelheid BTC"],
  [/Valor Final/g, "Eindwaarde"],
  [/Capital Invertido/g, "Geïnvesteerd Kapitaal"],
  [/Inversión Total/g, "Totale Inleg"],

  // DCA & Savings
  [/Frecuencia/g, "Frequentie"],
  [/Diario/g, "Dagelijks"],
  [/Semanal/g, "Wekelijks"],
  [/Quincenal/g, "Tweewekelijks"],
  [/Mensual/g, "Maandelijks"],
  [/Fecha de Inicio/g, "Startdatum"],
  [/Fecha de Fin/g, "Einddatum"],
  [/Resultados DCA/g, "DCA Resultaten"],
  [/Inversión Única/g, "Eenmalige Inleg (Lump Sum)"],
  [/Estrategia DCA/g, "DCA Strategie"],
  [/Precio Promedio de Compra/g, "Gemiddelde Aankoopprijs"],
  [/Precio Promedio/g, "Gemiddelde Prijs"],
  [/Bitcoins Acumulados/g, "Verzamelde Bitcoins"],
  [/Satoshis Acumulados/g, "Verzamelde Satoshis"],
  [/Precios Históricos/g, "Historische Koersen"],

  // Trading & Leverage
  [/Apalancamiento/g, "Hefboomwerking (Leverage)"],
  [/Precio de Liquidación/g, "Liquidatieprijs"],
  [/Distancia a la Liquidación/g, "Afstand tot Liquidatie"],
  [/Margen Requerido/g, "Vereiste Marge"],
  [/Tamaño de Posición/g, "Positiegrootte"],
  [/Balance de la Cuenta/g, "Accountsaldosaldo"],
  [/Riesgo por Operación/g, "Risico per Trade"],
  [/Precio de Stop Loss/g, "Stop Loss Prijs"],
  [/Precio de Take Profit/g, "Take Profit Prijs"],
  [/Ratio Riesgo\/Beneficio/g, "Risico/Rendementsverhouding"],
  [/Zona Segura/g, "Veilige Zone"],
  [/Zona de Peligro/g, "Gevarenzone"],
  [/Tu Precio de Entrada/g, "Jouw Instapprijs"],
  [/Precio Actual/g, "Huidige Koers"],

  // Mining
  [/Costo de Electricidad/g, "Stroomkosten"],
  [/Consumo Eléctrico/g, "Stroomverbruik"],
  [/Comisión del Pool/g, "Pool Fee"],
  [/Costo del Hardware/g, "Hardwarekosten ASIC"],
  [/Ingreso Diario/g, "Dagelijkse Opbrengst"],
  [/Ingreso Mensual/g, "Maandelijkse Opbrengst"],
  [/Ingreso Anual/g, "Jaarlijkse Opbrengst"],
  [/Costo Eléctrico por Día/g, "Stroomkosten per Dag"],
  [/Ganancia Neta por Día/g, "Nettowinst per Dag"],
  [/Ganancia Neta por Mes/g, "Nettowinst per Maand"],
  [/Tiempo de Retorno/g, "Terugverdientijd"],
  [/días/g, "dagen"],
  [/meses/g, "maanden"],

  // Units
  [/Monto/g, "Bedrag"],
  [/Moneda/g, "Valuta"],
  [/Convertir/g, "Omrekenen"],
  [/Unidad/g, "Eenheid"],
  [/Valores rápidos/g, "Snelle keuzes"],
  [/Precios en Vivo/g, "Live Koersen"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Geen financieel advies"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Alle berekeningen vinden lokaal plaats in je browser"],
  [/Gratis y sin registro/g, "Gratis en zonder registratie"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const nlToolDir = path.join("src/app/nl/tools", m.nlSlug);
  if (!fs.existsSync(nlToolDir)) fs.mkdirSync(nlToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_NL, buildMetadataNl, buildWebAppSchemaNl, buildBreadcrumbSchemaNl } from "@/lib/tool-seo-nl";
import { buildFAQSchemaNl } from "@/lib/tool-faq-nl";
import ToolClient from "./client";
import RelatedToolsNl from "@/components/RelatedToolsNl";
import ToolEducationalNl from "@/components/ToolEducationalNl";
import ToolFaqNl from "@/components/ToolFaqNl";

const SLUG = "${m.nlSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_NL[SLUG];
  if (!seo) return {};
  return buildMetadataNl(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_NL[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaNl(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaNl(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaNl(SLUG);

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
        <ToolEducationalNl slug={SLUG} />
        <ToolFaqNl slug={SLUG} />
        <RelatedToolsNl currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(nlToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Dutch
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/nl/over-ons");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/nl/tools");

  // Apply translations
  for (const [pattern, replacement] of nlTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(nlToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Dutch tool pages & clients!");