"use client";
import Link from "next/link";
import { tools, toolContent } from "@/lib/tools";

const CATEGORY_LABELS: Record<string, string> = {
  calculators: "Calculator",
  market: "Market",
  converters: "Converter",
  technical: "Technical",
};

export default function RelatedTools({ currentSlug, lang = "en" }: { currentSlug: string; lang?: string }) {
  const currentTool = tools.find((t) => t.slug === currentSlug);
  if (!currentTool) return null;

  // Get same-category tools, excluding current
  const related = tools
    .filter((t) => t.slug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  // If less than 4, fill from other categories
  const others = tools
    .filter((t) => t.slug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Related Tools You Might Like
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => {
          const content = toolContent[tool.slug]?.en;
          if (!content) return null;
          return (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
              style={{
                background: "var(--card)",
                borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
                textDecoration: "none",
              }}
            >
              <span className="text-2xl mb-2">{tool.icon}</span>
              <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
                {content.name}
              </span>
              <span
                className="text-xs mt-1 px-2 py-0.5 rounded-full"
                style={{ background: "var(--background)", color: "var(--muted)" }}
              >
                {CATEGORY_LABELS[tool.category] || tool.category}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
