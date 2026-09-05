const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Generating 35 Indonesian tool pages & clients...");

const idTranslations = [
  // UI & Actions
  [/Precio de Compra/g, "Harga Beli"],
  [/Precio de compra/g, "Harga beli"],
  [/Precio de Venta/g, "Harga Jual"],
  [/Precio de venta/g, "Harga jual"],
  [/Precio de Entrada/g, "Harga Masuk (Entry)"],
  [/Precio de entrada/g, "Harga masuk (Entry)"],
  [/Precio de Salida/g, "Harga Keluar (Exit)"],
  [/Precio de salida/g, "Harga keluar (Exit)"],
  [/Monto de Inversión/g, "Jumlah Investasi"],
  [/Monto de inversión/g, "Jumlah investasi"],
  [/Cantidad Invertida/g, "Jumlah Investasi"],
  [/Cantidad invertida/g, "Jumlah investasi"],
  [/Comisión de Compra/g, "Biaya Beli (Fee)"],
  [/Comisión de compra/g, "Biaya beli (Fee)"],
  [/Comisión de Venta/g, "Biaya Jual (Fee)"],
  [/Comisión de venta/g, "Biaya jual (Fee)"],
  [/Comisión de Entrada/g, "Biaya Masuk (Fee)"],
  [/Comisión de Salida/g, "Biaya Keluar (Fee)"],
  [/Comisión del Pool/g, "Biaya Mining Pool"],
  [/Comisiones de Cambio/g, "Biaya Exchange"],
  [/Comisiones Totales/g, "Total Biaya Fee"],
  [/Comisiones totales/g, "Total biaya fee"],
  [/Comisiones/g, "Biaya Transaksi"],
  [/Comisión/g, "Biaya Transaksi (Fee)"],
  [/Calcular Ganancia/g, "Hitung Keuntungan"],
  [/Calcular Ganancias/g, "Hitung Keuntungan"],
  [/Calcular/g, "Hitung"],
  [/Restablecer/g, "Reset"],
  [/Reiniciar/g, "Reset"],
  [/Compartir/g, "Bagikan"],
  [/Copiar enlace/g, "Salin Tautan"],
  [/Enlace copiado/g, "Tautan Tersalin!"],
  [/¡Copiado!/g, "Tersalin!"],
  [/Copiado al portapapeles/g, "Tersalin ke clipboard"],
  [/Exportar CSV/g, "Ekspor CSV"],
  [/Resultados/g, "Hasil Kalkulasi"],
  [/Resumen/g, "Ringkasan"],
  [/Publicidad/g, "Iklan"],
  [/Actualizar/g, "Perbarui"],
  [/Fijar compra/g, "Gunakan beli"],
  [/Fijar venta/g, "Gunakan jual"],
  [/Precio actual de/g, "Harga terkini"],
  [/Detalles/g, "Detail"],
  [/Configuración/g, "Pengaturan"],
  [/Opciones avanzadas/g, "Opsi Lanjutan"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "Laba / Rugi Bersih"],
  [/Beneficio Neto/g, "Laba Bersih"],
  [/Beneficio neto/g, "Laba bersih"],
  [/Pérdida Neta/g, "Rugi Bersih"],
  [/Pérdida neta/g, "Rugi bersih"],
  [/Ganancia Total/g, "Total Keuntungan"],
  [/Ganancia total/g, "Total keuntungan"],
  [/Pérdida Total/g, "Total Kerugian"],
  [/Pérdida total/g, "Total kerugian"],
  [/Ganancia \/ Pérdida/g, "Laba / Rugi"],
  [/Ganancia/g, "Keuntungan"],
  [/Pérdida/g, "Kerugian"],
  [/Punto de Equilibrio/g, "Titik Impas (Break-Even)"],
  [/Precio de Equilibrio/g, "Harga Break-Even"],
  [/Break-Even/g, "Break-Even"],
  [/Retorno \(ROI\)/g, "Imbal Hasil (ROI)"],
  [/Múltiplo de Retorno/g, "Kelipatan Modal"],
  [/Cantidad de BTC/g, "Jumlah BTC"],
  [/Valor Final/g, "Nilai Akhir"],
  [/Capital Invertido/g, "Modal Terinvestasi"],
  [/Inversión Total/g, "Total Investasi"],
  [/Inversión total/g, "Total investasi"],

  // DCA & Savings
  [/Frecuencia/g, "Frekuensi"],
  [/Diario/g, "Harian"],
  [/Diaria/g, "Harian"],
  [/Semanal/g, "Mingguan"],
  [/Quincenal/g, "Dua Mingguan"],
  [/Mensual/g, "Bulanan"],
  [/Fecha de Inicio/g, "Tanggal Mulai"],
  [/Fecha de Fin/g, "Tanggal Selesai"],
  [/Resultados DCA/g, "Hasil Simulasi DCA"],
  [/Inversión Única/g, "Investasi Sekaligus (Lump Sum)"],
  [/Estrategia DCA/g, "Strategi DCA"],
  [/Precio Promedio de Compra/g, "Harga Beli Rata-Rata"],
  [/Precio Promedio/g, "Harga Rata-Rata"],
  [/Bitcoins Acumulados/g, "Bitcoin Terakumulasi"],
  [/Satoshis Acumulados/g, "Satoshi Terakumulasi"],
  [/Precios Históricos/g, "Harga Historis"],

  // Trading & Leverage
  [/Apalancamiento/g, "Leverage"],
  [/Precio de Liquidación/g, "Harga Likuidasi"],
  [/Distancia a la Liquidación/g, "Jarak ke Likuidasi"],
  [/Margen Requerido/g, "Margin yang Dibutuhkan"],
  [/Tamaño de Posición/g, "Ukuran Posisi"],
  [/Balance de la Cuenta/g, "Saldo Akun"],
  [/Riesgo por Operación/g, "Risiko per Trade"],
  [/Precio de Stop Loss/g, "Harga Stop Loss"],
  [/Precio de Take Profit/g, "Harga Take Profit"],
  [/Ratio Riesgo\/Beneficio/g, "Rasio Risiko/Keuntungan (R:R)"],
  [/Zona Segura/g, "Zona Aman"],
  [/Zona de Peligro/g, "Zona Bahaya"],
  [/Tu Precio de Entrada/g, "Harga Masuk Anda"],
  [/Precio Actual/g, "Harga Saat Ini"],

  // Mining
  [/Costo de Electricidad/g, "Tarif Listrik"],
  [/Consumo Eléctrico/g, "Konsumsi Daya Listrik"],
  [/Costo del Hardware/g, "Biaya Perangkat Keras (ASIC)"],
  [/Ingreso Diario/g, "Pendapatan Harian"],
  [/Ingreso Mensual/g, "Pendapatan Bulanan"],
  [/Ingreso Anual/g, "Pendapatan Tahunan"],
  [/Costo Eléctrico por Día/g, "Biaya Listrik per Hari"],
  [/Ganancia Neta por Día/g, "Laba Bersih per Hari"],
  [/Ganancia Neta por Mes/g, "Laba Bersih per Bulan"],
  [/Tiempo de Retorno/g, "Waktu Balik Modal (ROI)"],
  [/días/g, "hari"],
  [/meses/g, "bulan"],
  [/años/g, "tahun"],

  // Units
  [/Monto/g, "Jumlah"],
  [/Moneda/g, "Mata Uang"],
  [/Convertir/g, "Konversi"],
  [/Unidad/g, "Unit"],
  [/Valores rápidos/g, "Pilihan Cepat"],
  [/Precios en Vivo/g, "Harga Live"],

  // Indicators & Halving
  [/Miedo Extremo/g, "Ketakutan Ekstrem (Extreme Fear)"],
  [/Miedo/g, "Takut (Fear)"],
  [/Codicia Extrema/g, "Keserakahan Ekstrem (Extreme Greed)"],
  [/Codicia/g, "Serakah (Greed)"],
  [/Sentimiento del Mercado/g, "Sentimen Pasar"],
  [/Días hasta el Halving/g, "Hari Menuju Halving"],
  [/Bloques Restantes/g, "Sisa Blok"],
  [/Recompensa de Bloque Actual/g, "Reward Blok Saat Ini"],
  [/Después del Halving/g, "Setelah Halving"],
  [/Ciclos Históricos/g, "Siklus Historis"],

  // Common phrases
  [/No es asesoramiento financiero/g, "Bukan nasihat keuangan"],
  [/Todos los cálculos se realizan localmente en el navegador/g, "Semua perhitungan diproses secara lokal di browser"],
  [/Gratis y sin registro/g, "Gratis dan tanpa registrasi"],
];

