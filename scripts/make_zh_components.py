import os

# 1. ToolEducationalZh.tsx
educational_zh = '''"use client";

import Link from "next/link";
import { TOOL_CONTENT_ZH } from "@/lib/tool-content-zh";
import { getMappingByZhSlug } from "@/lib/slug-map";

export default function ToolEducationalZh({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_ZH[slug];
  const tool = getMappingByZhSlug(slug);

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
        作者:{" "}
        <Link
          href="/zh/guanyu-women"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · 软件工程师、14年SEO实战专家 & 加密货币资深交易员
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
'''

with open("src/components/ToolEducationalZh.tsx", "w", encoding="utf-8") as f:
    f.write(educational_zh)
print("Created src/components/ToolEducationalZh.tsx")

# 2. ToolFaqZh.tsx
faq_zh = '''"use client";

import { TOOL_FAQ_ZH } from "@/lib/tool-faq-zh";
import { getMappingByZhSlug } from "@/lib/slug-map";

export default function ToolFaqZh({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_ZH[slug];
  const tool = getMappingByZhSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameZh : "本工具";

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
        常见问题解答 (FAQ) — {toolName}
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
'''

with open("src/components/ToolFaqZh.tsx", "w", encoding="utf-8") as f:
    f.write(faq_zh)
print("Created src/components/ToolFaqZh.tsx")

# 3. RelatedToolsZh.tsx
related_zh = '''"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByZhSlug } from "@/lib/slug-map";

export default function RelatedToolsZh({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByZhSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.zhSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.zhSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 推荐加密货币与比特币相关工具
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.zhSlug}
            href={`/zh/gongju/${tool.zhSlug}`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameZh}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryZh}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
'''

with open("src/components/RelatedToolsZh.tsx", "w", encoding="utf-8") as f:
    f.write(related_zh)
print("Created src/components/RelatedToolsZh.tsx")

# 4. ToolCardZh.tsx
card_zh = '''"use client";

import Link from "next/link";
import type { ToolSlugMapping } from "@/lib/slug-map";

interface ToolCardZhProps {
  tool: ToolSlugMapping;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  calculators: { bg: "rgba(88,166,255,0.12)", text: "#58a6ff" },
  market: { bg: "rgba(63,185,80,0.12)", text: "#3fb950" },
  converters: { bg: "rgba(247,147,26,0.12)", text: "#f7931a" },
  technical: { bg: "rgba(188,140,255,0.12)", text: "#bc8cff" },
};

export default function ToolCardZh({ tool }: ToolCardZhProps) {
  const { icon, category, categoryZh, nameZh, descZh, zhSlug } = tool;
  const href = `/zh/gongju/${zhSlug}`;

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
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span
              className="text-xs px-2.5 py-0.5 rounded-full font-medium"
              style={{
                backgroundColor: catStyle.bg,
                color: catStyle.text,
              }}
            >
              {categoryZh}
            </span>
          </div>
        </div>

        {/* Name */}
        <h3
          className="text-base font-semibold leading-snug group-hover:text-[var(--accent)]"
          style={{
            color: "var(--foreground)",
            transition: "color 0.2s",
          }}
        >
          {nameZh}
        </h3>

        {/* Description */}
        <p
          className="text-xs leading-relaxed line-clamp-2 flex-1"
          style={{ color: "var(--muted)" }}
        >
          {descZh}
        </p>

        {/* Arrow prompt */}
        <div
          className="flex items-center gap-1 text-xs font-medium mt-auto pt-1"
          style={{ color: "var(--accent)" }}
        >
          <span>立即使用</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
'''

with open("src/components/ToolCardZh.tsx", "w", encoding="utf-8") as f:
    f.write(card_zh)
print("Created src/components/ToolCardZh.tsx")

# 5. ToolsGridZh.tsx
grid_zh = '''"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardZh from "@/components/ToolCardZh";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "calculators", label: "计算器" },
  { key: "market", label: "市场行情" },
  { key: "converters", label: "换算工具" },
  { key: "technical", label: "技术分析" },
];

export default function ToolsGridZh() {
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
        tool.nameZh.toLowerCase().includes(q) ||
        tool.descZh.toLowerCase().includes(q) ||
        tool.zhSlug.toLowerCase().includes(q) ||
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
      {/* 搜索与分类过滤 */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="text"
            placeholder="搜索工具（如：收益、聪、减半、DCA定投）..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--card-border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* 分类标签栏 */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none"
                style={{
                  backgroundColor: isActive ? "var(--accent)" : "var(--card)",
                  color: isActive ? "#000000" : "var(--muted)",
                  border: `1px solid ${isActive ? "var(--accent)" : "var(--card-border)"}`,
                  fontWeight: isActive ? 600 : 400,
                  cursor: "pointer",
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 搜索结果数量 */}
      <p className="mb-4 text-xs" style={{ color: "var(--muted)" }}>
        共显示 {filtered.length} 个实用工具
      </p>

      {/* 工具卡片网格 */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            未找到匹配的工具，请尝试其他关键词。
          </p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-3 text-xs underline"
            style={{ color: "var(--accent)", cursor: "pointer" }}
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map((item, idx) => {
            if (item === "ad") {
              return (
                <div
                  key={`ad-${idx}`}
                  className="sm:col-span-2 lg:col-span-3 xl:col-span-4 flex justify-center py-2"
                >
                  <AdBanner slot="horizontal" />
                </div>
              );
            }
            return <ToolCardZh key={item.zhSlug} tool={item} />;
          })}
        </div>
      )}
    </div>
  );
}
'''

with open("src/components/ToolsGridZh.tsx", "w", encoding="utf-8") as f:
    f.write(grid_zh)
print("Created src/components/ToolsGridZh.tsx")
