const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Italian tool pages & clients...");

const itTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Prezzo di Acquisto"],
  [/Precio de Venta/g, "Prezzo di Vendita"],
  [/Precio de Entrada/g, "Prezzo di Ingresso"],
  [/Precio de Salida/g, "Prezzo di Uscita"],
  [/Monto de Inversión/g, "Importo Investito"],
  [/Cantidad Invertida/g, "Importo Investito"],
  [/Comisión de Compra/g, "Commissione di Acquisto"],
  [/Comisión de Venta/g, "Commissione di Vendita"],
  [/Comisión/g, "Commissione"],
  [/Comisiones/g, "Commissioni"],
  [/Calcular Ganancia/g, "Calcola Profitto"],
  [/Calcular/g, "Calcola"],
  [/Restablecer/g, "Reimposta"],
  [/Reiniciar/g, "Reimposta"],
  [/Compartir/g, "Condividi"],
  [/Copiar enlace/g, "Copia link"],
  [/Enlace copiado/g, "Link copiato!"],
  [/¡Copiado!/g, "Copiato!"],
  [/Copiado al portapapeles/g, "Copiato negli appunti"],
  [/Exportar CSV/g, "Esporta CSV"],
  [/Resultados/g, "Risultati"],
  [/Resumen/g, "Riepilogo"],
  [/Publicidad/g, "Pubblicità"],
  [/Actualizar/g, "Aggiorna"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Profitto Netto / Perdita"],
  [/Beneficio Neto/g, "Profitto Netto"],
  [/Pérdida Neta/g, "Perdita Netta"],
  [/Ganancia Total/g, "Profitto Totale"],
  [/Pérdida Total/g, "Perdita Totale"],
  [/Ganancia \/ Pérdida/g, "Profitto / Perdita"],
  [/Ganancia/g, "Profitto"],
  [/Pérdida/g, "Perdita"],
  [/Punto de Equilibrio/g, "Livello di Pareggio (Break-Even)"],
  [/Precio de Equilibrio/g, "Prezzo di Pareggio (Break-Even)"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Rendimento (ROI)"],
  [/Múltiplo de Retorno/g, "Moltiplicatore di Rendimento"],
  [/Comisiones Totales/g, "Commissioni Totali"],
  [/Cantidad de BTC/g, "Quantità di BTC"],
  [/Valor Final/g, "Valore Finale"],
  [/Capital Invertido/g, "Capitale Investito"],
  [/Inversión Total/g, "Investimento Totale"],

  // DCA & Savings
  [/Frecuencia/g, "Frequenza"],
  [/Diario/g, "Giornaliero"],
  [/Semanal/g, "Settimanale"],
  [/Quincenal/g, "Quindicinale"],
  [/Mensual/g, "Mensile"],
  [/Fecha de Inicio/g, "Data di Inizio"],
  [/Fecha de Fin/g, "Data di Fine"],
  [/Resultados DCA/g, "Risultati DCA"],
  [/Inversión Única/g, "Investimento Unico (Lump Sum)"],
  [/Estrategia DCA/g, "Strategia DCA"],
  [/Precio Promedio de Compra/g, "Prezzo Medio di Acquisto"],
  [/Precio Promedio/g, "Prezzo Medio"],
  [/Bitcoins Acumulados/g, "Bitcoin Accumulati"],
  [/Satoshis Acumulados/g, "Satoshi Accumulati"],
  [/Precios Históricos/g, "Prezzi Storici"],

  // Trading & Leverage
  [/Apalancamiento/g, "Leva Finanziaria"],
  [/Precio de Liquidación/g, "Prezzo di Liquidazione"],
  [/Distancia a la Liquidación/g, "Distanza dalla Liquidazione"],
  [/Margen Requerido/g, "Margine Richiesto"],
  [/Tamaño de Posición/g, "Dimensione della Posizione"],
  [/Balance de la Cuenta/g, "Saldo del Conto"],
  [/Riesgo por Operación/g, "Rischio per Operazione"],
  [/Precio de Stop Loss/g, "Prezzo di Stop Loss"],
  [/Precio de Take Profit/g, "Prezzo di Take Profit"],
  [/Ratio Riesgo\/Beneficio/g, "Rapporto Rischio/Rendimento"],
  [/Zona Segura/g, "Zona di Sicurezza"],
  [/Zona de Peligro/g, "Zona Critica"],
  [/Tu Precio de Entrada/g, "Tuo Prezzo di Ingresso"],
  [/Precio Actual/g, "Prezzo Attuale"],

  // Mining
  [/Costo de Electricidad/g, "Costo dell'Elettricità"],
  [/Consumo Eléctrico/g, "Consumo Elettrico"],
  [/Comisión del Pool/g, "Commissione del Pool"],
  [/Costo del Hardware/g, "Costo Hardware ASIC"],
  [/Ingreso Diario/g, "Ricavo Giornaliero"],
  [/Ingreso Mensual/g, "Ricavo Mensile"],
  [/Ingreso Anual/g, "Ricavo Annuale"],
  [/Costo Eléctrico por Día/g, "Costo Elettrico Giornaliero"],
  [/Ganancia Neta por Día/g, "Profitto Netto Giornaliero"],
  [/Ganancia Neta por Mes/g, "Profitto Netto Mensile"],
  [/Tiempo de Retorno/g, "Tempo di Ammortamento"],
  [/días/g, "giorni"],
  [/meses/g, "mesi"],

  // Units
  [/Monto/g, "Importo"],
  [/Moneda/g, "Valuta"],
  [/Convertir/g, "Converti"],
  [/Unidad/g, "Unità"],
  [/Valores rápidos/g, "Scelte rapide"],
  [/Precios en Vivo/g, "Prezzi dal Vivo"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Non costituisce consulenza finanziaria"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Tutti i calcoli vengono elaborati localmente nel tuo browser"],
  [/Gratis y sin registro/g, "Gratuito e senza registrazione"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const itToolDir = path.join("src/app/it/strumenti", m.itSlug);
  if (!fs.existsSync(itToolDir)) fs.mkdirSync(itToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_IT, buildMetadataIt, buildWebAppSchemaIt, buildBreadcrumbSchemaIt } from "@/lib/tool-seo-it";
import { buildFAQSchemaIt } from "@/lib/tool-faq-it";
import ToolClient from "./client";
import RelatedToolsIt from "@/components/RelatedToolsIt";
import ToolEducationalIt from "@/components/ToolEducationalIt";
import ToolFaqIt from "@/components/ToolFaqIt";

const SLUG = "${m.itSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_IT[SLUG];
  if (!seo) return {};
  return buildMetadataIt(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_IT[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaIt(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaIt(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaIt(SLUG);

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
        <ToolEducationalIt slug={SLUG} />
        <ToolFaqIt slug={SLUG} />
        <RelatedToolsIt currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(itToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Italian
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/it/chi-siamo");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/it/strumenti");

  // Apply translations
  for (const [pattern, replacement] of itTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(itToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Italian tool pages & clients!");