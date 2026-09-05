const fs = require("fs");

// 1. ToolEducationalUk.tsx
const toolEducationalUk = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_UK } from "@/lib/tool-content-uk";
import { getMappingByUkSlug } from "@/lib/slug-map";

export default function ToolEducationalUk({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_UK[slug];
  const tool = getMappingByUkSlug(slug);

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
          href="/uk/pro-nas"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Джавад Джей-Ді (Jawad JD)
        </Link>{" "}
        · Веб-розробник, SEO-експерт (14 років досвіду) &amp; Активний криптотрейдер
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
            <p className="text-xs italic" style={{ color: "var(--muted)" }}>
              {content.limitationsText}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
`;
fs.writeFileSync("src/components/ToolEducationalUk.tsx", toolEducationalUk, "utf-8");

// 2. ToolFaqUk.tsx
const toolFaqUk = `"use client";

import { TOOL_FAQ_UK } from "@/lib/tool-faq-uk";
import { getMappingByUkSlug } from "@/lib/slug-map";

export default function ToolFaqUk({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_UK[slug];
  const tool = getMappingByUkSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameUk : "цей інструмент";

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
        Часті запитання (FAQ) — {toolName}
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
fs.writeFileSync("src/components/ToolFaqUk.tsx", toolFaqUk, "utf-8");

// 3. RelatedToolsUk.tsx
const relatedToolsUk = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByUkSlug } from "@/lib/slug-map";

export default function RelatedToolsUk({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByUkSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.ukSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.ukSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Інші корисні криптовалютні інструменти
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.ukSlug}
            href={\`/uk/instrumenty/\${tool.ukSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameUk}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryUk}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsUk.tsx", relatedToolsUk, "utf-8");

// 4. ToolCardUk.tsx
const toolCardUk = `"use client";

import Link from "next/link";
import type { ToolSlugMapping } from "@/lib/slug-map";

interface ToolCardUkProps {
  tool: ToolSlugMapping;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  calculators: { bg: "rgba(88,166,255,0.12)", text: "#58a6ff" },
  market: { bg: "rgba(63,185,80,0.12)", text: "#3fb950" },
  converters: { bg: "rgba(247,147,26,0.12)", text: "#f7931a" },
  technical: { bg: "rgba(188,140,255,0.12)", text: "#bc8cff" },
};

export default function ToolCardUk({ tool }: ToolCardUkProps) {
  const { icon, category, categoryUk, nameUk, descUk, ukSlug } = tool;
  const href = \`/uk/instrumenty/\${ukSlug}\`;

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
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0"
            style={{
              backgroundColor: catStyle.bg,
              color: catStyle.text,
            }}
          >
            {categoryUk}
          </span>
        </div>

        {/* Name */}
        <h3
          className="font-semibold text-base leading-snug group-hover:text-[var(--accent)] transition-colors line-clamp-1"
          style={{ color: "var(--foreground)" }}
        >
          {nameUk}
        </h3>

        {/* Description */}
        <p
          className="text-xs leading-relaxed flex-1 line-clamp-2"
          style={{ color: "var(--muted)" }}
        >
          {descUk}
        </p>

        {/* Action Link */}
        <div
          className="pt-2 flex items-center text-xs font-medium transition-colors"
          style={{
            color: "var(--accent)",
            borderTop: "1px solid var(--card-border)",
          }}
        >
          <span>Відкрити інструмент</span>
          <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  );
}
`;
fs.writeFileSync("src/components/ToolCardUk.tsx", toolCardUk, "utf-8");

// 5. ToolsGridUk.tsx
const toolsGridUk = `"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardUk from "@/components/ToolCardUk";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "Всі" },
  { key: "calculators", label: "Калькулятори" },
  { key: "market", label: "Ринок" },
  { key: "converters", label: "Конвертери" },
  { key: "technical", label: "Технічні" },
];

export default function ToolsGridUk() {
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
        tool.nameUk.toLowerCase().includes(q) ||
        tool.descUk.toLowerCase().includes(q) ||
        tool.ukSlug.toLowerCase().includes(q) ||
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
      {/* Пошук та фільтри */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Пошук інструментів (напр., DCA, сатоші, майнінг)..."
            className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-2 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        {/* Кнопки категорій */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={\`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors \${
                activeCategory === key
                  ? "bg-[var(--accent)] text-black font-semibold"
                  : "border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)]"
              }\`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Сітка інструментів */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center text-sm text-[var(--muted)]">
          Інструментів не знайдено для запиту &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map((item, idx) => {
            if (item === "ad") {
              return (
                <div
                  key={\`ad-\${idx}\`}
                  className="col-span-full my-2 flex justify-center"
                >
                  <AdBanner slot="bottom" />
                </div>
              );
            }
            return <ToolCardUk key={item.ukSlug} tool={item} />;
          })}
        </div>
      )}
    </div>
  );
}
`;
fs.writeFileSync("src/components/ToolsGridUk.tsx", toolsGridUk, "utf-8");

console.log("Successfully created all 5 Ukrainian components!");
