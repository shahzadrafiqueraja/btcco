"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardFr from "@/components/ToolCardFr";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "Tous" },
  { key: "calculators", label: "Calculateurs" },
  { key: "market", label: "Marché" },
  { key: "converters", label: "Convertisseurs" },
  { key: "technical", label: "Technique" },
];

export default function ToolsGridFr() {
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
        tool.nameFr.toLowerCase().includes(q) ||
        tool.descFr.toLowerCase().includes(q) ||
        tool.frSlug.toLowerCase().includes(q) ||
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
      {/* Buscador + Filtros */}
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
            placeholder="Buscar herramientas (ej. ganancias, dca, satoshi)..."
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
          {filtered.length} resultado{filtered.length !== 1 ? "s" : ""} para &ldquo;{query}&rdquo;
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="mb-3 text-5xl">🔍</span>
          <p className="text-lg font-medium text-[var(--foreground)]">No se encontraron herramientas</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Prueba con otra palabra clave o categoría</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {rows.map((item, idx) =>
            item === "ad" ? (
              <div key={`ad-${idx}`} className="col-span-full">
                <AdBanner slot={`tools-grid-es-${idx}`} />
              </div>
            ) : (
              <ToolCardFr key={item.frSlug} tool={item} />
            )
          )}
        </div>
      )}
    </div>
  );
}