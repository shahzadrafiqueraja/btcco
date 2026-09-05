import type { Metadata } from "next";
import { getT, type Lang } from "@/lib/i18n";
import { tools, toolContent } from "@/lib/tools";
import ToolsGrid from "@/components/ToolsGrid";

export const metadata: Metadata = {
  title: "All Free Bitcoin & Crypto Tools | BTCCO",
  description: "Browse all 35 free Bitcoin and crypto tools: profit calculators, converters, market indicators, and more. No sign-up needed.",
  alternates: {
    canonical: "https://btcco.online/tools",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      tr: "https://btcco.online/tr/araclar",
      sv: "https://btcco.online/sv/verktyg",
      ro: "https://btcco.online/ro/instrumente",
      id: "https://btcco.online/id/alat",
      ru: "https://btcco.online/ru/instrumenty",
      uk: "https://btcco.online/uk/instrumenty",
      vi: "https://btcco.online/vi/cong-cu",
      ja: "https://btcco.online/ja/tsuru",
      ko: "https://btcco.online/ko/dogu",
      zh: "https://btcco.online/zh/gongju",
      ar: "https://btcco.online/ar/adawat",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsPage() {
  const lang: Lang = "en";
  const t = getT(lang);

  const hubSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://btcco.online/tools#webpage",
        "url": "https://btcco.online/tools",
        "name": "All Free Bitcoin & Crypto Tools | BTCCO",
        "description": "Browse all 35 free Bitcoin and cryptocurrency tools: profit calculators, converters, market indicators, and more.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://btcco.online/#website",
          "name": "BTCCO",
          "url": "https://btcco.online",
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://btcco.online",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Tools",
            "item": "https://btcco.online/tools",
          },
        ],
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema) }}
      />
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        {t.home.tools_heading}
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        All {tools.length} tools — free, no sign-up, no limits.
      </p>
      <ToolsGrid tools={tools} toolContent={toolContent} lang={lang} t={t} />
    </div>
  );
}
