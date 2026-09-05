"use client";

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
