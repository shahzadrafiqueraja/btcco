"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardJa from "@/components/ToolCardJa";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "calculators", label: "計算機" },
  { key: "market", label: "相場・市場" },
  { key: "converters", label: "単位換算" },
  { key: "technical", label: "テクニカル分析" },
];

export default function ToolsGridJa() {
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
        tool.nameJa.toLowerCase().includes(q) ||
        tool.descJa.toLowerCase().includes(q) ||
        tool.jaSlug.toLowerCase().includes(q) ||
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
      {/* 検索 & カテゴリフィルター */}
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
            placeholder="ツール名やキーワードで検索..."
            className="w-full rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--card-border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* カテゴリタブ */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(({ key, label }) => {
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: isActive
                    ? "var(--accent)"
                    : "var(--card)",
                  color: isActive ? "#000" : "var(--muted)",
                  border: isActive
                    ? "1px solid var(--accent)"
                    : "1px solid var(--card-border)",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 検索結果件数 */}
      <p className="mb-4 text-xs" style={{ color: "var(--muted)" }}>
        {filtered.length} 件のツールを表示中
      </p>

      {/* グリッド表示 */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            条件に一致するツールが見つかりませんでした。別のキーワードをお試しください。
          </p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-3 text-xs underline"
            style={{ color: "var(--accent)", cursor: "pointer" }}
          >
            フィルターをリセット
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
            return <ToolCardJa key={item.jaSlug} tool={item} />;
          })}
        </div>
      )}
    </div>
  );
}
