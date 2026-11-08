import { MetadataRoute } from "next";
import { tools } from "@/lib/tools";
import { SLUG_MAP } from "@/lib/slug-map";

export const dynamic = "force-static";

const BASE = "https://btcco.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  // English Core Authority Pages
  entries.push({
    url: BASE,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/tools`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/about`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  entries.push({
    url: `${BASE}/contact`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  entries.push({
    url: `${BASE}/disclaimer`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/privacy`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/terms`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  // High-Value Educational Guides (AdSense Quality Hub)
  entries.push({
    url: `${BASE}/guides`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  const guideSlugs = [
    "bitcoin-dca-strategy-guide",
    "crypto-capital-gains-tax-guide",
    "understanding-crypto-liquidation-leverage",
    "bitcoin-halving-cycles-and-price-impact",
    "crypto-position-sizing-risk-management",
    "bitcoin-mining-profitability-explained",
  ];

  for (const slug of guideSlugs) {
    entries.push({
      url: `${BASE}/guides/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  // All 35 Core English Tools
  for (const tool of tools) {
    entries.push({
      url: `${BASE}/tools/${tool.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: tool.searchVolume === "high" ? 0.9 : tool.searchVolume === "medium" ? 0.8 : 0.75,
    });
  }

  // Spanish Authority Pages & Tools (Fully Translated & Verified)
  entries.push({
    url: `${BASE}/es`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/es/herramientas`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  });

  entries.push({
    url: `${BASE}/es/sobre-nosotros`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/es/privacidad`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  });

  entries.push({
    url: `${BASE}/es/terminos`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  });

  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/es/herramientas/${mapping.esSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
