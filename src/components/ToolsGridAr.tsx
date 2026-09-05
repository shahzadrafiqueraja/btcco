"use client";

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
