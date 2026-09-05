const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Polish tool pages & clients...");

const plTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Cena Zakupu"],
  [/Precio de Venta/g, "Cena Sprzedaży"],
  [/Precio de Entrada/g, "Cena Wejścia"],
  [/Precio de Salida/g, "Cena Wyjścia"],
  [/Monto de Inversión/g, "Kwota Inwestycji"],
  [/Cantidad Invertida/g, "Kwota Inwestycji"],
  [/Comisión de Compra/g, "Prowizja Zakupu"],
  [/Comisión de Venta/g, "Prowizja Sprzedaży"],
  [/Comisión/g, "Prowizja"],
  [/Comisiones/g, "Prowizje Handlowe"],
  [/Calcular Ganancia/g, "Oblicz Zysk"],
  [/Calcular/g, "Oblicz"],
  [/Restablecer/g, "Resetuj"],
  [/Reiniciar/g, "Resetuj"],
  [/Compartir/g, "Udostępnij"],
  [/Copiar enlace/g, "Kopiuj link"],
  [/Enlace copiado/g, "Link skopiowany!"],
  [/¡Copiado!/g, "Skopiowano!"],
  [/Copiado al portapapeles/g, "Skopiowano do schowka"],
  [/Exportar CSV/g, "Eksportuj CSV"],
  [/Resultados/g, "Wyniki"],
  [/Resumen/g, "Podsumowanie"],
  [/Publicidad/g, "Reklama"],
  [/Actualizar/g, "Odśwież"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Zysk / Strata Netto"],
  [/Beneficio Neto/g, "Zysk Netto"],
  [/Pérdida Neta/g, "Strata Netto"],
  [/Ganancia Total/g, "Całkowity Zysk"],
  [/Pérdida Total/g, "Całkowita Strata"],
  [/Ganancia \/ Pérdida/g, "Zysk / Strata"],
  [/Ganancia/g, "Zysk"],
  [/Pérdida/g, "Strata"],
  [/Punto de Equilibrio/g, "Punkt Równowagi (Break-Even)"],
  [/Precio de Equilibrio/g, "Cena Break-Even"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Zwrot z Inwestycji (ROI)"],
  [/Múltiplo de Retorno/g, "Mnożnik Zysku"],
  [/Comisiones Totales/g, "Łączne Prowizje"],
  [/Cantidad de BTC/g, "Ilość BTC"],
  [/Valor Final/g, "Wartość Końcowa"],
  [/Capital Invertido/g, "Zainwestowany Kapitał"],
  [/Inversión Total/g, "Łączna Inwestycja"],

  // DCA & Savings
  [/Frecuencia/g, "Częstotliwość"],
  [/Diario/g, "Dziennie"],
  [/Semanal/g, "Tygodniowo"],
  [/Quincenal/g, "Co 2 Tygodnie"],
  [/Mensual/g, "Miesięcznie"],
  [/Fecha de Inicio/g, "Data Początkowa"],
  [/Fecha de Fin/g, "Data Końcowa"],
  [/Resultados DCA/g, "Wyniki DCA"],
  [/Inversión Única/g, "Inwestycja Jednorazowa (Lump Sum)"],
  [/Estrategia DCA/g, "Strategia DCA"],
  [/Precio Promedio de Compra/g, "Średnia Cena Zakupu"],
  [/Precio Promedio/g, "Średnia Cena"],
  [/Bitcoins Acumulados/g, "Zgromadzone Bitcoiny"],
  [/Satoshis Acumulados/g, "Zgromadzone Satoshis"],
  [/Precios Históricos/g, "Ceny Historyczne"],

  // Trading & Leverage
  [/Apalancamiento/g, "Dźwignia Finansowa (Leverage)"],
  [/Precio de Liquidación/g, "Cena Likwidacji"],
  [/Distancia a la Liquidación/g, "Dystans do Likwidacji"],
  [/Margen Requerido/g, "Wymagany Depozyt"],
  [/Tamaño de Posición/g, "Wielkość Pozycji"],
  [/Balance de la Cuenta/g, "Saldo Konta"],
  [/Riesgo por Operación/g, "Ryzyko na Transakcję"],
  [/Precio de Stop Loss/g, "Cena Stop Loss"],
  [/Precio de Take Profit/g, "Cena Take Profit"],
  [/Ratio Riesgo\/Beneficio/g, "Stosunek Zysku do Ryzyka"],
  [/Zona Segura/g, "Strefa Bezpieczna"],
  [/Zona de Peligro/g, "Strefa Zagrożenia"],
  [/Tu Precio de Entrada/g, "Twoja Cena Wejścia"],
  [/Precio Actual/g, "Aktualna Cena"],

  // Mining
  [/Costo de Electricidad/g, "Koszt Energii Elektrycznej"],
  [/Consumo Eléctrico/g, "Zużycie Energii"],
  [/Comisión del Pool/g, "Prowizja Poola (Pool Fee)"],
  [/Costo del Hardware/g, "Koszt Sprzętu ASIC"],
  [/Ingreso Diario/g, "Przychód Dzienny"],
  [/Ingreso Mensual/g, "Przychód Miesięczny"],
  [/Ingreso Anual/g, "Przychód Roczny"],
  [/Costo Eléctrico por Día/g, "Koszt Prądu Dziennie"],
  [/Ganancia Neta por Día/g, "Zysk Netto Dziennie"],
  [/Ganancia Neta por Mes/g, "Zysk Netto Miesięcznie"],
  [/Tiempo de Retorno/g, "Okres Zwrotu"],
  [/días/g, "dni"],
  [/meses/g, "miesięcy"],

  // Units
  [/Monto/g, "Kwota"],
  [/Moneda/g, "Waluta"],
  [/Convertir/g, "Przelicz"],
  [/Unidad/g, "Jednostka"],
  [/Valores rápidos/g, "Szybki wybór"],
  [/Precios en Vivo/g, "Ceny na Żywo"],

  // Common phrases
  [/No es asesoramiento financiero/g, "To nie jest porada finansowa"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Wszystkie obliczenia są wykonywane lokalnie w przeglądarce"],
  [/Gratis y sin registro/g, "Darmowe i bez rejestracji"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const plToolDir = path.join("src/app/pl/narzedzia", m.plSlug);
  if (!fs.existsSync(plToolDir)) fs.mkdirSync(plToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_PL, buildMetadataPl, buildWebAppSchemaPl, buildBreadcrumbSchemaPl } from "@/lib/tool-seo-pl";
import { buildFAQSchemaPl } from "@/lib/tool-faq-pl";
import ToolClient from "./client";
import RelatedToolsPl from "@/components/RelatedToolsPl";
import ToolEducationalPl from "@/components/ToolEducationalPl";
import ToolFaqPl from "@/components/ToolFaqPl";

const SLUG = "${m.plSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_PL[SLUG];
  if (!seo) return {};
  return buildMetadataPl(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_PL[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaPl(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaPl(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaPl(SLUG);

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
        <ToolEducationalPl slug={SLUG} />
        <ToolFaqPl slug={SLUG} />
        <RelatedToolsPl currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(plToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Polish
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/pl/o-nas");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/pl/narzedzia");

  // Apply translations
  for (const [pattern, replacement] of plTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(plToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Polish tool pages & clients!");