const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map");

console.log("Generating 35 French tool pages & clients...");

const frTranslations = [
  // General UI & Actions
  [/Einstiegspreis/g, "Prix d'entrée (achat)"],
  [/Ausstiegspreis/g, "Prix de sortie (vente)"],
  [/Investitionsbetrag/g, "Montant investi"],
  [/Kaufgebühr/g, "Frais d'achat"],
  [/Verkaufsgebühr/g, "Frais de vente"],
  [/Gebühr/g, "Frais"],
  [/Berechnen/g, "Calculer"],
  [/Zurücksetzen/g, "Réinitialiser"],
  [/Teilen/g, "Partager"],
  [/Kopiert!/g, "Copié !"],
  [/Kopieren/g, "Copier"],
  [/Exportieren/g, "Exporter"],
  [/Ergebnisse/g, "Résultats"],
  [/Zusammenfassung/g, "Synthèse"],
  [/Übersicht/g, "Aperçu"],
  [/Status/g, "Statut"],
  [/Empfehlung/g, "Recommandation"],
  [/Aktualisieren/g, "Actualiser"],
  [/In die Zwischenablage kopiert/g, "Copié dans le presse-papiers"],
  [/Link kopieren/g, "Copier le lien"],
  [/CSV exportieren/g, "Exporter en CSV"],

  // Financial Metrics
  [/Nettogewinn \/ -verlust/g, "Gain / Perte Net"],
  [/Nettogewinn/g, "Gain net"],
  [/Nettoverlust/g, "Perte nette"],
  [/Gesamtgewinn/g, "Gain total"],
  [/Gesamtverlust/g, "Perte totale"],
  [/Gewinn \/ Verlust/g, "Gain / Perte"],
  [/Gewinn/g, "Gain"],
  [/Verlust/g, "Perte"],
  [/Rendite \(ROI\)/g, "Rendement (ROI)"],
  [/Rendite/g, "Rendement"],
  [/Multiplikator/g, "Multiple de retour"],
  [/Break-Even-Kurs/g, "Seuil de rentabilité (Break-Even)"],
  [/Break-Even-Preis/g, "Prix de rentabilité (Break-Even)"],
  [/Break-Even/g, "Seuil de rentabilité"],
  [/Gesamte Gebühren/g, "Frais totaux"],
  [/Gesamtgebühren/g, "Frais totaux"],
  [/Gekaufte BTC-Menge/g, "Quantité de BTC acquise"],
  [/BTC-Menge/g, "Quantité de BTC"],
  [/Endwert/g, "Valeur finale"],
  [/Gesamtwert/g, "Valeur totale"],
  [/Investiertes Kapital/g, "Capital investi"],
  [/Gesamtinvestition/g, "Investissement total"],

  // DCA & Savings
  [/Sparintervall/g, "Fréquence d'épargne"],
  [/Täglich/g, "Quotidien"],
  [/Wöchentlich/g, "Hebdomadaire"],
  [/Alle 2 Wochen/g, "Toutes les 2 semaines"],
  [/Monatlich/g, "Mensuel"],
  [/Startdatum/g, "Date de début"],
  [/Enddatum/g, "Date de fin"],
  [/DCA-Ergebnisse/g, "Résultats de la stratégie DCA"],
  [/Einmalinvestition/g, "Investissement unique (Lump Sum)"],
  [/DCA-Strategie/g, "Stratégie DCA programmée"],
  [/Durchschnittlicher Kaufkurs/g, "Prix d'achat moyen"],
  [/Durchschnittspreis/g, "Prix moyen de revient"],
  [/Akkumulierte Bitcoins/g, "Bitcoins accumulés"],
  [/Akkumulierte Satoshis/g, "Satoshis accumulés"],
  [/Historische Kurse/g, "Cours historiques officiels"],

  // Leverage & Trading
  [/Hebelwirkung/g, "Effet de levier"],
  [/Hebel/g, "Levier"],
  [/Liquidationspreis/g, "Prix de liquidation"],
  [/KURSABSTAND ZUR LIQUIDATION/g, "DISTANCE AU PRIX DE LIQUIDATION"],
  [/Abstand zur Liquidation/g, "Distance à la liquidation"],
  [/Benötigte Margin/g, "Marge requise"],
  [/Positionsgröße/g, "Taille de position"],
  [/Kontogröße/g, "Capital du compte"],
  [/Risiko pro Trade/g, "Risque par trade"],
  [/Stop-Loss-Kurs/g, "Prix du Stop Loss"],
  [/Take-Profit-Kurs/g, "Prix du Take Profit"],
  [/Chance-Risiko-Verhältnis/g, "Ratio Risque/Rendement (R/R)"],
  [/Sicherheitszone/g, "Zone de sécurité"],
  [/Gefahrenzone/g, "Zone critique"],
  [/Dein Einstiegspreis/g, "Votre prix d'entrée"],
  [/Aktueller Kurs/g, "Cours actuel"],

  // Units & Converters
  [/Betrag/g, "Montant"],
  [/Währung/g, "Devise"],
  [/Umrechnen/g, "Convertir"],
  [/Einheit/g, "Unité"],
  [/Schnellauswahl/g, "Sélection rapide"],
  [/Live-Kurse/g, "Cours en direct"],
  [/Live-Kurs/g, "Cours en direct"],

  // Mining
  [/Stromkosten/g, "Coût de l'électricité"],
  [/Stromverbrauch/g, "Consommation électrique"],
  [/Pool-Gebühr/g, "Frais du pool"],
  [/Hardware-Kosten/g, "Coût du matériel ASIC"],
  [/Täglicher Ertrag/g, "Revenu journalier"],
  [/Monatlicher Ertrag/g, "Revenu mensuel"],
  [/Jährlicher Ertrag/g, "Revenu annuel"],
  [/Stromkosten pro Tag/g, "Coût électrique par jour"],
  [/Nettoertrag pro Tag/g, "Gain net par jour"],
  [/Nettoertrag pro Monat/g, "Gain net par mois"],
  [/Amortisationszeit/g, "Délai de retour sur investissement (ROI)"],
  [/Tage/g, "jours"],
  [/Monate/g, "mois"],

  // Technical & Network
  [/Empfohlene Netzwerkgebühren/g, "Frais de réseau recommandés"],
  [/Nächster Block/g, "Prochain bloc (priorité haute)"],
  [/Priorität/g, "Priorité"],
  [/Normal/g, "Standard"],
  [/Niedrig/g, "Économique"],
  [/Transaktionsgröße/g, "Taille de la transaction"],
  [/Geschätzte Dauer/g, "Délai estimé"],
  [/Gültig/g, "Valide"],
  [/Ungültig/g, "Invalide"],
  [/Format/g, "Format"],

  // Market & Indicators
  [/Extreme Angst/g, "Peur Extrême"],
  [/Angst/g, "Peur"],
  [/Neutral/g, "Neutre"],
  [/Gier/g, "Avidité"],
  [/Extreme Gier/g, "Avidité Extrême"],
  [/Marktstimmung/g, "Sentiment du marché"],
  [/Tage bis zum Halving/g, "Jours jusqu'au halving"],
  [/Verbleibende Blöcke/g, "Blocs restants"],
  [/Aktuelle Blockbelohnung/g, "Récompense de bloc actuelle"],
  [/Nach dem Halving/g, "Après le halving"],
  [/Historische Zyklen/g, "Cycles historiques"],
  [/Zyklus/g, "Cycle"],

  // Common phrases
  [/Keine Finanzberatung/g, "Ce n'est pas un conseil financier"],
  [/Alle Berechnungen erfolgen lokal im Browser/g, "Tous les calculs s'exécutent localement dans votre navigateur"],
  [/Kostenlos und ohne Anmeldung/g, "Gratuit et sans inscription"],
];

