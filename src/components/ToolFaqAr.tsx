"use client";

import { TOOL_FAQ_AR } from "@/lib/tool-faq-ar";
import { getMappingByArSlug } from "@/lib/slug-map";

export default function ToolFaqAr({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_AR[slug];
  const tool = getMappingByArSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameAr : "هذه الأداة";

  return (
    <section
      className="rounded-xl p-6 mb-8 text-right"
      dir="rtl"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <h2
        className="text-xl font-bold mb-5"
        style={{ color: "var(--foreground)" }}
      >
        الأسئلة الشائعة (FAQ) — {toolName}
      </h2>

      <div className="space-y-4 text-sm leading-relaxed">
        {faqs.map(({ q, a }, idx) => (
          <details
            key={idx}
            className="rounded-lg p-3 transition-colors"
            style={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
            }}
          >
            <summary
              className="font-semibold cursor-pointer select-none py-1"
              style={{ color: "var(--foreground)" }}
            >
              {q}
            </summary>
            <p
              className="mt-3 pt-3 border-t text-sm leading-relaxed"
              style={{
                color: "var(--muted)",
                borderColor: "var(--card-border)",
              }}
            >
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