for (const m of SLUG_MAP) {
  const esClientPath = path.join("src/app/es/herramientas", m.esSlug, "client.tsx");
  if (!fs.existsSync(esClientPath)) {
    console.error(`Es client missing: ${esClientPath}`);
    continue;
  }

  const idToolDir = path.join("src/app/id/alat", m.idSlug);
  if (!fs.existsSync(idToolDir)) fs.mkdirSync(idToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_ID, buildMetadataId, buildWebAppSchemaId, buildBreadcrumbSchemaId } from "@/lib/tool-seo-id";
import { buildFAQSchemaId } from "@/lib/tool-faq-id";
import ToolClient from "./client";
import RelatedToolsId from "@/components/RelatedToolsId";
import ToolEducationalId from "@/components/ToolEducationalId";
import ToolFaqId from "@/components/ToolFaqId";

const SLUG = "${m.idSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_ID[SLUG];
  if (!seo) return {};
  return buildMetadataId(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_ID[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaId(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaId(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaId(SLUG);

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
        <ToolEducationalId slug={SLUG} />
        <ToolFaqId slug={SLUG} />
        <RelatedToolsId currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(idToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Indonesian
  let esClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Replace links
  esClientCode = esClientCode.replace(/\/es\/sobre-nosotros/g, "/id/tentang-kami");
  esClientCode = esClientCode.replace(/\/es\/herramientas/g, "/id/alat");

  // Apply translations
  for (const [pattern, replacement] of idTranslations) {
    esClientCode = esClientCode.replace(pattern, replacement);
  }

  // Also replace Spanish tool title and description on top of client with Indonesian
  esClientCode = esClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameId}</h1>`
  );
  esClientCode = esClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descId}</p>`
  );

  fs.writeFileSync(path.join(idToolDir, "client.tsx"), esClientCode, "utf-8");
}

console.log("Successfully generated all 35 Indonesian tool pages & clients!");