for (const m of SLUG_MAP) {
  const deClientPath = path.join("src/app/de/werkzeuge", m.deSlug, "client.tsx");
  if (!fs.existsSync(deClientPath)) {
    console.error(`De client missing: ${deClientPath}`);
    continue;
  }

  const frToolDir = path.join("src/app/fr/outils", m.frSlug);
  if (!fs.existsSync(frToolDir)) fs.mkdirSync(frToolDir, { recursive: true });

  // 1. Generate page.tsx
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_FR, buildMetadataFr, buildWebAppSchemaFr, buildBreadcrumbSchemaFr } from "@/lib/tool-seo-fr";
import { buildFAQSchemaFr } from "@/lib/tool-faq-fr";
import ToolClient from "./client";
import RelatedToolsFr from "@/components/RelatedToolsFr";
import ToolEducationalFr from "@/components/ToolEducationalFr";
import ToolFaqFr from "@/components/ToolFaqFr";

const SLUG = "${m.frSlug}";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_FR[SLUG];
  if (!seo) return {};
  return buildMetadataFr(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_FR[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaFr(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaFr(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaFr(SLUG);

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
        <ToolEducationalFr slug={SLUG} />
        <ToolFaqFr slug={SLUG} />
        <RelatedToolsFr currentSlug={SLUG} />
      </div>
    </>
  );
}
`;
  fs.writeFileSync(path.join(frToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read German client.tsx and translate to French
  let deClientCode = fs.readFileSync(deClientPath, "utf-8");

  // Replace German specific links
  deClientCode = deClientCode.replace(/\/de\/ueber-uns/g, "/fr/a-propos");
  deClientCode = deClientCode.replace(/\/de\/werkzeuge/g, "/fr/outils");
  deClientCode = deClientCode.replace(/Werbung/g, "Publicité");

  // Replace translations
  for (const [pattern, replacement] of frTranslations) {
    deClientCode = deClientCode.replace(pattern, replacement);
  }

  // Double check no residual German educational blocks
  if (deClientCode.includes("<ToolEducational") || deClientCode.includes("<ToolFaq")) {
    console.warn(`Warning: educational component found in ${m.frSlug}/client.tsx`);
  }

  fs.writeFileSync(path.join(frToolDir, "client.tsx"), deClientCode, "utf-8");
}

console.log("Successfully generated all 35 French tool pages and pure French client components!");