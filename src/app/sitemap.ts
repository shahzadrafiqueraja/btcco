import { MetadataRoute } from "next";
import { tools } from "@/lib/tools";
import { SLUG_MAP } from "@/lib/slug-map";

const BASE = "https://btcco.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  // English Core pages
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
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/contact`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/disclaimer`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  });

  entries.push({
    url: `${BASE}/privacy`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/terms`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Educational Guides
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
      priority: 0.8,
    });
  }

  // Spanish Core pages
  entries.push({
    url: `${BASE}/es`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/es/herramientas`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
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
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/es/terminos`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // German Core pages
  entries.push({
    url: `${BASE}/de`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/de/werkzeuge`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/de/ueber-uns`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/de/datenschutz`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/de/nutzungsbedingungen`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // French Core pages
  entries.push({
    url: `${BASE}/fr`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/fr/outils`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/fr/a-propos`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/fr/confidentialite`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/fr/conditions`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Portuguese Core pages
  entries.push({
    url: `${BASE}/pt`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/pt/ferramentas`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/pt/sobre-nos`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/pt/privacidade`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/pt/termos`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Italian Core pages
  entries.push({
    url: `${BASE}/it`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/it/strumenti`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/it/chi-siamo`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/it/privacy`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/it/termini`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Dutch Core pages
  entries.push({
    url: `${BASE}/nl`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/nl/tools`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/nl/over-ons`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/nl/privacy`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/nl/voorwaarden`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // English tool pages
  for (const tool of tools) {
    entries.push({
      url: `${BASE}/tools/${tool.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: tool.searchVolume === "high" ? 0.9 : tool.searchVolume === "medium" ? 0.8 : 0.7,
    });
  }

  // Spanish tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/es/herramientas/${mapping.esSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // German tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/de/werkzeuge/${mapping.deSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // French tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/fr/outils/${mapping.frSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Portuguese tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/pt/ferramentas/${mapping.ptSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Italian tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/it/strumenti/${mapping.itSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Dutch tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/nl/tools/${mapping.nlSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Polish Core pages
  entries.push({
    url: `${BASE}/pl`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/pl/narzedzia`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/pl/o-nas`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/pl/prywatnosc`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/pl/regulamin`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Polish tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/pl/narzedzia/${mapping.plSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Turkish Core pages
  entries.push({
    url: `${BASE}/tr`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/tr/araclar`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/tr/hakkimizda`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/tr/gizlilik`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/tr/kosullar`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Turkish tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/tr/araclar/${mapping.trSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Swedish Core pages
  entries.push({
    url: `${BASE}/sv`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/sv/verktyg`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/sv/om-oss`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/sv/integritetspolicy`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/sv/anvandarvillkor`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Swedish tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/sv/verktyg/${mapping.svSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Romanian Core pages
  entries.push({
    url: `${BASE}/ro`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ro/instrumente`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ro/despre-noi`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ro/politica-de-confidentialitate`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ro/termeni-si-conditii`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Romanian tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ro/instrumente/${mapping.roSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Indonesian Core pages
  entries.push({
    url: `${BASE}/id`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/id/alat`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/id/tentang-kami`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/id/kebijakan-privasi`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/id/syarat-ketentuan`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Indonesian tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/id/alat/${mapping.idSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Russian Core pages
  entries.push({
    url: `${BASE}/ru`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ru/instrumenty`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ru/o-nas`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ru/politika-konfidencialnosti`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ru/usloviya-ispolzovaniya`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Russian tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ru/instrumenty/${mapping.ruSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Ukrainian Core pages
  entries.push({
    url: `${BASE}/uk`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/uk/instrumenty`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/uk/pro-nas`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/uk/polityka-konfidentsiinosti`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/uk/umovy-vykorystannya`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Ukrainian tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/uk/instrumenty/${mapping.ukSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Vietnamese Core pages
  entries.push({
    url: `${BASE}/vi`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/vi/cong-cu`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/vi/ve-chung-toi`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/vi/chinh-sach-bao-mat`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/vi/dieu-khoan-su-dung`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Vietnamese tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/vi/cong-cu/${mapping.viSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Japanese Core pages
  entries.push({
    url: `${BASE}/ja`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ja/tsuru`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ja/watashitachi-ni-tsuite`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ja/puraibasi-porisi`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ja/riyou-kiyaku`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Japanese tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ja/tsuru/${mapping.jaSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Korean Core pages
  entries.push({
    url: `${BASE}/ko`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ko/dogu`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ko/hoesa-sogae`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ko/gaein-jeongbo-cheori-bangchim`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ko/iyong-yakgwan`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Korean tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ko/dogu/${mapping.koSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Chinese Core pages
  entries.push({
    url: `${BASE}/zh`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/zh/gongju`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/zh/guanyu-women`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/zh/yinsi-zhengce`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/zh/fuwu-tiaokuan`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Chinese tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/zh/gongju/${mapping.zhSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Arabic Core pages
  entries.push({
    url: `${BASE}/ar`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ar/adawat`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ar/man-nahnu`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ar/siyasat-al-khususiyah`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ar/shurut-al-khidmah`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Arabic tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ar/adawat/${mapping.arSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return entries;
}





