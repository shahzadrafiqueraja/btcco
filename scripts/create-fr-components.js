const fs = require("fs");

// 1. ToolEducationalFr.tsx
const toolEducationalFr = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_FR } from "@/lib/tool-content-fr";
import { getMappingByFrSlug } from "@/lib/slug-map";

export default function ToolEducationalFr({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_FR[slug];
  const tool = getMappingByFrSlug(slug);

  if (!content) return null;

  return (
    <section
      className="rounded-xl p-6 mb-8 mt-6"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <h2
        className="text-2xl font-bold mb-2 leading-tight"
        style={{ color: "var(--foreground)" }}
      >
        {content.h2}
      </h2>

      <p className="text-xs mb-6" style={{ color: "var(--muted)" }}>
        Rédigé par{" "}
        <Link
          href="/fr/a-propos"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Développeur Web, Spécialiste SEO (14 ans d'expérience) & Trader Crypto
      </p>

      <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>{content.intro}</p>

        {content.formulaTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.formulaTitle}
            </h3>
            <div
              className="rounded-lg p-3.5 font-mono text-xs my-3 whitespace-pre-wrap leading-relaxed"
              style={{
                background: "var(--background)",
                border: "1px solid var(--card-border)",
                color: "var(--accent)",
              }}
            >
              {content.formulaText}
            </div>
          </>
        )}

        {content.exampleTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.exampleTitle}
            </h3>
            <p>{content.exampleText}</p>
          </>
        )}

        {content.traderPerspectiveTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.traderPerspectiveTitle}
            </h3>
            <p>{content.traderPerspectiveText}</p>
          </>
        )}

        {content.limitationsTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.limitationsTitle}
            </h3>
            <p>{content.limitationsText}</p>
          </>
        )}
      </div>
    </section>
  );
}
`;
fs.writeFileSync("src/components/ToolEducationalFr.tsx", toolEducationalFr, "utf-8");

// 2. ToolFaqFr.tsx
const toolFaqFr = `"use client";

import { TOOL_FAQ_FR } from "@/lib/tool-faq-fr";
import { getMappingByFrSlug } from "@/lib/slug-map";

export default function ToolFaqFr({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_FR[slug];
  const tool = getMappingByFrSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameFr : "cet outil";

  return (
    <section
      className="rounded-xl p-6 mb-8"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <h2
        className="text-xl font-bold mb-5"
        style={{ color: "var(--foreground)" }}
      >
        Foire Aux Questions (FAQ) sur {toolName}
      </h2>

      <div className="space-y-4 text-sm leading-relaxed">
        {faqs.map(({ q, a }, idx) => (
          <details
            key={idx}
            className="rounded-lg p-3 transition-colors"
            style={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
            }}
          >
            <summary
              className="font-semibold cursor-pointer select-none py-1"
              style={{ color: "var(--foreground)" }}
            >
              {q}
            </summary>
            <p
              className="mt-3 pt-3 border-t text-sm leading-relaxed"
              style={{
                color: "var(--muted)",
                borderColor: "var(--card-border)",
              }}
            >
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
`;
fs.writeFileSync("src/components/ToolFaqFr.tsx", toolFaqFr, "utf-8");

// 3. RelatedToolsFr.tsx
const relatedToolsFr = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByFrSlug } from "@/lib/slug-map";

export default function RelatedToolsFr({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByFrSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.frSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.frSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Autres outils crypto recommandés
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.frSlug}
            href={\`/fr/outils/\${tool.frSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameFr}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryFr}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsFr.tsx", relatedToolsFr, "utf-8");

// 4. ToolCardFr.tsx from ToolCardEs.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardFr");
card = card.replace(/categoryEs/g, "categoryFr");
card = card.replace(/nameEs/g, "nameFr");
card = card.replace(/descEs/g, "descFr");
card = card.replace(/esSlug/g, "frSlug");
card = card.replace("/es/herramientas/", "/fr/outils/");
card = card.replace("Abrir herramienta", "Ouvrir l'outil");
fs.writeFileSync("src/components/ToolCardFr.tsx", card, "utf-8");

// 5. ToolsGridFr.tsx from ToolsGridEs.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridFr");
grid = grid.replace(/ToolCardEs/g, "ToolCardFr");
grid = grid.replace('Todas', 'Tous');
grid = grid.replace('Calculadoras', 'Calculateurs');
grid = grid.replace('Mercado', 'Marché');
grid = grid.replace('Conversores', 'Convertisseurs');
grid = grid.replace('Técnico', 'Technique');
grid = grid.replace(/nameEs/g, "nameFr");
grid = grid.replace(/descEs/g, "descFr");
grid = grid.replace(/esSlug/g, "frSlug");
grid = grid.replace("Buscar herramientas...", "Rechercher un outil crypto...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Aucun outil trouvé pour");
fs.writeFileSync("src/components/ToolsGridFr.tsx", grid, "utf-8");

console.log("Created all 5 French shared components successfully!");