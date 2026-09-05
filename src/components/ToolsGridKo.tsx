"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardKo from "@/components/ToolCardKo";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "calculators", label: "계산기" },
  { key: "market", label: "시장·시세" },
  { key: "converters", label: "단위 환산" },
  { key: "technical", label: "기술적 분석" },
];

export default function ToolsGridKo() {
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
        tool.nameKo.toLowerCase().includes(q) ||
        tool.descKo.toLowerCase().includes(q) ||
        tool.koSlug.toLowerCase().includes(q) ||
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
      {/* 검색 및 카테고리 필터 */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="text"
            placeholder="도구 검색 (예: 수익률, 사토시, 반감기, DCA)..."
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

        {/* 카테고리 탭 */}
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

      {/* 검색 결과 개수 */}
      <p className="mb-4 text-xs" style={{ color: "var(--muted)" }}>
        총 {filtered.length}개의 도구 표시 중
      </p>

      {/* 그리드 표시 */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center"
          style={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            일치하는 도구를 찾을 수 없습니다. 다른 검색어를 입력해 보세요.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-3 text-xs underline"
            style={{ color: "var(--accent)", cursor: "pointer" }}
          >
            필터 초기화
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
            return <ToolCardKo key={item.koSlug} tool={item} />;
          })}
        </div>
      )}
    </div>
  );
}
