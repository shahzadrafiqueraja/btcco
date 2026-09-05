const fs = require("fs");

let esCode = fs.readFileSync("src/app/es/herramientas/calculadora-rentabilidad-mineria-bitcoin/client.tsx", "utf-8");

// Translate Spanish to French
const tr = [
  ["Calculadora de Rentabilidad de Minería Bitcoin", "Calculateur de Rentabilité de Minage Bitcoin"],
  ["Calcula tus ganancias estimadas de minería de Bitcoin en tiempo real según tu hashrate, consumo eléctrico y costo por kWh.", "Calculez vos gains estimés de minage de Bitcoin en temps réel selon votre hashrate, consommation électrique et coût du kWh."],
  ["Mineros Preconfigurados (ASIC)", "Mineurs Préconfigurés (ASIC)"],
  ["Personalizado", "Personnalisé"],
  ["Configuración del Minero", "Configuration du Mineur"],
  ["Resultados", "Résultats"],
  ["Análisis de Break-Even", "Analyse du Seuil de Rentabilité"],
  ["Dificultad de Red", "Difficulté du Réseau"],
  ["Recompensa por Bloque", "Récompense de Bloc"],
  ["Potencia de Minado (Hashrate)", "Puissance de Minage (Hashrate)"],
  ["Consumo Eléctrico (Watts)", "Consommation Électrique (Watts)"],
  ["Costo de Electricidad ($/kWh)", "Coût de l'Électricité ($/kWh)"],
  ["Comisión del Pool (%)", "Frais du Pool (%)"],
  ["Costo del Equipo ($ USD)", "Coût du Matériel ASIC ($ USD)"],
  ["Calcular Rentabilidad", "Calculer la Rentabilité"],
  ["BTC Minado", "BTC Minés"],
  ["Ingresos ($ USD)", "Revenus ($ USD)"],
  ["Ingresos", "Revenus"],
  ["Costo Eléctrico", "Coût Électrique"],
  ["Electricidad", "Électricité"],
  ["Comisión del Pool", "Frais du Pool"],
  ["Beneficio Neto / Pérdida", "Gain Net / Perte"],
  ["Beneficio Neto", "Gain Net"],
  ["días", "jours"],
  ["No rentable", "Non rentable"],
  ["Sin costo de equipo", "Sans coût de matériel"],
  ["Desglose Completo", "Ventilation Complète"],
  ["Métrica", "Métrique"],
  ["Diario", "Quotidien"],
  ["Semanal", "Hebdomadaire"],
  ["Mensual", "Mensuel"],
  ["Anual", "Annuel"],
  ["Precio Actual de Bitcoin", "Cours Actuel du Bitcoin"],
  ["Precio de Equilibrio Eléctrico", "Seuil de Rentabilité Électrique"],
  ["Margen de Seguridad", "Marge de Sécurité"],
  ["El precio de equilibrio eléctrico representa el valor mínimo que debe tener Bitcoin para que los ingresos de minería cubran exactamente los costos de electricidad consumida.", "Le seuil de rentabilité électrique représente le cours minimum de Bitcoin nécessaire pour que les revenus de minage couvrent exactement les coûts d'électricité consommée."],
  ["Si el precio de mercado cae por debajo de este nivel, minar genera una pérdida operativa directa.", "Si le cours de marché tombe sous ce niveau, le minage génère une perte opérationnelle directe."],
  ["Publicidad", "Publicité"]
];

for (const [es, fr] of tr) {
  esCode = esCode.replaceAll(es, fr);
}

fs.writeFileSync("src/app/fr/outils/calculateur-rentabilite-minage-bitcoin/client.tsx", esCode, "utf-8");
console.log("Fixed French mining client with pure French copy!");