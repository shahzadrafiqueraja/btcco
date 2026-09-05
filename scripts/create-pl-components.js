const fs = require("fs");

// 1. ToolEducationalPl.tsx
const toolEducationalPl = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_PL } from "@/lib/tool-content-pl";
import { getMappingByPlSlug } from "@/lib/slug-map";

export default function ToolEducationalPl({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_PL[slug];
  const tool = getMappingByPlSlug(slug);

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
        Autor:{" "}
        <Link
          href="/pl/o-nas"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Programista Web, Ekspert SEO (14 lat doświadczenia) & Aktywny Trader Krypto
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
fs.writeFileSync("src/components/ToolEducationalPl.tsx", toolEducationalPl, "utf-8");

// 2. ToolFaqPl.tsx
const toolFaqPl = `"use client";

import { TOOL_FAQ_PL } from "@/lib/tool-faq-pl";
import { getMappingByPlSlug } from "@/lib/slug-map";

export default function ToolFaqPl({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_PL[slug];
  const tool = getMappingByPlSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.namePl : "to narzędzie";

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
        Najczęściej Zadawane Pytania (FAQ) — {toolName}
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
fs.writeFileSync("src/components/ToolFaqPl.tsx", toolFaqPl, "utf-8");

// 3. RelatedToolsPl.tsx
const relatedToolsPl = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByPlSlug } from "@/lib/slug-map";

export default function RelatedToolsPl({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByPlSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.plSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.plSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Inne powiązane kalkulatory kryptowalut
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.plSlug}
            href={\`/pl/narzedzia/\${tool.plSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.namePl}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryPl}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsPl.tsx", relatedToolsPl, "utf-8");

// 4. ToolCardPl.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardPl");
card = card.replace(/categoryEs/g, "categoryPl");
card = card.replace(/nameEs/g, "namePl");
card = card.replace(/descEs/g, "descPl");
card = card.replace(/esSlug/g, "plSlug");
card = card.replace("/es/herramientas/", "/pl/narzedzia/");
card = card.replace("Abrir herramienta", "Otwórz narzędzie");
fs.writeFileSync("src/components/ToolCardPl.tsx", card, "utf-8");

// 5. ToolsGridPl.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridPl");
grid = grid.replace(/ToolCardEs/g, "ToolCardPl");
grid = grid.replace('Todas', 'Wszystkie');
grid = grid.replace('Calculadoras', 'Kalkulatory');
grid = grid.replace('Mercado', 'Rynek');
grid = grid.replace('Conversores', 'Konwertery');
grid = grid.replace('Técnico', 'Techniczne');
grid = grid.replace(/nameEs/g, "namePl");
grid = grid.replace(/descEs/g, "descPl");
grid = grid.replace(/esSlug/g, "plSlug");
grid = grid.replace("Buscar herramientas...", "Szukaj narzędzi krypto...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Nie znaleziono narzędzi pasujących do");
fs.writeFileSync("src/components/ToolsGridPl.tsx", grid, "utf-8");

console.log("Created Polish shared components successfully!");