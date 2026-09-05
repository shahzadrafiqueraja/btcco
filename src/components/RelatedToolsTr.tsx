"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByTrSlug } from "@/lib/slug-map";

export default function RelatedToolsTr({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByTrSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.trSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.trSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 İlgili diğer kripto araçları
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.trSlug}
            href={`/tr/araclar/${tool.trSlug}`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameTr}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryTr}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
