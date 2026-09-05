// Translations — English only (other languages coming soon)
export const translations = {
  en: {
    nav: {
      home: "Home",
      tools: "Tools",
      about: "About",
    },
    home: {
      hero_title: "Free Bitcoin & Crypto Tools",
      hero_subtitle:
        "Professional-grade tools that others charge for — completely free. Accurate, fast, and built for crypto users worldwide.",
      hero_cta: "Explore All Tools",
      tools_heading: "All Tools",
      search_placeholder: "Search tools...",
      categories: {
        all: "All",
        calculators: "Calculators",
        market: "Market",
        converters: "Converters",
        technical: "Technical",
      },
    },
    tool_categories: {
      calculators: "Calculators",
      market: "Market Analysis",
      converters: "Converters",
      technical: "Technical Tools",
    },
    common: {
      calculate: "Calculate",
      reset: "Reset",
      copy: "Copy",
      copied: "Copied!",
      result: "Result",
      profit: "Profit",
      loss: "Loss",
      disclaimer:
        "This tool is for informational purposes only. Not financial advice.",
      loading: "Loading...",
      error: "Something went wrong. Please try again.",
      live_price: "Live BTC Price",
      currency: "Currency",
    },
    footer: {
      tagline: "Free Bitcoin & Crypto Tools for Everyone",
      tools: "Tools",
      company: "Company",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      disclaimer: "Disclaimer",
      rights: "All rights reserved.",
    },
  },
} as const;

export type Lang = keyof typeof translations;
export type Translations = typeof translations.en;

export function getT(lang: Lang) {
  return translations[lang] ?? translations.en;
}

export const supportedLangs: { code: Lang; name: string; dir: "ltr" | "rtl"; flag: string }[] = [
  { code: "en", name: "English", dir: "ltr", flag: "🇺🇸" },
];