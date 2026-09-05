"use client";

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
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === key
                  ? "bg-[var(--accent)] text-black font-semibold"
                  : "border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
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
                key={`ad-${idx}`}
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
