const fs = require("fs");
const path = require("path");

const toolsDir = "src/app/de/werkzeuge";
const tools = fs.readdirSync(toolsDir).filter(f => fs.statSync(path.join(toolsDir, f)).isDirectory());

for (const tool of tools) {
  const clientPath = path.join(toolsDir, tool, "client.tsx");
  if (!fs.existsSync(clientPath)) continue;

  let content = fs.readFileSync(clientPath, "utf-8");

  // 1. Remove trailing educational / FAQ sections if any exist
  // Check for {/* ── Contenido Educativo or {/* Educational or similar
  const eduMarker = content.indexOf("{/* ── Contenido Educativo");
  if (eduMarker !== -1) {
    // Cut off and close component
    content = content.substring(0, eduMarker) + "</div>\n</div>\n  );\n}\n";
  }

  const faqMarker = content.indexOf("{/* ── Preguntas Frecuentes");
  if (faqMarker !== -1) {
    content = content.substring(0, faqMarker) + "</div>\n</div>\n  );\n}\n";
  }

  // Also check for <section className="rounded-xl p-6 mb-8"
  const secMarker = content.indexOf('<section className="rounded-xl p-6 mb-8"');
  if (secMarker !== -1) {
    content = content.substring(0, secMarker) + "</div>\n</div>\n  );\n}\n";
  }

  // 2. Precision translation dictionary
  const dict = [
    // General terms
    { from: /Reiniciar Todo/g, to: "Alles zurücksetzen" },
    { from: /Reiniciar/g, to: "Zurücksetzen" },
    { from: /Calcular Resultados/g, to: "Ergebnisse berechnen" },
    { from: /Calcular/g, to: "Berechnen" },
    { from: /Precio de Entrada/g, to: "Einstiegspreis" },
    { from: /Precio de Salida/g, to: "Ausstiegspreis" },
    { from: /Monto Invertido/g, to: "Investitionsbetrag" },
    { from: /Monto de Inversión/g, to: "Investitionsbetrag" },
    { from: /Inversión Inicial/g, to: "Erstinvestition" },
    { from: /Comisión de Compra/g, to: "Kaufgebühr" },
    { from: /Comisión de Salida/g, to: "Verkaufsgebühr" },
    { from: /adquirido:/g, to: "erworben:" },
    { from: /Comisiones totales pagadas:/g, to: "Gezahlte Gesamtgebühren:" },
    { from: /Precio de equilibrio:/g, to: "Break-Even-Kurs:" },
    { from: /Precio de Equilibrio/g, to: "Break-Even-Kurs" },
    { from: /Saldo de la Cuenta/g, to: "Kontoguthaben" },
    { from: /Riesgo por Operación/g, to: "Risiko pro Trade" },
    { from: /Tamaño de Posición/g, to: "Positionsgröße" },
    { from: /Objetivo de Ganancia/g, to: "Gewinnziel" },
    { from: /Nivel de Take Profit/g, to: "Take-Profit-Stufe" },
    { from: /Precio de Liquidación/g, to: "Liquidationspreis" },
    { from: /Margen Requerido/g, to: "Erforderliche Margin" },
    { from: /Margen Final/g, to: "Endgültige Margin" },
    { from: /Distancia a Liquidación/g, to: "Abstand zur Liquidation" },
    { from: /Ganancia Neta/g, to: "Nettogewinn" },
    { from: /Pérdida Neta/g, to: "Nettoverlust" },
    { from: /Rendimiento/g, to: "Rendite" },
    { from: /Multiplicador/g, to: "Multiplikator" },
    { from: /Total Invertido/g, to: "Gesamtinvestition" },
    { from: /BTC Acumulado/g, to: "Akkumulierte BTC" },
    { from: /Valor Actual/g, to: "Aktueller Wert" },
    { from: /Beneficio \/ Pérdida/g, to: "Gewinn / Verlust" },
    { from: /Precio Medio/g, to: "Durchschnittskurs" },
    { from: /Frecuencia/g, to: "Intervall" },
    { from: /Diario/g, to: "Täglich" },
    { from: /Semanal/g, to: "Wöchentlich" },
    { from: /Mensual/g, to: "Monatlich" },
    { from: /Quincenal/g, to: "Zweiwöchentlich" },
    { from: /Todos los Derechos Reservados/g, to: "Alle Rechte vorbehalten" },
    { from: /Copiar Enlace/g, to: "Link kopieren" },
    { from: /Enlace Copiado/g, to: "Link kopiert" },
    { from: /Exportar CSV/g, to: "CSV exportieren" },
    { from: /Descargar Datos/g, to: "Daten herunterladen" },
    { from: /Historial de Compras/g, to: "Kaufhistorie" },
    { from: /Simulación/g, to: "Simulation" },
    { from: /Resultados/g, to: "Ergebnisse" },
    { from: /Configuración/g, to: "Einstellungen" },
    { from: /Parámetros/g, to: "Parameter" },
    { from: /Métrica/g, to: "Kennzahl" },
    { from: /Valor/g, to: "Wert" },
    { from: /Acción/g, to: "Aktion" },
    { from: /Estado/g, to: "Status" },
    { from: /Advertencia/g, to: "Warnung" },
    { from: /Nota:/g, to: "Hinweis:" }
  ];

  for (const d of dict) {
    content = content.replace(d.from, d.to);
  }

  fs.writeFileSync(clientPath, content, "utf-8");
}

console.log("Polish complete across all 35 German tools!");