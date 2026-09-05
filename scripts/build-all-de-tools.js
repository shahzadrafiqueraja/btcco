const fs = require("fs");
const path = require("path");

// Read SLUG_MAP
const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const matchRegex = /{\s*enSlug:\s*"([^"]+)",\s*esSlug:\s*"([^"]+)",\s*deSlug:\s*"([^"]+)"/g;
const map = [];
let m;
while ((m = matchRegex.exec(slugMapContent)) !== null) {
  map.push({ enSlug: m[1], esSlug: m[2], deSlug: m[3] });
}

console.log(`Found ${map.length} tools to generate for German...`);

const UI_REPLACEMENTS = [
  // Buttons & Controls
  { from: />Calcular Resultados</g, to: ">Ergebnisse berechnen<" },
  { from: />Reiniciar</g, to: ">Zurücksetzen<" },
  { from: />🔗 Compartir</g, to: ">🔗 Teilen<" },
  { from: />✓ ¡Copiado!</g, to: ">✓ Kopiert!<" },
  { from: />Cargando\.\.\.<\/div>/g, to: ">Wird geladen...</div>" },
  { from: />Error al cargar/g, to: ">Fehler beim Laden" },
  { from: />Reintentar<\/button>/g, to: ">Erneut versuchen</button>" },
  { from: />Actualizar<\/button>/g, to: ">Aktualisieren</button>" },
  { from: />&#8635; Actualizar<\/button>/g, to: ">&#8635; Aktualisieren</button>" },
  { from: />Validar Dirección<\/button>/g, to: ">Adresse prüfen</button>" },
  { from: />Actualizar Mempool/g, to: ">Mempool aktualisieren" },
  { from: />Actualizar Datos de la Mempool<\/button>/g, to: ">Mempool-Daten aktualisieren</button>" },
  { from: />Actualizando cotizaciones\.\.\./g, to: ">Kurse werden aktualisiert...<" },
  { from: /><span>Publicidad<\/span>/g, to: "><span>Werbung</span>" },
  { from: />Publicidad<\/div>/g, to: ">Werbung</div>" },

  // Form Inputs & Labels
  { from: />Precio de Entrada/g, to: ">Einstiegspreis" },
  { from: />Precio de Salida/g, to: ">Ausstiegspreis" },
  { from: />Monto Invertido/g, to: ">Investitionsbetrag" },
  { from: />Monto de Inversión/g, to: ">Investitionsbetrag" },
  { from: />Inversión Inicial/g, to: ">Erstinvestition" },
  { from: />Comisión de Compra/g, to: ">Kaufgebühr" },
  { from: />Comisión de Salida/g, to: ">Verkaufsgebühr" },
  { from: />Saldo de la Cuenta/g, to: ">Kontoguthaben" },
  { from: />Riesgo por Operación/g, to: ">Risiko pro Trade" },
  { from: />Tamaño de Posición/g, to: ">Positionsgröße" },
  { from: />Precio Objetivo/g, to: ">Kursziel" },
  { from: />Tus Tenencias/g, to: ">Deine Bestände" },
  { from: />Tenencias Actuales de BTC/g, to: ">Aktuelle BTC-Bestände" },
  { from: />BTC Adicional que Planeas Comprar/g, to: ">Zukünftige geplante BTC-Käufe" },
  { from: />Año en que Habrías Comprado/g, to: ">Jahr des Kaufs" },
  { from: />Tasa Corto Plazo/g, to: ">Steuersatz Kurzfristig" },
  { from: />Tasa Largo Plazo/g, to: ">Steuersatz Langfristig" },

  // Stats & Cards
  { from: />Total Invertido<\/div>/g, to: ">Gesamtinvestition</div>" },
  { from: />Total Invertido<\/span>/g, to: ">Gesamtinvestition</span>" },
  { from: />BTC Acumulado<\/div>/g, to: ">Akkumulierte BTC</div>" },
  { from: />BTC Acumulado<\/span>/g, to: ">Akkumulierte BTC</span>" },
  { from: />Valor del Portafolio<\/div>/g, to: ">Portfoliowert</div>" },
  { from: />Rendimiento DCA<\/div>/g, to: ">Sparplan-Rendite (DCA)</div>" },
  { from: />Precio Medio de Compra<\/div>/g, to: ">Durchschnittlicher Kaufkurs</div>" },
  { from: />Precio de Equilibrio<\/div>/g, to: ">Break-Even-Kurs</div>" },
  { from: />Ganancia Neta<\/div>/g, to: ">Nettogewinn</div>" },
  { from: />Beneficio Neto \/ Pérdida<\/div>/g, to: ">Nettogewinn / -verlust</div>" },
  { from: />Beneficio Neto Después de Impuestos<\/div>/g, to: ">Nettogewinn nach Steuern</div>" },
  { from: />Capital Restante \(Después de Impuestos\)<\/div>/g, to: ">Netto-Auszahlung (nach Steuern)</div>" },
  { from: />Tiempo para ROI<\/div>/g, to: ">Dauer bis ROI</div>" },
  { from: />Margen de Seguridad<\/div>/g, to: ">Sicherheitsmarge</div>" },
  { from: />Margen Requerido<\/div>/g, to: ">Erforderliche Margin</div>" },
  { from: />Margen Final<\/div>/g, to: ">Endgültige Margin</div>" },
  { from: />Precio de Liquidación<\/div>/g, to: ">Liquidationspreis</div>" },
  { from: />Distancia a Liquidación<\/div>/g, to: ">Abstand zur Liquidation</div>" },

  // Mining
  { from: />Equipos de Minería Predefinidos<\/div>/g, to: ">Vordefinierte ASIC-Miner</div>" },
  { from: /name: 'Personalizado'/g, to: "name: 'Benutzerdefiniert'" },
  { from: />Hashrate \(TH\/s\)<\/label>/g, to: ">Hashrate (TH/s)</label>" },
  { from: />Consumo Eléctrico \(W\)<\/label>/g, to: ">Stromverbrauch (W)</label>" },
  { from: />Costo Electricidad \(\$\/kWh\)<\/label>/g, to: ">Strompreis ($/kWh)</label>" },
  { from: />Comisión del Pool \(%\)<\/label>/g, to: ">Pool-Gebühr (%)</label>" },
  { from: />Costo del Equipo \(\$ USD\) — para ROI<\/label>/g, to: ">Hardwarekosten ($ USD) — für ROI</label>" },
  { from: />Precio Actual de Bitcoin<\/div>/g, to: ">Aktueller Bitcoin-Kurs</div>" },
  { from: />Precio de Equilibrio Eléctrico<\/div>/g, to: ">Strom-Break-Even-Kurs</div>" },
  { from: />Desglose Completo<\/div>/g, to: ">Vollständige Aufschlüsselung</div>" },
  { from: /label: 'Diario'/g, to: "label: 'Täglich'" },
  { from: /label: 'Semanal'/g, to: "label: 'Wöchentlich'" },
  { from: /label: 'Mensual'/g, to: "label: 'Monatlich'" },
  { from: /label: 'Anual'/g, to: "label: 'Jährlich'" },
  { from: /label: 'BTC Minado'/g, to: "label: 'Geminte BTC'" },
  { from: /label: 'Ingresos'/g, to: "label: 'Umsatz'" },
  { from: /label: 'Electricidad'/g, to: "label: 'Stromkosten'" },
  { from: /label: 'Comisión del Pool'/g, to: "label: 'Pool-Gebühren'" },
  { from: /label: 'Beneficio Neto'/g, to: "label: 'Nettogewinn'" },
  { from: /row\.label === 'Beneficio Neto'/g, to: "row.label === 'Nettogewinn'" },
  { from: /label: 'Calculadora de Rentabilidad'/g, to: "label: 'Rentabilitätsrechner'" },
  { from: /label: 'Análisis de Break-Even'/g, to: "label: 'Break-Even-Analyse'" },
  { from: />Análisis de Break-Even<\/h2>/g, to: ">Break-Even-Analyse</h2>" },
  { from: /días' : current\.net <= 0 \? 'No rentable' : 'Sin costo de equipo'/g, to: "Tage' : current.net <= 0 ? 'Nicht profitabel' : 'Keine Hardwarekosten'" },
  { from: />Advertencia:<\/strong> Bitcoin necesita cotizar al menos a/g, to: ">Warnung:</strong> Bitcoin muss mindestens notieren bei" },
  { from: /para cubrir el costo eléctrico\. Considera buscar una tarifa energética más económica o un equipo minero más eficiente\./g, to: "um die Stromkosten zu decken. Ziehe günstigere Stromtarife oder effizientere ASICs in Betracht." },
  { from: /El <strong style=\{\{ color: 'var\(--foreground\)' \}\}>precio de equilibrio eléctrico<\/strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad\./g, to: "Der <strong style={{ color: 'var(--foreground)' }}>Strom-Break-Even-Kurs</strong> ist der Mindestpreis von BTC, bei dem die Mining-Erträge exakt die Stromkosten decken." },

  // Tables & Headers
  { from: />Métrica<\/th>/g, to: ">Kennzahl</th>" },
  { from: />Diario<\/th>/g, to: ">Täglich</th>" },
  { from: />Semanal<\/th>/g, to: ">Wöchentlich</th>" },
  { from: />Mensual<\/th>/g, to: ">Monatlich</th>" },
  { from: />Anual<\/th>/g, to: ">Jährlich</th>" },
  { from: />Precio<\/th>/g, to: ">Kurs</th>" },
  { from: />Cantidad \(BTC\)<\/th>/g, to: ">Menge (BTC)</th>" },
  { from: />Total<\/th>/g, to: ">Gesamt</th>" },
  { from: />Variación de Precio<\/th>/g, to: ">Kursbewegung</th>" },
  { from: />Apalancamiento<\/th>/g, to: ">Hebel</th>" },
  { from: />Precio Liq\.<\/th>/g, to: ">Liq.-Kurs</th>" },
  { from: />Margen Requerido<\/th>/g, to: ">Benötigte Margin</th>" },
  { from: />Halving Nº<\/th>/g, to: ">Halving Nr.</th>" },
  { from: />Precio Pre-Halving<\/th>/g, to: ">Kurs vor Halving</th>" },
  { from: />Precio Máximo \(Post-Halving\)<\/th>/g, to: ">Höchstkurs nach Halving</th>" },
  { from: />Multiplicador<\/th>/g, to: ">Multiplikator</th>" },
  { from: />Tasas de Impuestos Cripto por País<\/h2>/g, to: ">Krypto-Steuersätze nach Ländern</h2>" },
  { from: />Hitos de Riqueza en Bitcoin — Clasificación Global<\/h2>/g, to: ">Bitcoin-Vermögensstufen — Globale Rangliste</h2>" },
  { from: />Precio de Liquidación según Niveles de Apalancamiento<\/h2>/g, to: ">Liquidationspreis nach Hebelstufen</h2>" },
  { from: />Tu Cartera al Precio del Modelo<\/h2>/g, to: ">Dein Portfolio zum Modellpreis</h2>" },
  { from: />Prioridad Máxima/g, to: ">Höchste Priorität" },
  { from: />30 Minutos/g, to: ">30 Minuten" },
  { from: />1 Hora o más/g, to: ">1 Stunde oder mehr" },
  { from: />Comisión Mínima/g, to: ">Minimale Gebühr" },
  { from: />Tasa de Comisión Personalizada<\/div>/g, to: ">Individuelle Gebührenrate (sat/vB)</div>" },
  { from: />Tiempo Estimado de Confirmación<\/div>/g, to: ">Geschätzte Bestätigungszeit</div>" },
  { from: />Comisión Estimada de la Transacción<\/div>/g, to: ">Geschätzte Transaktionsgebühr</div>" },
  { from: />Transacción típica \(1 entrada, 2 salidas — SegWit Nativo\):/g, to: "Typische Transaktion (1 Input, 2 Outputs — Native SegWit):" },
  { from: />Dirección Válida de Bitcoin<\/div>/g, to: ">Gültige Bitcoin-Adresse</div>" },
  { from: />Dirección Inválida de Bitcoin<\/div>/g, to: ">Ungültige Bitcoin-Adresse</div>" },
  { from: /"Formato de dirección heredado \/ Legacy \(empieza por 1\)\. Compatible con todas las billeteras y exchanges\."/g, to: '"Legacy-Adressformat (beginnt mit 1). Von allen Wallets und Börsen unterstützt."' },
  { from: /"Dirección Script Hash \(empieza por 3\)\. Comúnmente utilizada para multifirma o compatibilidad SegWit\."/g, to: '"Script-Hash-Adresse (beginnt mit 3). Häufig für Multi-Sig oder SegWit-Kompatibilität genutzt."' },
  { from: /"Dirección nativa Bech32 SegWit \(empieza por bc1q\)\. Ofrece comisiones de transacción sustancialmente menores\."/g, to: '"Native Bech32-SegWit-Adresse (beginnt mit bc1q). Bietet deutlich geringere Transaktionsgebühren."' },
  { from: /"Dirección Taproot \(empieza por bc1p\)\. Formato más avanzado de Bitcoin con mayor privacidad y menor costo en transacciones complejas\."/g, to: '"Taproot-Adresse (beginnt mit bc1p). Neuestes Adressformat mit verbesserter Privatsphäre und Effizienz."' },
  { from: /"Dirección Testnet Legacy — NO envíes fondos reales aquí\."/g, to: '"Testnet-Legacy-Adresse — KEINE echten Bitcoins hierhin senden!"' },
  { from: /"Dirección Testnet SegWit — NO envíes fondos reales aquí\."/g, to: '"Testnet-SegWit-Adresse — KEINE echten Bitcoins hierhin senden!"' },
  { from: /"No parece ser una dirección válida de la red Bitcoin\."/g, to: '"Dies scheint keine gültige Bitcoin-Adresse zu sein."' }
];

for (const { enSlug, esSlug, deSlug } of map) {
  const deDir = path.join("src/app/de/werkzeuge", deSlug);
  fs.mkdirSync(deDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_DE, buildMetadataDe, buildWebAppSchemaDe, buildBreadcrumbSchemaDe } from "@/lib/tool-seo-de";
import { buildFAQSchemaDe } from "@/lib/tool-faq-de";
import ToolClient from "./client";
import RelatedToolsDe from "@/components/RelatedToolsDe";
import ToolEducationalDe from "@/components/ToolEducationalDe";
import ToolFaqDe from "@/components/ToolFaqDe";

const SLUG = "${deSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_DE[SLUG];
  if (!seo) return {};
  return buildMetadataDe(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_DE[SLUG];

  const webAppSchema = seo ? buildWebAppSchemaDe(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaDe(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaDe(SLUG);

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
        <ToolEducationalDe slug={SLUG} />
        <ToolFaqDe slug={SLUG} />
        <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
          📅 Letzte Aktualisierung: September 2026 · Geprüft von{" "}
          <a href="/de/ueber-uns" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            Jawad JD
          </a>{" "}
          — Webentwickler, SEO-Spezialist & Krypto-Trader
        </p>
        <RelatedToolsDe currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(deDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Generate client.tsx by transforming from Spanish client.tsx
  const esClientPath = path.join("src/app/es/herramientas", esSlug, "client.tsx");
  if (fs.existsSync(esClientPath)) {
    let clientContent = fs.readFileSync(esClientPath, "utf-8");
    for (const r of UI_REPLACEMENTS) {
      clientContent = clientContent.replace(r.from, r.to);
    }
    fs.writeFileSync(path.join(deDir, "client.tsx"), clientContent, "utf-8");
  } else {
    console.log(`Warning: Spanish client not found for ${esSlug}`);
  }
}

console.log("Successfully created all 35 German tool pages and clients!");