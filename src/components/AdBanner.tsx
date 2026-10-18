"use client";

import { usePathname } from "next/navigation";

// Slot types used across the app:
//   - Named IAB slots: "top" | "sidebar" | "bottom"
//   - Legacy / page-level named slots: "homepage-top"
//   - Dynamic in-grid slots: "tools-grid-{n}" (any string)
type AdSlot = "top" | "sidebar" | "bottom" | "homepage-top" | (string & {});

interface AdBannerProps {
  slot: AdSlot;
  className?: string;
}

interface SlotConfig {
  label: string;
  width: number;
  height: number;
  mobileHeight: number;
  isSidebar: boolean;
}

const AD_LABELS: Record<string, string> = {
  en: "Advertisement",
  es: "Publicidad",
  de: "Anzeige",
  fr: "Publicité",
  pt: "Publicidade",
  it: "Pubblicità",
  nl: "Advertentie",
  pl: "Reklama",
  tr: "Reklam",
  sv: "Annons",
  ro: "Publicitate",
  id: "Iklan",
  ru: "Реклама",
  uk: "Реклама",
  vi: "Quảng cáo",
  ja: "広告",
  ko: "광고",
  zh: "广告",
  ar: "إعلان",
};

function getSlotConfig(slot: AdSlot): SlotConfig {
  if (slot === "sidebar") {
    return { label: "Rectangle \u2014 300\u00d7250", width: 300, height: 250, mobileHeight: 250, isSidebar: true };
  }
  // homepage-top, top, bottom, tools-grid-*, and any other strings = leaderboard
  return { label: "Leaderboard \u2014 728\u00d790", width: 728, height: 90, mobileHeight: 100, isSidebar: false };
}

export default function AdBanner({ slot, className = "" }: AdBannerProps) {
  // During AdSense review and before account activation, do not render placeholder/mock ads.
  // Google Program Policies strictly prohibit empty dummy ad units and placeholders.
  // Once approved, real <ins className="adsbygoogle" ... /> can be rendered here.
  return null;
}