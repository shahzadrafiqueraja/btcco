const fs = require("fs");

// 1. ToolEducationalRu.tsx
const toolEducationalRu = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_RU } from "@/lib/tool-content-ru";
import { getMappingByRuSlug } from "@/lib/slug-map";

export default function ToolEducationalRu({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_RU[slug];
  const tool = getMappingByRuSlug(slug);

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
        Автор:{" "}
        <Link
          href="/ru/o-nas"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Джавад Джей-Ди (Jawad JD)
        </Link>{" "}
        · Веб-разработчик, SEO-эксперт (14 лет опыта) &amp; Активный криптотрейдер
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
              className="p-4 rounded-lg font-mono text-xs leading-relaxed"
              style={{
                background: "var(--background)",
                border: "1px solid var(--card-border)",
                color: "var(--accent)",
              }}
            >
              {content.formulaText.split("\\n").map((line, i) => (
                <div key={i}>{line}</div>
              ))}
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
            <div
              className="p-4 rounded-lg text-sm border-l-4"
              style={{
                background: "rgba(247, 147, 26, 0.05)",
                borderColor: "var(--accent)",
                color: "var(--foreground)",
              }}
            >
              <p>{content.traderPerspectiveText}</p>
            </div>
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
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              {content.limitationsText}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
`;
fs.writeFileSync("src/components/ToolEducationalRu.tsx", toolEducationalRu, "utf-8");

// 2. ToolFaqRu.tsx
const toolFaqRu = `"use client";

import { TOOL_FAQ_RU } from "@/lib/tool-faq-ru";
import { getMappingByRuSlug } from "@/lib/slug-map";

export default function ToolFaqRu({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_RU[slug];
  const tool = getMappingByRuSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameRu : "этот инструмент";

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
        Часто задаваемые вопросы (FAQ) — {toolName}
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
fs.writeFileSync("src/components/ToolFaqRu.tsx", toolFaqRu, "utf-8");

// 3. RelatedToolsRu.tsx
const relatedToolsRu = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByRuSlug } from "@/lib/slug-map";

export default function RelatedToolsRu({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByRuSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.ruSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.ruSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Другие полезные криптовалютные инструменты
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.ruSlug}
            href={\`/ru/instrumenty/\${tool.ruSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameRu}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryRu}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsRu.tsx", relatedToolsRu, "utf-8");

// 4. ToolCardRu.tsx
const toolCardRu = `"use client";

import Link from "next/link";
import type { ToolSlugMapping } from "@/lib/slug-map";

interface ToolCardRuProps {
  tool: ToolSlugMapping;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  calculators: { bg: "rgba(88,166,255,0.12)", text: "#58a6ff" },
  market: { bg: "rgba(63,185,80,0.12)", text: "#3fb950" },
  converters: { bg: "rgba(247,147,26,0.12)", text: "#f7931a" },
  technical: { bg: "rgba(188,140,255,0.12)", text: "#bc8cff" },
};

export default function ToolCardRu({ tool }: ToolCardRuProps) {
  const { icon, category, categoryRu, nameRu, descRu, ruSlug } = tool;
  const href = \`/ru/instrumenty/\${ruSlug}\`;

  const catStyle = categoryColors[category] ?? {
    bg: "rgba(139,148,158,0.12)",
    text: "var(--muted)",
  };

  return (
    <Link
      href={href}
      className="group block h-full rounded-xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--card-border)",
        textDecoration: "none",
        transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--accent)";
        el.style.boxShadow = "0 0 0 1px var(--accent), 0 4px 24px rgba(247,147,26,0.12)";
        el.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--card-border)";
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      <div className="flex flex-col h-full gap-3">
        {/* Top row: icon + badges */}
        <div className="flex items-start justify-between gap-2">
          <span
            className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl shrink-0"
            style={{
              backgroundColor: "rgba(247,147,26,0.08)",
              transition: "transform 0.2s",
            }}
            aria-hidden="true"
          >
            {icon}
          </span>

          <div className="flex flex-col items-end gap-1.5">
            <span
              className="inline-block px-2 py-0.5 rounded text-xs font-medium capitalize"
              style={{
                backgroundColor: catStyle.bg,
                color: catStyle.text,
              }}
            >
              {categoryRu}
            </span>
          </div>
        </div>

        {/* Tool name */}
        <h3
          className="text-base font-semibold leading-snug"
          style={{
            color: "var(--foreground)",
            transition: "color 0.15s",
          }}
        >
          {nameRu}
        </h3>

        {/* Description */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: "var(--muted)" }}
        >
          {descRu}
        </p>

        {/* CTA */}
        <div
          className="flex items-center gap-1 text-xs font-medium mt-1"
          style={{ color: "var(--accent)" }}
        >
          <span>Открыть инструмент</span>
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
`;
fs.writeFileSync("src/components/ToolCardRu.tsx", toolCardRu, "utf-8");

// 5. ToolsGridRu.tsx
const toolsGridRu = `"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardRu from "@/components/ToolCardRu";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "calculators", label: "Калькуляторы" },
  { key: "market", label: "Рынок" },
  { key: "converters", label: "Конвертеры" },
  { key: "technical", label: "Технический" },
];

export default function ToolsGridRu() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return SLUG_MAP.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.nameRu.toLowerCase().includes(q) ||
        tool.descRu.toLowerCase().includes(q) ||
        tool.ruSlug.toLowerCase().includes(q) ||
        tool.nameEn.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const AD_INTERVAL = 8;
  const rows: Array<ToolSlugMapping | "ad"> = filtered.reduce<Array<ToolSlugMapping | "ad">>(
    (acc, tool, idx) => {
      acc.push(tool);
      if ((idx + 1) % AD_INTERVAL === 0 && idx < filtered.length - 1) {
        acc.push("ad");
      }
      return acc;
    },
    []
  );

  return (
    <div>
      {/* Поиск и фильтры */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск инструментов (напр. прибыль, dca, сатоши)..."
            className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-2.5 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={\`rounded-full px-4 py-1.5 text-sm font-medium transition-colors \${
                activeCategory === key
                  ? "bg-[var(--accent)] text-black font-semibold"
                  : "border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }\`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {query && (
        <p className="mb-4 text-sm text-[var(--muted)]">
          {filtered.length} результат{filtered.length === 1 ? "" : filtered.length < 5 ? "а" : "ов"} по запросу &ldquo;{query}&rdquo;
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="mb-3 text-5xl">🔍</span>
          <p className="text-lg font-medium text-[var(--foreground)]">Инструменты не найдены</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Попробуйте изменить поисковый запрос или фильтр категории</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {rows.map((item, idx) =>
            item === "ad" ? (
              <div
                key={\`ad-\${idx}\`}
                className="sm:col-span-2 lg:col-span-3 2xl:col-span-4 flex justify-center py-2"
              >
                <AdBanner slot="horizontal" />
              </div>
            ) : (
              <ToolCardRu key={item.ruSlug} tool={item} />
            )
          )}
        </div>
      )}
    </div>
  );
}
`;
fs.writeFileSync("src/components/ToolsGridRu.tsx", toolsGridRu, "utf-8");

console.log("Successfully created all 5 Russian shared components!");
