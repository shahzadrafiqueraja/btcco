const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Portuguese tool pages & clients...");

const ptTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Preço de Compra"],
  [/Precio de Venta/g, "Preço de Venda"],
  [/Precio de Entrada/g, "Preço de Entrada"],
  [/Precio de Salida/g, "Preço de Saída"],
  [/Monto de Inversión/g, "Valor Investido"],
  [/Cantidad Invertida/g, "Valor Investido"],
  [/Comisión de Compra/g, "Taxa de Compra"],
  [/Comisión de Venta/g, "Taxa de Venda"],
  [/Comisión/g, "Taxa"],
  [/Comisiones/g, "Taxas"],
  [/Calcular Ganancia/g, "Calcular Lucro"],
  [/Calcular/g, "Calcular"],
  [/Restablecer/g, "Limpar"],
  [/Reiniciar/g, "Limpar"],
  [/Compartir/g, "Compartilhar"],
  [/Copiar enlace/g, "Copiar link"],
  [/Enlace copiado/g, "Link copiado!"],
  [/¡Copiado!/g, "Copiado!"],
  [/Copiado al portapapeles/g, "Copiado para a área de transferência"],
  [/Exportar CSV/g, "Exportar CSV"],
  [/Resultados/g, "Resultados"],
  [/Resumen/g, "Resumo"],
  [/Publicidad/g, "Publicidade"],
  [/Actualizar/g, "Atualizar"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Lucro Líquido / Prejuízo"],
  [/Beneficio Neto/g, "Lucro Líquido"],
  [/Pérdida Neta/g, "Prejuízo Líquido"],
  [/Ganancia Total/g, "Lucro Total"],
  [/Pérdida Total/g, "Prejuízo Total"],
  [/Ganancia \/ Pérdida/g, "Lucro / Prejuízo"],
  [/Ganancia/g, "Lucro"],
  [/Pérdida/g, "Prejuízo"],
  [/Punto de Equilibrio/g, "Ponto de Equilíbrio (Break-Even)"],
  [/Precio de Equilibrio/g, "Preço de Equilíbrio (Break-Even)"],
  [/Break-Even/g, "Ponto de Equilíbrio"],
  [/Retorno \(ROI\)/g, "Retorno (ROI)"],
  [/Múltiplo de Retorno/g, "Múltiplo de Retorno"],
  [/Comisiones Totales/g, "Taxas Totais"],
  [/Cantidad de BTC/g, "Quantidade de BTC"],
  [/Valor Final/g, "Valor Final"],
  [/Capital Invertido/g, "Capital Investido"],
  [/Inversión Total/g, "Investimento Total"],

  // DCA & Savings
  [/Frecuencia/g, "Frequência"],
  [/Diario/g, "Diário"],
  [/Semanal/g, "Semanal"],
  [/Quincenal/g, "Quinzenal"],
  [/Mensual/g, "Mensal"],
  [/Fecha de Inicio/g, "Data de Início"],
  [/Fecha de Fin/g, "Data de Fim"],
  [/Resultados DCA/g, "Resultados DCA"],
  [/Inversión Única/g, "Aporte Único (Lump Sum)"],
  [/Estrategia DCA/g, "Estratégia DCA"],
  [/Precio Promedio de Compra/g, "Preço Médio de Compra"],
  [/Precio Promedio/g, "Preço Médio"],
  [/Bitcoins Acumulados/g, "Bitcoins Acumulados"],
  [/Satoshis Acumulados/g, "Satoshis Acumulados"],
  [/Precios Históricos/g, "Cotações Históricas"],

  // Trading & Leverage
  [/Apalancamiento/g, "Alavancagem"],
  [/Precio de Liquidación/g, "Preço de Liquidação"],
  [/Distancia a la Liquidación/g, "Distância até a Liquidação"],
  [/Margen Requerido/g, "Margem Necessária"],
  [/Tamaño de Posición/g, "Tamanho da Posição"],
  [/Balance de la Cuenta/g, "Saldo da Conta"],
  [/Riesgo por Operación/g, "Risco por Operação"],
  [/Precio de Stop Loss/g, "Preço de Stop Loss"],
  [/Precio de Take Profit/g, "Preço de Take Profit"],
  [/Ratio Riesgo\/Beneficio/g, "Relação Risco/Retorno"],
  [/Zona Segura/g, "Zona Segura"],
  [/Zona de Peligro/g, "Zona de Perigo"],
  [/Tu Precio de Entrada/g, "Seu Preço de Entrada"],
  [/Precio Actual/g, "Preço Atual"],

  // Mining
  [/Costo de Electricidad/g, "Custo de Energia"],
  [/Consumo Eléctrico/g, "Consumo de Energia"],
  [/Comisión del Pool/g, "Taxa da Pool"],
  [/Costo del Hardware/g, "Custo do Hardware ASIC"],
  [/Ingreso Diario/g, "Receita Diária"],
  [/Ingreso Mensual/g, "Receita Mensal"],
  [/Ingreso Anual/g, "Receita Anual"],
  [/Costo Eléctrico por Día/g, "Custo de Energia por Dia"],
  [/Ganancia Neta por Día/g, "Lucro Líquido por Dia"],
  [/Ganancia Neta por Mes/g, "Lucro Líquido por Mês"],
  [/Tiempo de Retorno/g, "Prazo de Amortização (Payback)"],
  [/días/g, "dias"],
  [/meses/g, "meses"],

  // Units
  [/Monto/g, "Valor"],
  [/Moneda/g, "Moeda"],
  [/Convertir/g, "Converter"],
  [/Unidad/g, "Unidade"],
  [/Valores rápidos/g, "Seleção rápida"],
  [/Precios en Vivo/g, "Cotações ao Vivo"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Não é recomendação financeira"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Todos os cálculos são executados localmente no seu navegador"],
  [/Gratis y sin registro/g, "Gratuito e sem cadastro"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const ptToolDir = path.join("src/app/pt/ferramentas", m.ptSlug);
  if (!fs.existsSync(ptToolDir)) fs.mkdirSync(ptToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_PT, buildMetadataPt, buildWebAppSchemaPt, buildBreadcrumbSchemaPt } from "@/lib/tool-seo-pt";
import { buildFAQSchemaPt } from "@/lib/tool-faq-pt";
import ToolClient from "./client";
import RelatedToolsPt from "@/components/RelatedToolsPt";
import ToolEducationalPt from "@/components/ToolEducationalPt";
import ToolFaqPt from "@/components/ToolFaqPt";

const SLUG = "${m.ptSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_PT[SLUG];
  if (!seo) return {};
  return buildMetadataPt(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_PT[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaPt(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaPt(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaPt(SLUG);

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
        <ToolEducationalPt slug={SLUG} />
        <ToolFaqPt slug={SLUG} />
        <RelatedToolsPt currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(ptToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Portuguese
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/pt/sobre-nos");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/pt/ferramentas");

  // Apply translations
  for (const [pattern, replacement] of ptTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(ptToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Portuguese tool pages & clients!");