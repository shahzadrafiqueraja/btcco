"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import type { ToolMeta } from "@/lib/tools";
import { getT, type Lang } from "@/lib/i18n";
import ToolCard from "@/components/ToolCard";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

interface ToolsGridProps {
  tools: ToolMeta[];
  toolContent: Record<string, Record<Lang, { name: string; description: string; shortDesc: string }>>;
  lang: Lang;
  t: ReturnType<typeof getT>;
}

const CATEGORIES: { key: Category; labelKey: keyof ReturnType<typeof getT>["home"]["categories"] }[] = [
  { key: "all", labelKey: "all" },
  { key: "calculators", labelKey: "calculators" },
  { key: "market", labelKey: "market" },
  { key: "converters", labelKey: "converters" },
  { key: "technical", labelKey: "technical" },
];

export default function ToolsGrid({ tools, toolContent, lang, t }: ToolsGridProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return tools.filter((tool) => {
      const content = toolContent[tool.slug]?.[lang];
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        content?.name.toLowerCase().includes(q) ||
        content?.shortDesc.toLowerCase().includes(q) ||
        tool.slug.toLowerCase().includes(q)
      );
    });
  }, [tools, toolContent, lang, query, activeCategory]);

  // Insert ad after every 8 tools
  const AD_INTERVAL = 8;

  const rows: Array<ToolMeta | "ad"> = filtered.reduce<Array<ToolMeta | "ad">>(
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
      {/* Search + Category filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.home.search_placeholder}
            className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-2.5 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] transition-colors"
          />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(({ key, labelKey }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === key
                  ? "bg-[var(--accent)] text-black"
                  : "border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {t.home.categories[labelKey]}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {query && (
        <p className="mb-4 text-sm text-[var(--muted)]">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
        </p>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="mb-3 text-5xl">🔍</span>
          <p className="text-lg font-medium text-[var(--foreground)]">No tools found</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Try a different search or category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {rows.map((item, idx) =>
            item === "ad" ? (
              <div key={`ad-${idx}`} className="col-span-full">
                <AdBanner slot={`tools-grid-${idx}`} />
              </div>
            ) : (
              <ToolCard
                key={item.slug}
                tool={item}
                content={toolContent[item.slug]?.[lang]}
                lang={lang}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}