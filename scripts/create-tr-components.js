const fs = require("fs");

// 1. ToolEducationalTr.tsx
const toolEducationalTr = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_TR } from "@/lib/tool-content-tr";
import { getMappingByTrSlug } from "@/lib/slug-map";

export default function ToolEducationalTr({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_TR[slug];
  const tool = getMappingByTrSlug(slug);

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
        Yazar:{" "}
        <Link
          href="/tr/hakkimizda"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Web Geliştirici, SEO Uzmanı (14 Yıllık Deneyim) & Aktif Kripto Traderı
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
fs.writeFileSync("src/components/ToolEducationalTr.tsx", toolEducationalTr, "utf-8");

// 2. ToolFaqTr.tsx
const toolFaqTr = `"use client";

import { TOOL_FAQ_TR } from "@/lib/tool-faq-tr";
import { getMappingByTrSlug } from "@/lib/slug-map";

export default function ToolFaqTr({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_TR[slug];
  const tool = getMappingByTrSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameTr : "bu araç";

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
        Sıkça Sorulan Sorular (SSS) — {toolName}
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
fs.writeFileSync("src/components/ToolFaqTr.tsx", toolFaqTr, "utf-8");

// 3. RelatedToolsTr.tsx
const relatedToolsTr = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByTrSlug } from "@/lib/slug-map";

export default function RelatedToolsTr({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByTrSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.trSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.trSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 İlgili diğer kripto araçları
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.trSlug}
            href={\`/tr/araclar/\${tool.trSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameTr}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryTr}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsTr.tsx", relatedToolsTr, "utf-8");

// 4. ToolCardTr.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardTr");
card = card.replace(/categoryEs/g, "categoryTr");
card = card.replace(/nameEs/g, "nameTr");
card = card.replace(/descEs/g, "descTr");
card = card.replace(/esSlug/g, "trSlug");
card = card.replace("/es/herramientas/", "/tr/araclar/");
card = card.replace("Abrir herramienta", "Aracı Aç");
fs.writeFileSync("src/components/ToolCardTr.tsx", card, "utf-8");

// 5. ToolsGridTr.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridTr");
grid = grid.replace(/ToolCardEs/g, "ToolCardTr");
grid = grid.replace('Todas', 'Tümü');
grid = grid.replace('Calculadoras', 'Hesaplayıcılar');
grid = grid.replace('Mercado', 'Piyasa');
grid = grid.replace('Conversores', 'Dönüştürücüler');
grid = grid.replace('Técnico', 'Teknik');
grid = grid.replace(/nameEs/g, "nameTr");
grid = grid.replace(/descEs/g, "descTr");
grid = grid.replace(/esSlug/g, "trSlug");
grid = grid.replace("Buscar herramientas...", "Kripto araçlarında ara...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Aramanızla eşleşen araç bulunamadı:");
fs.writeFileSync("src/components/ToolsGridTr.tsx", grid, "utf-8");

console.log("Created Turkish shared components successfully!");