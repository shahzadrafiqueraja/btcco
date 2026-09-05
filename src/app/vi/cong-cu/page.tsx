import type { Metadata } from "next";
import ToolsGridVi from "@/components/ToolsGridVi";

export const metadata: Metadata = {
  title: "Tất Cả Công Cụ Bitcoin & Tiền Mã Hóa Miễn Phí | BTCCO",
  description:
    "Khám phá hơn 35 máy tính Bitcoin miễn phí: tính lợi nhuận ròng, mô phỏng tích lũy DCA, chuyển đổi Satoshi sang VND, ước tính lợi nhuận đào và phân tích kỹ thuật.",
  alternates: {
    canonical: "https://btcco.online/vi/cong-cu",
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

export default function ToolsCatalogPageVi() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tất Cả Công Cụ Bitcoin & Tiền Mã Hóa
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 máy tính chuyên nghiệp — 100% miễn phí, không cần đăng ký tài khoản.
      </p>
      <ToolsGridVi />
    </div>
  );
}
