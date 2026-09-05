const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 Turkish tool pages & clients...");

const trTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Alış Fiyatı"],
  [/Precio de Venta/g, "Satış Fiyatı"],
  [/Precio de Entrada/g, "Giriş Fiyatı"],
  [/Precio de Salida/g, "Çıkış Fiyatı"],
  [/Monto de Inversión/g, "Yatırım Tutarı"],
  [/Cantidad Invertida/g, "Yatırım Tutarı"],
  [/Comisión de Compra/g, "Alış Komisyonu"],
  [/Comisión de Venta/g, "Satış Komisyonu"],
  [/Comisión/g, "Komisyon"],
  [/Comisiones/g, "Borsa Komisyonları"],
  [/Calcular Ganancia/g, "Kârı Hesapla"],
  [/Calcular/g, "Hesapla"],
  [/Restablecer/g, "Sıfırla"],
  [/Reiniciar/g, "Sıfırla"],
  [/Compartir/g, "Paylaş"],
  [/Copiar enlace/g, "Bağlantıyı kopyala"],
  [/Enlace copiado/g, "Bağlantı kopyalandı!"],
  [/¡Copiado!/g, "Kopyalandı!"],
  [/Copiado al portapapeles/g, "Panoya kopyalandı"],
  [/Exportar CSV/g, "CSV Olarak İndir"],
  [/Resultados/g, "Sonuçlar"],
  [/Resumen/g, "Özet"],
  [/Publicidad/g, "Reklam"],
  [/Actualizar/g, "Yenile"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Net Kâr / Zarar"],
  [/Beneficio Neto/g, "Net Kâr"],
  [/Pérdida Neta/g, "Net Zarar"],
  [/Ganancia Total/g, "Toplam Kâr"],
  [/Pérdida Total/g, "Toplam Zarar"],
  [/Ganancia \/ Pérdida/g, "Kâr / Zarar"],
  [/Ganancia/g, "Kâr"],
  [/Pérdida/g, "Zarar"],
  [/Punto de Equilibrio/g, "Başabaş Noktası (Break-Even)"],
  [/Precio de Equilibrio/g, "Başabaş Fiyatı"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Yatırım Getirisi (ROI)"],
  [/Múltiplo de Retorno/g, "Kâr Çarpanı"],
  [/Comisiones Totales/g, "Toplam Komisyonlar"],
  [/Cantidad de BTC/g, "BTC Miktarı"],
  [/Valor Final/g, "Son Değer"],
  [/Capital Invertido/g, "Yatırılan Sermaye"],
  [/Inversión Total/g, "Toplam Yatırım"],

  // DCA & Savings
  [/Frecuencia/g, "Sıklık"],
  [/Diario/g, "Günlük"],
  [/Semanal/g, "Haftalık"],
  [/Quincenal/g, "2 Haftalık"],
  [/Mensual/g, "Aylık"],
  [/Fecha de Inicio/g, "Başlangıç Tarihi"],
  [/Fecha de Fin/g, "Bitiş Tarihi"],
  [/Resultados DCA/g, "DCA Sonuçları"],
  [/Inversión Única/g, "Tek Seferlik Alım (Lump Sum)"],
  [/Estrategia DCA/g, "DCA Stratejisi"],
  [/Precio Promedio de Compra/g, "Ortalama Alış Fiyatı"],
  [/Precio Promedio/g, "Ortalama Fiyat"],
  [/Bitcoins Acumulados/g, "Biriken Bitcoin"],
  [/Satoshis Acumulados/g, "Biriken Satoshi"],
  [/Precios Históricos/g, "Geçmiş Fiyatlar"],

  // Trading & Leverage
  [/Apalancamiento/g, "Kaldıraç Oranı (Leverage)"],
  [/Precio de Liquidación/g, "Tasfiye (Likidasyon) Fiyatı"],
  [/Distancia a la Liquidación/g, "Likidasyona Kalan Mesafe"],
  [/Margen Requerido/g, "Gereken Teminat"],
  [/Tamaño de Posición/g, "Pozisyon Büyüklüğü"],
  [/Balance de la Cuenta/g, "Hesap Bakiyesi"],
  [/Riesgo por Operación/g, "İşlem Başına Risk"],
  [/Precio de Stop Loss/g, "Stop Loss Fiyatı"],
  [/Precio de Take Profit/g, "Take Profit Fiyatı"],
  [/Ratio Riesgo\/Beneficio/g, "Risk/Kazanç Oranı"],
  [/Zona Segura/g, "Güvenli Bölge"],
  [/Zona de Peligro/g, "Tehlike Bölgesi"],
  [/Tu Precio de Entrada/g, "Giriş Fiyatınız"],
  [/Precio Actual/g, "Güncel Fiyat"],

  // Mining
  [/Costo de Electricidad/g, "Elektrik Maliyeti"],
  [/Consumo Eléctrico/g, "Elektrik Tüketimi"],
  [/Comisión del Pool/g, "Havuz Komisyonu (Pool Fee)"],
  [/Costo del Hardware/g, "ASIC Cihaz Maliyeti"],
  [/Ingreso Diario/g, "Günlük Gelir"],
  [/Ingreso Mensual/g, "Aylık Gelir"],
  [/Ingreso Anual/g, "Yıllık Gelir"],
  [/Costo Eléctrico por Día/g, "Günlük Elektrik Masrafı"],
  [/Ganancia Neta por Día/g, "Günlük Net Kazanç"],
  [/Ganancia Neta por Mes/g, "Aylık Net Kazanç"],
  [/Tiempo de Retorno/g, "Geri Dönüş Süresi"],
  [/días/g, "gün"],
  [/meses/g, "ay"],

  // Units
  [/Monto/g, "Tutar"],
  [/Moneda/g, "Para Birimi"],
  [/Convertir/g, "Dönüştür"],
  [/Unidad/g, "Birim"],
  [/Valores rápidos/g, "Hızlı seçim"],
  [/Precios en Vivo/g, "Canlı Fiyatlar"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Yatırım tavsiyesi değildir"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Tüm hesaplamalar tarayıcınızda yerel olarak yapılır"],
  [/Gratis y sin registro/g, "Ücretsiz ve kayıtsız"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const trToolDir = path.join("src/app/tr/araclar", m.trSlug);
  if (!fs.existsSync(trToolDir)) fs.mkdirSync(trToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_TR, buildMetadataTr, buildWebAppSchemaTr, buildBreadcrumbSchemaTr } from "@/lib/tool-seo-tr";
import { buildFAQSchemaTr } from "@/lib/tool-faq-tr";
import ToolClient from "./client";
import RelatedToolsTr from "@/components/RelatedToolsTr";
import ToolEducationalTr from "@/components/ToolEducationalTr";
import ToolFaqTr from "@/components/ToolFaqTr";

const SLUG = "${m.trSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_TR[SLUG];
  if (!seo) return {};
  return buildMetadataTr(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_TR[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaTr(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaTr(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaTr(SLUG);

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
        <ToolEducationalTr slug={SLUG} />
        <ToolFaqTr slug={SLUG} />
        <RelatedToolsTr currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(trToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Turkish
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/tr/hakkimizda");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/tr/araclar");

  // Apply translations
  for (const [pattern, replacement] of trTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  fs.writeFileSync(path.join(trToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Turkish tool pages & clients!");