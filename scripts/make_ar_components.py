import os

# 1. ToolEducationalAr.tsx
educational_ar = '''"use client";

import Link from "next/link";
import { TOOL_CONTENT_AR } from "@/lib/tool-content-ar";
import { getMappingByArSlug } from "@/lib/slug-map";

export default function ToolEducationalAr({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_AR[slug];
  const tool = getMappingByArSlug(slug);

  if (!content) return null;

  return (
    <section
      className="rounded-xl p-6 mb-8 mt-6 text-right"
      dir="rtl"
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
        بقلم:{" "}
        <Link
          href="/ar/man-nahnu"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · مهندس برمجيات، خبير سيو (14 عاماً) ومتداول عملات رقمية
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
              className="p-4 rounded-lg font-mono text-xs leading-relaxed text-right"
              dir="rtl"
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

with open("src/components/ToolEducationalAr.tsx", "w", encoding="utf-8") as f:
    f.write(educational_ar)
print("Created src/components/ToolEducationalAr.tsx")

# 2. ToolFaqAr.tsx
faq_ar = '''"use client";

import { TOOL_FAQ_AR } from "@/lib/tool-faq-ar";
import { getMappingByArSlug } from "@/lib/slug-map";

export default function ToolFaqAr({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_AR[slug];
  const tool = getMappingByArSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameAr : "هذه الأداة";

  return (
    <section
      className="rounded-xl p-6 mb-8 text-right"
      dir="rtl"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <h2
        className="text-xl font-bold mb-5"
        style={{ color: "var(--foreground)" }}
      >
        الأسئلة الشائعة (FAQ) — {toolName}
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

with open("src/components/ToolFaqAr.tsx", "w", encoding="utf-8") as f:
    f.write(faq_ar)
print("Created src/components/ToolFaqAr.tsx")

# 3. RelatedToolsAr.tsx
related_ar = '''"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByArSlug } from "@/lib/slug-map";

export default function RelatedToolsAr({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByArSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.arSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.arSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden text-right" dir="rtl" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 أدوات وحاسبات رقمية مقترحة ذات صلة
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.arSlug}
            href={`/ar/adawat/${tool.arSlug}`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderLeft: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameAr}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryAr}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
'''

with open("src/components/RelatedToolsAr.tsx", "w", encoding="utf-8") as f:
    f.write(related_ar)
print("Created src/components/RelatedToolsAr.tsx")

# 4. ToolCardAr.tsx
card_ar = '''"use client";

import Link from "next/link";
import type { ToolSlugMapping } from "@/lib/slug-map";

interface ToolCardArProps {
  tool: ToolSlugMapping;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  calculators: { bg: "rgba(88,166,255,0.12)", text: "#58a6ff" },
  market: { bg: "rgba(63,185,80,0.12)", text: "#3fb950" },
  converters: { bg: "rgba(247,147,26,0.12)", text: "#f7931a" },
  technical: { bg: "rgba(188,140,255,0.12)", text: "#bc8cff" },
};

export default function ToolCardAr({ tool }: ToolCardArProps) {
  const { icon, category, categoryAr, nameAr, descAr, arSlug } = tool;
  const href = `/ar/adawat/${arSlug}`;

  const catStyle = categoryColors[category] ?? {
    bg: "rgba(139,148,158,0.12)",
    text: "var(--muted)",
  };

  return (
    <Link
      href={href}
      className="group block h-full rounded-xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] text-right"
      dir="rtl"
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
              {categoryAr}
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
          {nameAr}
        </h3>

        {/* Description */}
        <p
          className="text-xs leading-relaxed line-clamp-2 flex-1"
          style={{ color: "var(--muted)" }}
        >
          {descAr}
        </p>

        {/* Arrow prompt */}
        <div
          className="flex items-center gap-1 text-xs font-medium mt-auto pt-1 flex-row-reverse justify-end"
          style={{ color: "var(--accent)" }}
        >
          <span>استخدم الأداة الآن</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:-translate-x-1 rotate-180"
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

with open("src/components/ToolCardAr.tsx", "w", encoding="utf-8") as f:
    f.write(card_ar)
print("Created src/components/ToolCardAr.tsx")

# 5. ToolsGridAr.tsx
grid_ar = '''"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardAr from "@/components/ToolCardAr";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "calculators", label: "حاسبات" },
  { key: "market", label: "السوق والأسعار" },
  { key: "converters", label: "محولات العملات" },
  { key: "technical", label: "التحليل الفني" },
];

export default function ToolsGridAr() {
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
        tool.nameAr.toLowerCase().includes(q) ||
        tool.descAr.toLowerCase().includes(q) ||
        tool.arSlug.toLowerCase().includes(q) ||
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
    <div dir="rtl" className="text-right">
      {/* البحث وفلاتر التصنيف */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="text"
            placeholder="ابحث عن أداة (مثل: أرباح، ساتوشي، تنصيف، تعدين، DCA)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg py-2 pr-9 pl-4 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--accent)] text-right"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--card-border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* أزرار التصنيفات */}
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

      {/* عدد النتائج */}
      <p className="mb-4 text-xs" style={{ color: "var(--muted)" }}>
        عرض {filtered.length} من أدوات التداول والحساب
      </p>

      {/* شبكة الأدوات */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            لم يتم العثور على أي أدوات مطابقة لبحثك. يرجى تجربة كلمات بحث أخرى.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-3 text-xs underline"
            style={{ color: "var(--accent)", cursor: "pointer" }}
          >
            إعادة ضبط الفلاتر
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
            return <ToolCardAr key={item.arSlug} tool={item} />;
          })}
        </div>
      )}
    </div>
  );
}
'''

with open("src/components/ToolsGridAr.tsx", "w", encoding="utf-8") as f:
    f.write(grid_ar)
print("Created src/components/ToolsGridAr.tsx")
