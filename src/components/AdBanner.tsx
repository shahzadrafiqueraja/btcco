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
  const pathname = usePathname();
  const lang = pathname?.split("/")[1] || "en";
  const adText = AD_LABELS[lang] || AD_LABELS.en;
  const config = getSlotConfig(slot);

  /**
   * TODO: Replace the placeholder <div> below with your real AdSense <ins> tag:
   *
   * <ins
   *   className="adsbygoogle"
   *   style={{ display: "block" }}
   *   data-ad-client="ca-pub-6439602694273212"
   *   data-ad-slot="XXXXXXXXXX"
   *   data-ad-format="auto"
   *   data-full-width-responsive="true"
   * />
   */

  return (
    <div
      className={`flex items-center justify-center w-full ${className}`}
      aria-label={adText}
      role="complementary"
    >
      <div
        className="relative flex flex-col items-center justify-center rounded-lg overflow-hidden"
        style={{
          width: config.isSidebar ? `${config.width}px` : `min(100%, ${config.width}px)`,
          minHeight: `${config.mobileHeight}px`,
          height: `${config.height}px`,
          backgroundColor: "rgba(22,27,34,0.6)",
          border: "1px dashed var(--card-border)",
          backdropFilter: "blur(4px)",
        }}
      >
        {/* Subtle crosshatch pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            opacity: 0.06,
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 19px,var(--card-border) 19px,var(--card-border) 20px)," +
              "repeating-linear-gradient(90deg,transparent,transparent 19px,var(--card-border) 19px,var(--card-border) 20px)",
          }}
        />

        {/* Bitcoin watermark */}
        <div
          aria-hidden="true"
          className="absolute select-none pointer-events-none font-bold"
          style={{
            fontSize: config.isSidebar ? "6rem" : "4rem",
            color: "rgba(247,147,26,0.04)",
            lineHeight: 1,
          }}
        >
          \u20bf
        </div>

        {/* Labels */}
        <div className="relative flex flex-col items-center gap-1.5 select-none pointer-events-none z-10">
          <span
            className="text-xs font-semibold px-2.5 py-0.5 rounded"
            style={{
              color: "var(--muted)",
              backgroundColor: "rgba(139,148,158,0.08)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            {adText}
          </span>
          <span
            className="text-xs font-mono"
            style={{ color: "rgba(139,148,158,0.35)" }}
          >
            {config.label}
          </span>
        </div>
      </div>
    </div>
  );
}