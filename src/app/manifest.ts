import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BTCCO — Free Bitcoin & Crypto Tools Suite",
    short_name: "BTCCO",
    description:
      "Professional-grade Bitcoin and cryptocurrency quantitative tools completely free. 35+ calculators, converters, real-time market data, and models.",
    start_url: "/",
    display: "standalone",
    background_color: "#090d16",
    theme_color: "#f7931a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
