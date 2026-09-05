"use client";

import Link from "next/link";
import type { ToolMeta } from "@/lib/tools";
import type { Lang } from "@/lib/i18n";

interface ToolCardProps {
  tool: ToolMeta;
  content?: { name: string; description: string; shortDesc: string };
  lang: Lang;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  calculators: { bg: "rgba(88,166,255,0.12)", text: "#58a6ff" },
  market: { bg: "rgba(63,185,80,0.12)", text: "#3fb950" },
  converters: { bg: "rgba(247,147,26,0.12)", text: "#f7931a" },
  technical: { bg: "rgba(188,140,255,0.12)", text: "#bc8cff" },
};

export default function ToolCard({ tool, content, lang }: ToolCardProps) {
  const { icon, category, searchVolume, slug } = tool;
  const name = content?.name ?? slug;
  const description = content?.description ?? content?.shortDesc ?? "";

  const href = `/tools/${slug}`;

  const catStyle = categoryColors[category] ?? {
    bg: "rgba(139,148,158,0.12)",
    text: "var(--muted)",
  };

  return (
    <Link
      href={href}
      className="group block h-full rounded-xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
          {/* Emoji icon */}
          <span
            className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl shrink-0"
            style={{
              backgroundColor: "rgba(247,147,26,0.08)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "scale(1.1)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
            }
            aria-hidden="true"
          >
            {icon}
          </span>

          {/* Badges */}
          <div className="flex flex-col items-end gap-1.5">
            {searchVolume === "high" && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold"
                style={{
                  backgroundColor: "rgba(247,147,26,0.15)",
                  color: "var(--accent)",
                  border: "1px solid rgba(247,147,26,0.3)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent)", animation: "pulse 2s infinite" }}
                  aria-hidden="true"
                />
                High Traffic
              </span>
            )}
            {/* Category badge */}
            <span
              className="inline-block px-2 py-0.5 rounded text-xs font-medium capitalize"
              style={{
                backgroundColor: catStyle.bg,
                color: catStyle.text,
              }}
            >
              {category}
            </span>
          </div>
        </div>

        {/* Tool name */}
        <h3
          className="text-base font-semibold leading-snug"
          style={{
            color: "var(--foreground)",
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "var(--foreground)")
          }
        >
          {name}
        </h3>

        {/* Description */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: "var(--muted)" }}
        >
          {description}
        </p>

        {/* CTA */}
        <div
          className="flex items-center gap-1 text-xs font-medium mt-1"
          style={{ color: "var(--accent)" }}
        >
          <span>Open tool</span>
          <svg
            className="w-3.5 h-3.5"
            style={{ transition: "transform 0.2s" }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
            onMouseEnter={(e) =>
              ((e.currentTarget as SVGElement).style.transform = "translateX(3px)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as SVGElement).style.transform = "translateX(0)")
            }
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}